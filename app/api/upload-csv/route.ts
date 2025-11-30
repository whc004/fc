// app/api/upload-csv/route.ts
import { NextRequest, NextResponse } from 'next/server';
import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const companyId = Number(formData.get('companyId'));
    const userId = Number(formData.get('userId'));

    if (!file || file.size === 0) {
      return NextResponse.json({ 
        success: false, 
        message: 'No file selected' 
      }, { status: 400 });
    }

    if (!file.name.endsWith('.csv')) {
      return NextResponse.json({ 
        success: false, 
        message: 'Please upload a CSV file' 
      }, { status: 400 });
    }

    const text = await file.text();
    const lines = text.split('\n').filter(line => line.trim());

    if (lines.length < 2) {
      return NextResponse.json({ 
        success: false, 
        message: 'CSV file is empty' 
      }, { status: 400 });
    }

    // Parse header (handle BOM)
    const headerLine = lines[0].replace(/^\uFEFF/, '');
    const header = headerLine.split(',').map(h => h.trim().replace(/\r/g, ''));

    // Get column indices
    const machineIndex = header.indexOf('机台号');
    const dateIndex = header.indexOf('开始日期');
    const timeIndex = header.indexOf('时间');
    const shiftIndex = header.indexOf('班次');
    const positionIndex = header.indexOf('岗位');
    const outputIndex = header.indexOf('产量');
    const weftCountIndex = header.indexOf('纬数（k）');
    const efficiencyIndex = header.indexOf('效率％');
    const shortWeftIndex = header.indexOf('短纬');
    const longWeftIndex = header.indexOf('长纬');
    const brokenWarpIndex = header.indexOf('断经');
    const leftEdgeIndex = header.indexOf('左绞边');
    const rightEdgeIndex = header.indexOf('右绞边');
    const wasteEdgeIndex = header.indexOf('废边');
    const weftStorageIndex = header.indexOf('储纬器');

    if (machineIndex === -1 || dateIndex === -1 || shiftIndex === -1) {
      return NextResponse.json({ 
        success: false, 
        message: 'Missing required columns: 机台号, 开始日期, 班次' 
      }, { status: 400 });
    }

    // Get all machines for this company
    const machines = await sql`
      SELECT id, machine_code FROM machine WHERE company_id = ${companyId}
    `;
    const machineMap = new Map(machines.map(m => [m.machine_code, m.id]));

    let rowsInserted = 0;
    const errors: string[] = [];

    // Process each data row
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].replace(/\r/g, '');
      if (!line.trim()) continue;

      const values = line.split(',').map(v => v.trim());

      // Get machine code (remove leading zeros for matching)
      let machineCode = values[machineIndex] || '';
      machineCode = machineCode.replace(/^0+/, ''); // "0301" -> "301"

      const logDate = values[dateIndex];
      const logTime = values[timeIndex] || null;
      const shift = values[shiftIndex];

      if (!machineCode || !logDate || !shift) {
        errors.push(`Row ${i + 1}: Missing required data`);
        continue;
      }

      // Find machine ID
      const machineId = machineMap.get(machineCode);
      if (!machineId) {
        errors.push(`Row ${i + 1}: Machine ${machineCode} not found`);
        continue;
      }

      // Build custom_data
      const customData = {
        position: positionIndex >= 0 ? (values[positionIndex] || null) : null,
        output: parseFloat(values[outputIndex]) || 0,
        weft_count: parseFloat(values[weftCountIndex]) || 0,
        efficiency: parseFloat(values[efficiencyIndex]) || 0,
        defect_short_weft: parseInt(values[shortWeftIndex]) || 0,
        defect_long_weft: parseInt(values[longWeftIndex]) || 0,
        defect_broken_warp: parseFloat(values[brokenWarpIndex]) || 0,
        defect_left_edge: parseInt(values[leftEdgeIndex]) || 0,
        defect_right_edge: parseInt(values[rightEdgeIndex]) || 0,
        defect_waste_edge: parseInt(values[wasteEdgeIndex]) || 0,
        defect_weft_storage: parseInt(values[weftStorageIndex]) || 0,
      };

      try {
        await sql`
          INSERT INTO productionlog (company_id, machine_id, log_date, log_time, shift, custom_data, uploaded_by)
          VALUES (${companyId}, ${machineId}, ${logDate}, ${logTime}, ${shift}, ${JSON.stringify(customData)}, ${userId})
        `;
        rowsInserted++;
      } catch (err) {
        errors.push(`Row ${i + 1}: Database error`);
      }
    }

    // Log the upload action
    await sql`
      INSERT INTO auditlog (company_id, user_id, action, table_name, new_value)
      VALUES (${companyId}, ${userId}, 'UPLOAD_CSV', 'productionlog', 
              ${JSON.stringify({ rows_inserted: rowsInserted, file_name: file.name, errors: errors.length })})
    `;

    if (errors.length > 0 && rowsInserted === 0) {
      return NextResponse.json({
        success: false,
        message: `Upload failed. ${errors.slice(0, 5).join('; ')}`,
      });
    }

    return NextResponse.json({
      success: true,
      message: errors.length > 0 
        ? `Uploaded with ${errors.length} errors` 
        : 'Upload successful',
      rowsInserted,
    });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Server error during upload' 
    }, { status: 500 });
  }
}

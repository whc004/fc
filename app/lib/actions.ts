// app/lib/actions.ts
// Server actions for FactorySight

'use server';

import { z } from 'zod';
import postgres from 'postgres';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

// ============ AUTHENTICATION ============
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}

// ============ CSV UPLOAD ============
export type UploadState = {
  errors?: {
    file?: string[];
  };
  message?: string | null;
  success?: boolean;
  rowsInserted?: number;
};

export async function uploadProductionCSV(
  uploadedBy: number,
  prevState: UploadState,
  formData: FormData
): Promise<UploadState> {
  const file = formData.get('file') as File;
  
  if (!file || file.size === 0) {
    return {
      errors: { file: ['Please select a file.'] },
      message: 'No file selected.',
    };
  }

  // Check file type
  if (!file.name.endsWith('.csv')) {
    return {
      errors: { file: ['Please upload a CSV file.'] },
      message: 'Invalid file type.',
    };
  }

  try {
    const text = await file.text();
    const lines = text.split('\n').filter(line => line.trim());
    
    if (lines.length < 2) {
      return {
        errors: { file: ['CSV file is empty or has no data rows.'] },
        message: 'Empty file.',
      };
    }

    // Parse header
    const header = lines[0].split(',').map(h => h.trim());
    
    // Expected columns (Chinese)
    const expectedColumns = ['机台号', '开始日期', '时间', '班次', '岗位', '产量', '纬数（k）', '效率％', '短纬', '长纬', '断经', '左绞边', '右绞边', '废边', '储纬器'];
    
    // Validate header has required columns
    const machineIndex = header.indexOf('机台号');
    const dateIndex = header.indexOf('开始日期');
    const timeIndex = header.indexOf('时间');
    const shiftIndex = header.indexOf('班次');
    
    if (machineIndex === -1 || dateIndex === -1 || timeIndex === -1 || shiftIndex === -1) {
      return {
        errors: { file: ['CSV missing required columns: 机台号, 开始日期, 时间, 班次'] },
        message: 'Invalid CSV format.',
      };
    }

    // Get column indices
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

    // Parse data rows
    let rowsInserted = 0;
    const errors: string[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      
      if (values.length < 4) continue; // Skip incomplete rows

      const machineCode = values[machineIndex]?.replace(/^0+/, '') || ''; // Remove leading zeros
      const logDate = values[dateIndex];
      const logTime = values[timeIndex];
      const shift = values[shiftIndex];

      if (!machineCode || !logDate || !shift) {
        errors.push(`Row ${i + 1}: Missing required data`);
        continue;
      }

      // Get machine ID
      const machine = await sql`
        SELECT id FROM machine
        WHERE machine_code = ${machineCode}
      `;

      if (machine.length === 0) {
        errors.push(`Row ${i + 1}: Machine ${machineCode} not found`);
        continue;
      }

      const machineId = machine[0].id;

      // Build custom_data JSON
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

      // Insert into database
      try {
        await sql`
          INSERT INTO productionlog (machine_id, log_date, log_time, shift, custom_data, uploaded_by)
          VALUES (${machineId}, ${logDate}, ${logTime}, ${shift}, ${JSON.stringify(customData)}, ${uploadedBy})
        `;
        rowsInserted++;
      } catch (err) {
        errors.push(`Row ${i + 1}: Database error`);
      }
    }

    // Log the upload action
    await sql`
      INSERT INTO auditlog (user_id, action, table_name, new_value)
      VALUES (${uploadedBy}, 'UPLOAD_CSV', 'productionlog', ${JSON.stringify({ rows_inserted: rowsInserted, file_name: file.name })})
    `;

    revalidatePath('/dashboard/production');

    if (errors.length > 0) {
      return {
        message: `Uploaded with ${errors.length} errors. ${rowsInserted} rows inserted.`,
        success: true,
        rowsInserted,
      };
    }

    return {
      message: `Successfully uploaded ${rowsInserted} rows.`,
      success: true,
      rowsInserted,
    };
  } catch (error) {
    console.error('Upload error:', error);
    return {
      message: 'Database Error: Failed to upload CSV.',
    };
  }
}

// ============ ROSTER MANAGEMENT ============
const RosterSchema = z.object({
  userId: z.coerce.number().positive('Please select a user.'),
  machineId: z.coerce.number().positive('Please select a machine.'),
  shift: z.enum(['A', 'B', 'C'], { invalid_type_error: 'Please select a shift.' }),
  position: z.string().min(1, 'Please enter a position.'),
  startDate: z.string().min(1, 'Please select a start date.'),
  endDate: z.string().optional(),
});

export type RosterState = {
  errors?: {
    userId?: string[];
    machineId?: string[];
    shift?: string[];
    position?: string[];
    startDate?: string[];
  };
  message?: string | null;
};

export async function createRoster(
  updatedBy: number,
  prevState: RosterState,
  formData: FormData
): Promise<RosterState> {
  const validatedFields = RosterSchema.safeParse({
    userId: formData.get('userId'),
    machineId: formData.get('machineId'),
    shift: formData.get('shift'),
    position: formData.get('position'),
    startDate: formData.get('startDate'),
    endDate: formData.get('endDate'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to create roster.',
    };
  }

  const { userId, machineId, shift, position, startDate, endDate } = validatedFields.data;

  try {
    await sql`
      INSERT INTO roster (user_id, machine_id, shift, position, start_date, end_date, updated_by)
      VALUES (${userId}, ${machineId}, ${shift}, ${position}, ${startDate}, ${endDate || null}, ${updatedBy})
    `;

    // Log the action
    await sql`
      INSERT INTO auditlog (user_id, action, table_name, new_value)
      VALUES (${updatedBy}, 'CREATE_ROSTER', 'roster', ${JSON.stringify({ userId, machineId, shift, position })})
    `;
  } catch (error) {
    return { message: 'Database Error: Failed to create roster.' };
  }

  revalidatePath('/dashboard/roster');
  redirect('/dashboard/roster');
}

export async function updateRoster(
  id: number,
  updatedBy: number,
  prevState: RosterState,
  formData: FormData
): Promise<RosterState> {
  const validatedFields = RosterSchema.safeParse({
    userId: formData.get('userId'),
    machineId: formData.get('machineId'),
    shift: formData.get('shift'),
    position: formData.get('position'),
    startDate: formData.get('startDate'),
    endDate: formData.get('endDate'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to update roster.',
    };
  }

  const { userId, machineId, shift, position, startDate, endDate } = validatedFields.data;

  try {
    // Get old value for audit
    const oldRoster = await sql`SELECT * FROM roster WHERE id = ${id}`;

    await sql`
      UPDATE roster
      SET user_id = ${userId}, machine_id = ${machineId}, shift = ${shift},
          position = ${position}, start_date = ${startDate}, end_date = ${endDate || null},
          updated_by = ${updatedBy}
      WHERE id = ${id}
    `;

    // Log the action
    await sql`
      INSERT INTO auditlog (user_id, action, table_name, record_id, old_value, new_value)
      VALUES (${updatedBy}, 'UPDATE_ROSTER', 'roster', ${id},
              ${JSON.stringify(oldRoster[0])}, ${JSON.stringify({ userId, machineId, shift, position })})
    `;
  } catch (error) {
    return { message: 'Database Error: Failed to update roster.' };
  }

  revalidatePath('/dashboard/roster');
  redirect('/dashboard/roster');
}

export async function deleteRoster(id: number, deletedBy: number) {
  try {
    // Get old value for audit
    const oldRoster = await sql`SELECT * FROM roster WHERE id = ${id}`;

    await sql`DELETE FROM roster WHERE id = ${id}`;

    // Log the action
    await sql`
      INSERT INTO auditlog (user_id, action, table_name, record_id, old_value)
      VALUES (${deletedBy}, 'DELETE', 'roster', ${id}, ${JSON.stringify(oldRoster[0])})
    `;
  } catch (error) {
    throw new Error('Database Error: Failed to delete roster.');
  }

  revalidatePath('/dashboard/roster');
}

// ============ USER MANAGEMENT (STAR only) ============
const UserSchema = z.object({
  accountNumber: z.string().min(3, 'Account number must be at least 3 characters.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
  name: z.string().min(1, 'Please enter a name.'),
  role: z.enum(['STAR', 'OTHER']),
  language: z.enum(['en', 'zh']),
});

export type UserState = {
  errors?: {
    accountNumber?: string[];
    password?: string[];
    name?: string[];
    role?: string[];
  };
  message?: string | null;
};

export async function createUser(
  createdBy: number,
  permissions: Record<string, boolean>,
  prevState: UserState,
  formData: FormData
): Promise<UserState> {
  const validatedFields = UserSchema.safeParse({
    accountNumber: formData.get('accountNumber'),
    password: formData.get('password'),
    name: formData.get('name'),
    role: formData.get('role'),
    language: formData.get('language'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to create user.',
    };
  }

  const { accountNumber, password, name, role, language } = validatedFields.data;

  try {
    // Hash password (you should use bcrypt in production)
    const bcrypt = require('bcrypt');
    const hashedPassword = await bcrypt.hash(password, 10);

    await sql`
      INSERT INTO users (account_number, password, name, role, permissions, language, created_by)
      VALUES (${accountNumber}, ${hashedPassword}, ${name}, ${role}, ${JSON.stringify(permissions)}, ${language}, ${createdBy})
    `;

    // Log the action
    await sql`
      INSERT INTO auditlog (user_id, action, table_name, new_value)
      VALUES (${createdBy}, 'UPDATE_USER', 'users', ${JSON.stringify({ accountNumber, name, role })})
    `;
  } catch (error: any) {
    if (error.code === '23505') { // Unique violation
      return { message: 'Account number already exists.' };
    }
    return { message: 'Database Error: Failed to create user.' };
  }

  revalidatePath('/dashboard/users');
  redirect('/dashboard/users');
}

export async function updateUserPassword(
  userId: number,
  updatedBy: number,
  newPassword: string
) {
  try {
    const bcrypt = require('bcrypt');
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await sql`
      UPDATE users SET password = ${hashedPassword} WHERE id = ${userId}
    `;

    // Log the action
    await sql`
      INSERT INTO auditlog (user_id, action, table_name, record_id)
      VALUES (${updatedBy}, 'UPDATE_PASSWORD', 'users', ${userId})
    `;

    return { success: true };
  } catch (error) {
    return { success: false, message: 'Failed to update password.' };
  }
}

export async function toggleUserActive(userId: number, updatedBy: number) {
  try {
    await sql`
      UPDATE users SET is_active = NOT is_active WHERE id = ${userId}
    `;

    // Log the action
    await sql`
      INSERT INTO auditlog (user_id, action, table_name, record_id)
      VALUES (${updatedBy}, 'UPDATE_USER', 'users', ${userId})
    `;

    revalidatePath('/dashboard/users');
    return { success: true };
  } catch (error) {
    return { success: false, message: 'Failed to toggle user status.' };
  }
}

export async function updateUserPermissions(
  userId: number,
  updatedBy: number,
  permissions: Record<string, boolean>
) {
  try {
    // Get old permissions for audit
    const oldUser = await sql`SELECT permissions FROM users WHERE id = ${userId}`;

    await sql`
      UPDATE users SET permissions = ${JSON.stringify(permissions)} WHERE id = ${userId}
    `;

    // Log the action
    await sql`
      INSERT INTO auditlog (user_id, action, table_name, record_id, old_value, new_value)
      VALUES (${updatedBy}, 'UPDATE_USER', 'users', ${userId},
              ${JSON.stringify(oldUser[0]?.permissions)}, ${JSON.stringify(permissions)})
    `;

    revalidatePath('/dashboard/users');
    return { success: true };
  } catch (error) {
    console.error('Failed to update permissions:', error);
    return { success: false, message: 'Failed to update permissions.' };
  }
}
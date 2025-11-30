// app/seed/route.ts
// This file is no longer needed since we seed directly in Neon SQL Editor
// Keeping it to prevent build errors

import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ 
    message: 'Seeding is done directly in Neon SQL Editor. No need to use this route.',
    instructions: [
      '1. Go to Neon Dashboard',
      '2. Open SQL Editor',
      '3. Run factorysight_schema_clean.sql',
    ]
  });
}

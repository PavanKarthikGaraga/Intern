/**
 * GET /api/dashboard/admin/slots → every slot that has registered students.
 * Used by admin slot filters so new slots (e.g. Slot 10+ / PBL) appear automatically.
 */
import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const [rows] = await db.execute(
      `SELECT DISTINCT slot FROM registrations WHERE slot IS NOT NULL AND slot <> '' ORDER BY CAST(slot AS UNSIGNED)`
    );
    const slots = rows
      .map((r) => parseInt(String(r.slot).replace(/\D/g, ''), 10))
      .filter((n) => Number.isInteger(n) && n > 0);
    return NextResponse.json({ success: true, slots: [...new Set(slots)] });
  } catch (err) {
    console.error('[admin/slots] failed:', err);
    return NextResponse.json({ success: false, error: 'Could not load slots' }, { status: 500 });
  }
}

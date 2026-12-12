import { neon } from '@neondatabase/serverless'

export const dynamic = 'force-dynamic'

export async function GET() {
  const databaseUrl =
    process.env.STORAGE_DATABASE_URL_DATABASE_URL ||
    process.env.STORAGE_DATABASE_URL

  if (!databaseUrl) {
    return Response.json(
      { ok: false, error: 'Branch data is unavailable' },
      { status: 503 },
    )
  }

  try {
    const sql = neon(databaseUrl)
    const branches = await sql`
      SELECT id, code, name_ar AS name, address, phone, status
      FROM public.branches
      WHERE is_active IS TRUE
      ORDER BY name_ar ASC
    `

    return Response.json(
      { ok: true, branches },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch {
    return Response.json(
      { ok: false, error: 'Branch data is unavailable' },
      { status: 503 },
    )
  }
}

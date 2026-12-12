import { neon } from '@neondatabase/serverless'

export async function GET() {
  const databaseUrl =
    process.env.STORAGE_DATABASE_URL_DATABASE_URL ||
    process.env.STORAGE_DATABASE_URL

  if (!databaseUrl) {
    return Response.json(
      { ok: false, error: 'Database is unavailable' },
      { status: 503 },
    )
  }

  try {
    const sql = neon(databaseUrl)
    const result = await sql`
      SELECT
        COUNT(*)::int AS total,
        COUNT(*) FILTER (WHERE stock > 0)::int AS in_stock
      FROM public."STORAGE_DATABASE_TABLE"
      WHERE "needsReview" IS FALSE
    `

    return Response.json({
      ok: true,
      database: 'connected',
      products: Number(result[0]?.total ?? 0),
      inStock: Number(result[0]?.in_stock ?? 0),
    })
  } catch {
    return Response.json(
      { ok: false, error: 'Database health check failed' },
      { status: 503 },
    )
  }
}

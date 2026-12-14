export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Read inside the handler so this describes the serving function, not the build.
// Deliberately expose only the Node version and the already-public release SHA.
export function GET() {
  return Response.json(
    { node: process.version, sha: process.env.VERCEL_GIT_COMMIT_SHA ?? null },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}

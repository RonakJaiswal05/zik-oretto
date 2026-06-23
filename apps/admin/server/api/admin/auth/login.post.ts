export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  if (!body?.email || !body?.password) {
    throw createError({ statusCode: 400, message: 'Email and password required' })
  }
  // Full auth logic added in M3 — dev stub only
  throw createError({ statusCode: 401, message: 'Auth not yet configured — complete M3 first' })
})

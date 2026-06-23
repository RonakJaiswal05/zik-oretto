export default defineEventHandler((event) => {
  const token = getCookie(event, 'admin_token')
  if (!token) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }
  // Full JWT verification added in M3
  return { ok: true }
})

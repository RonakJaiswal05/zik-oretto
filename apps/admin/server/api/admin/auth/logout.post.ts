export default defineEventHandler((event) => {
  deleteCookie(event, 'admin_token', {
    httpOnly: true,
    path: '/',
    sameSite: 'lax',
  })
  return { ok: true }
})

import { jwtVerify } from 'jose'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const token  = getCookie(event, 'admin_token')

  if (!token) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }

  try {
    const secret  = new TextEncoder().encode(config.jwtSecret)
    const { payload } = await jwtVerify(token, secret)
    return { id: payload.sub, email: payload.email as string }
  } catch {
    deleteCookie(event, 'admin_token', { path: '/' })
    throw createError({ statusCode: 401, message: 'Session expired — please sign in again' })
  }
})

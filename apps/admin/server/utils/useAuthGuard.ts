import { jwtVerify } from 'jose'
import type { H3Event } from 'h3'

export async function useAuthGuard(event: H3Event) {
  const config = useRuntimeConfig()
  const token  = getCookie(event, 'admin_token')

  if (!token) throw createError({ statusCode: 401, message: 'Unauthorized' })

  try {
    const secret  = new TextEncoder().encode(config.jwtSecret)
    const { payload } = await jwtVerify(token, secret)
    return { id: payload.sub as string, email: payload.email as string }
  } catch {
    throw createError({ statusCode: 401, message: 'Session expired' })
  }
}

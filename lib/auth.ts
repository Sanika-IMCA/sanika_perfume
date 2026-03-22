import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import connectToDatabase from '@/lib/db'
import User from '@/models/User'

const secretKey = process.env.JWT_SECRET || 'fallback-secret-for-development'
const key = new TextEncoder().encode(secretKey)

export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(key)
}

export async function decrypt(input: string): Promise<any> {
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ['HS256'],
    })
    return payload
  } catch (error) {
    return null
  }
}

export async function createSession(userId: string) {
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  const session = await encrypt({ userId, expires })

  const cookieStore = await cookies()
  cookieStore.set('session', session, {
    expires,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  })
}

export async function deleteSession() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
}

export async function verifySession() {
  const cookieStore = await cookies()
  const session = cookieStore.get('session')?.value

  if (!session) return null

  const payload = await decrypt(session)

  if (!payload?.userId) {
    return null
  }

  return { userId: payload.userId as string }
}

export async function getUser() {
  const session = await verifySession()
  if (!session) return null

  await connectToDatabase()
  const user = await User.findById(session.userId).lean()
  if (!user) return null

  return {
    id: user._id.toString(),
    email: user.email,
    full_name: user.full_name,
  }
}

import { NextResponse } from 'next/server'
import crypto from 'crypto'
import connectToDatabase from '@/lib/db'
import User from '@/models/User'
import { sendPasswordResetEmail } from '@/lib/mail'

export async function POST(req: Request) {
  try {
    const { email } = await req.json()

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    await connectToDatabase()

    const user = await User.findOne({ email })

    // Return success even if user not found to prevent email enumeration
    if (!user) {
      return NextResponse.json({ success: true })
    }

    // Generate token
    const resetToken = crypto.randomBytes(32).toString('hex')
    const resetTokenExpiry = new Date(Date.now() + 3600000) // 1 hour

    user.reset_token = resetToken
    user.reset_token_expiry = resetTokenExpiry
    await user.save()

    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/reset-password?token=${resetToken}`
    
    await sendPasswordResetEmail(user.email, resetUrl)

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Forgot password error:', error)
    return NextResponse.json({ error: 'Error processing request' }, { status: 500 })
  }
}

import { NextResponse } from 'next/server'
import { getUser } from '@/lib/auth'
import connectToDatabase from '@/lib/db'
import User from '@/models/User'

export async function GET() {
  try {
    const user = await getUser()
    return NextResponse.json({ user })
  } catch (error) {
    return NextResponse.json({ user: null })
  }
}

export async function PUT(req: Request) {
  try {
    const user = await getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    
    const { full_name } = await req.json()
    await connectToDatabase()
    
    await User.findByIdAndUpdate(user.id, { full_name })
    return NextResponse.json({ success: true })
  } catch (err) {
    return NextResponse.json({ error: 'Error updating user' }, { status: 500 })
  }
}

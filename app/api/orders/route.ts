import { NextResponse } from 'next/server'
import connectToDatabase from '@/lib/db'
import Order from '@/models/Order'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const email = searchParams.get('email')

    if (!email) {
      return new NextResponse('Email required', { status: 400 })
    }

    await connectToDatabase()
    const orders = await Order.find({ email }).sort({ createdAt: -1 })
    return NextResponse.json(orders)
  } catch (error) {
    return new NextResponse('Error fetching orders', { status: 500 })
  }
}

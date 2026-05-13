import { NextResponse } from "next/server"
import crypto from 'crypto'
import connectToDatabase from '@/lib/db'
import Order from '@/models/Order'

export async function POST(req: Request) {
  try {
    const { items, user } = await req.json()

    if (!items || items.length === 0) {
      return new NextResponse("Products not found", { status: 400 })
    }

    const amount = items.reduce((sum: number, item: any) => {
      const itemPrice = Number(item.price || 0)
      const itemQuantity = Number(item.quantity || 1)
      return sum + itemPrice * itemQuantity
    }, 0)

    const shipping = amount > 0 ? 15 : 0;
    const tax = amount * 0.08;
    const totalAmount = (amount + shipping + tax).toFixed(2);

    const txnid = `txn_${Date.now()}_${Math.floor(Math.random() * 1000)}`
    const productinfo = "Premium perfume order"
    const firstname = user?.full_name || "Guest"
    const email = user?.email || "guest@example.com"
    const phone = "9999999999" 

    await connectToDatabase()
    await Order.create({
      email,
      firstname,
      items: items.map((i: any) => ({
        id: i.id,
        name: i.name,
        price: i.price,
        quantity: i.quantity || 1
      })),
      amount: Number(totalAmount),
      txnid,
      status: 'PENDING'
    })
 
    
    const surl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/success`
    const furl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/cancel`

    const key = process.env.PAYU_KEY || ""
    const salt = process.env.PAYU_SALT || ""

    if (!key || !salt) {
      console.error("[CHECKOUT_ERROR] Missing PayU credentials")
      return new NextResponse("Payment gateway not configured", { status: 500 })
    }

    // PayU hash generation
    const hashString = `${key}|${txnid}|${totalAmount}|${productinfo}|${firstname}|${email}|||||||||||${salt}`
    const hash = crypto.createHash('sha512').update(hashString).digest('hex')

    return NextResponse.json({
      key,
      txnid,
      amount: totalAmount,
      productinfo,
      firstname,
      email,
      phone,
      surl,
      furl,
      hash
    })
  } catch (error: any) {
    console.error("[CHECKOUT_ERROR] Fully Caught Error:", {
      message: error?.message,
      type: error?.type,
      name: error?.name,
      stack: error?.stack,
    })
    return new NextResponse(`Internal Error: ${error?.message || "Unknown"}`, { status: 500 })
  }
}

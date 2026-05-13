import { NextResponse } from 'next/server'
import connectToDatabase from '@/lib/db'
import CommunityPost from '@/models/CommunityPost'

export async function GET() {
  try {
    await connectToDatabase()
    const posts = await CommunityPost.find({}).sort({ createdAt: -1 })
    return NextResponse.json(posts)
  } catch (error) {
    return new NextResponse('Error fetching posts', { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    await connectToDatabase()
    const newPost = await CommunityPost.create({
      author: body.author || 'Anonymous User',
      title: body.title,
      content: body.content,
      category: body.category || 'Discussion',
    })
    return NextResponse.json(newPost)
  } catch (error) {
    return new NextResponse('Error creating post', { status: 500 })
  }
}

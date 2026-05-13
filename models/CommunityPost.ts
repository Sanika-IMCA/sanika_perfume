import mongoose from 'mongoose'

const CommunityPostSchema = new mongoose.Schema({
  author: { type: String, required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, required: true },
  likes: { type: Number, default: 0 },
  comments: { type: Number, default: 0 },
}, { timestamps: true })

export default mongoose.models.CommunityPost || mongoose.model('CommunityPost', CommunityPostSchema)

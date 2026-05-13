import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password_hash: {
    type: String,
    required: true,
  },
  full_name: {
    type: String,
    required: true,
  },
  reset_token: {
    type: String,
  },
  reset_token_expiry: {
    type: Date,
  },
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);

import mongoose from "mongoose";

// Entry {
//   _id: ObjectId,
//   userId: ObjectId,
//   date: Date,
//   content: string,
//   createdAt: Date
// }

const entrySchema = new mongoose.Schema({
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     required: true
//   },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  content: {
    type: String,
    required: true
  }
}, { timestamps: true });

const Entry = mongoose.model('Entry', entrySchema);

export default Entry;
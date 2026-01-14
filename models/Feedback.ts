import { Schema, model, models } from "mongoose"

export type CampType = "winter" | "nextgen-14" | "nextgen-21"

export interface BeforeAfter {
  skills: number
  confidence: number
  friends: number
}

export interface Feedback {
  nickname?: string
  age: number
  campType: CampType
  rating: number
  message: string
  imageUrl?: string
  beforeAfter: BeforeAfter
  badge: string
  createdAt: Date
}

const BeforeAfterSchema = new Schema<BeforeAfter>(
  {
    skills: { type: Number, min: 1, max: 5, required: true },
    confidence: { type: Number, min: 1, max: 5, required: true },
    friends: { type: Number, min: 1, max: 5, required: true },
  },
  { _id: false },
)

const FeedbackSchema = new Schema<Feedback>(
  {
    nickname: { type: String, trim: true },
    age: { type: Number, required: true, min: 5, max: 18 },
    campType: {
      type: String,
      enum: ["winter", "nextgen-14", "nextgen-21"],
      required: true,
    },
    rating: { type: Number, required: true, min: 1, max: 5 },
    message: { type: String, required: true, trim: true, maxlength: 500 },
    imageUrl: { type: String },
    beforeAfter: { type: BeforeAfterSchema, required: true },
    badge: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  },
)

export const FeedbackModel = models.Feedback || model<Feedback>("Feedback", FeedbackSchema)


import express from "express"
import cors from "cors"
import { json } from "body-parser"
import { connectToDatabase } from "@/lib/db"
import { FeedbackModel, type CampType } from "@/models/Feedback"

const app = express()

app.use(cors())
app.use(json())

function getBadgeForCamp(campType: CampType) {
  if (campType === "winter") {
    return "Winter Explorer"
  }

  return "Next Gen Leader"
}

app.post("/api/feedback", async (req, res) => {
  try {
    await connectToDatabase()

    const { nickname, age, campType, rating, message, imageUrl, beforeAfter } = req.body

    const badge = getBadgeForCamp(campType)

    const feedback = await FeedbackModel.create({
      nickname,
      age,
      campType,
      rating,
      message,
      imageUrl,
      beforeAfter,
      badge,
    })

    res.status(201).json({ success: true, feedback })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("[POST /api/feedback] Error:", error)
    res.status(500).json({ success: false, error: "Алдаа гарлаа. Дахин оролдоно уу." })
  }
})

app.get("/api/feedback", async (req, res) => {
  try {
    await connectToDatabase()

    const { campType } = req.query
    const query: Record<string, unknown> = {}

    if (campType) {
      query.campType = campType
    }

    const feedbacks = await FeedbackModel.find(query).sort({ createdAt: -1 }).lean()

    res.json({ success: true, feedbacks })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("[GET /api/feedback] Error:", error)
    res.status(500).json({ success: false, error: "Алдаа гарлаа. Дахин оролдоно уу." })
  }
})

app.get("/api/featured", async (_req, res) => {
  try {
    await connectToDatabase()

    const feedbacks = await FeedbackModel.find({ rating: { $gte: 4 } })
      .sort({ createdAt: -1 })
      .limit(6)
      .lean()

    res.json({ success: true, feedbacks })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("[GET /api/featured] Error:", error)
    res.status(500).json({ success: false, error: "Алдаа гарлаа. Дахин оролдоно уу." })
  }
})

export default app


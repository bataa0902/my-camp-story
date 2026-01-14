import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"
import { FeedbackModel } from "@/models/Feedback"

export async function GET() {
  try {
    await connectToDatabase()

    const feedbacks = await FeedbackModel.find({ rating: { $gte: 4 } })
      .sort({ createdAt: -1 })
      .limit(6)
      .lean()

    return NextResponse.json({ success: true, feedbacks })
  } catch (error) {
    console.error("[GET /api/featured] Error:", error)
    return NextResponse.json({ success: false, error: "Алдаа гарлаа. Дахин оролдоно уу." }, { status: 500 })
  }
}


import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"
import { FeedbackModel, type CampType } from "@/models/Feedback"

function getBadgeForCamp(campType: CampType) {
  if (campType === "winter") {
    return "Winter Explorer"
  }

  return "Next Gen Leader"
}

export async function POST(request: Request) {
  try {
    await connectToDatabase()

    const body = await request.json()

    const {
      nickname,
      age,
      campType,
      rating,
      message,
      imageUrl,
      beforeAfter,
    }: {
      nickname?: string
      age: number
      campType: CampType
      rating: number
      message: string
      imageUrl?: string
      beforeAfter: { skills: number; confidence: number; friends: number }
    } = body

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

    return NextResponse.json({ success: true, feedback }, { status: 201 })
  } catch (error) {
    console.error("[POST /api/feedback] Error:", error)
    return NextResponse.json({ success: false, error: "Алдаа гарлаа. Дахин оролдоно уу." }, { status: 500 })
  }
}

export async function GET(request: Request) {
  try {
    await connectToDatabase()

    const { searchParams } = new URL(request.url)
    const campType = searchParams.get("campType")

    const query: Record<string, unknown> = {}
    if (campType) {
      query.campType = campType
    }

    const feedbacks = await FeedbackModel.find(query).sort({ createdAt: -1 }).lean()

    return NextResponse.json({ success: true, feedbacks })
  } catch (error) {
    console.error("[GET /api/feedback] Error:", error)
    return NextResponse.json({ success: false, error: "Алдаа гарлаа. Дахин оролдоно уу." }, { status: 500 })
  }
}


import { NextResponse } from "next/server"
import { v2 as cloudinary } from "cloudinary"

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file")

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json({ success: false, error: "Файл олдсонгүй." }, { status: 400 })
    }

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    const result = await new Promise<cloudinary.UploadApiResponse>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "my-camp-story",
            resource_type: "image",
          },
          (error, uploadResult) => {
            if (error || !uploadResult) {
              reject(error)
            } else {
              resolve(uploadResult)
            }
          },
        )
        .end(buffer)
    })

    return NextResponse.json(
      {
        success: true,
        url: result.secure_url,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[POST /api/upload] Error:", error)
    return NextResponse.json({ success: false, error: "Зураг upload хийх үед алдаа гарлаа." }, { status: 500 })
  }
}


"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Star, Upload } from "lucide-react"
import { cn } from "@/lib/utils"

type CampType = "winter" | "nextgen-14" | "nextgen-21"

interface FeedbackFormProps {
  onSubmitted?: () => void
}

export function FeedbackForm({ onSubmitted }: FeedbackFormProps) {
  const router = useRouter()

  const [nickname, setNickname] = useState("")
  const [age, setAge] = useState<number | undefined>()
  const [campType, setCampType] = useState<CampType | undefined>()
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [message, setMessage] = useState("")
  const [skills, setSkills] = useState(3)
  const [confidence, setConfidence] = useState(3)
  const [friends, setFriends] = useState(3)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!age || !campType || rating === 0 || !message.trim()) {
      setError("Заавал бөглөх талбаруудаа шалгана уу.")
      return
    }

    setIsSubmitting(true)

    try {
      let imageUrl: string | undefined

      if (imageFile) {
        const uploadData = new FormData()
        uploadData.append("file", imageFile)

        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: uploadData,
        })

        if (!uploadRes.ok) {
          throw new Error("Failed to upload image")
        }

        const uploadJson = await uploadRes.json()
        imageUrl = uploadJson.url as string
      }

      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nickname: nickname || undefined,
          age,
          campType,
          rating,
          message,
          imageUrl,
          beforeAfter: {
            skills,
            confidence,
            friends,
          },
        }),
      })

      if (!res.ok) {
        throw new Error("Failed to submit feedback")
      }

      if (onSubmitted) {
        onSubmitted()
      } else {
        router.refresh()
      }
    } catch {
      setError("Алдаа гарлаа. Дахин оролдоно уу.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Nickname */}
      <div className="space-y-2">
        <Label htmlFor="nickname">Хоч нэр (заавал биш)</Label>
        <Input
          id="nickname"
          placeholder="Жишээ: Болд"
          className="rounded-xl"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
        />
      </div>

      {/* Age */}
      <div className="space-y-2">
        <Label htmlFor="age">Нас</Label>
        <Select
          value={age?.toString() ?? ""}
          onValueChange={(value) => setAge(Number(value))}
        >
          <SelectTrigger className="rounded-xl">
            <SelectValue placeholder="Насаа сонгоно уу" />
          </SelectTrigger>
          <SelectContent>
            {Array.from({ length: 13 }, (_, i) => i + 6).map((a) => (
              <SelectItem key={a} value={a.toString()}>
                {a} нас
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Camp Type */}
      <div className="space-y-2">
        <Label htmlFor="campType">Кэмпийн төрөл</Label>
        <Select
          value={campType}
          onValueChange={(value: CampType) => setCampType(value)}
        >
          <SelectTrigger className="rounded-xl">
            <SelectValue placeholder="Кэмп сонгоно уу" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="winter">Winter Camp (7 хоног)</SelectItem>
            <SelectItem value="nextgen-14">Next Gen (14 хоног)</SelectItem>
            <SelectItem value="nextgen-21">Next Gen (21 хоног)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Star Rating */}
      <div className="space-y-2">
        <Label>Үнэлгээ</Label>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="p-1 transition-transform hover:scale-110"
            >
              <Star
                className={cn(
                  "w-8 h-8 transition-colors",
                  (hoveredRating || rating) >= star ? "fill-accent text-accent" : "text-muted-foreground",
                )}
              />
            </button>
          ))}
          {rating > 0 && <span className="ml-2 text-sm text-muted-foreground">{rating} / 5</span>}
        </div>
      </div>

      {/* Feedback Text */}
      <div className="space-y-2">
        <Label htmlFor="feedback">Юу таалагдсан бэ?</Label>
        <Textarea
          id="feedback"
          placeholder="Кэмпийн талаар өөрийн бодлоо бичээрэй..."
          className="rounded-xl min-h-32 resize-none"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      {/* Before & After sliders */}
      <div className="space-y-4">
        <p className="text-sm font-medium text-foreground">Кэмпийн өмнө ба дараа (1–5)</p>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span>Ур чадвар</span>
            <span>{skills}</span>
          </div>
          <Slider
            min={1}
            max={5}
            step={1}
            value={[skills]}
            onValueChange={([value]) => setSkills(value)}
          />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span>Итгэлтэй байдал</span>
            <span>{confidence}</span>
          </div>
          <Slider
            min={1}
            max={5}
            step={1}
            value={[confidence]}
            onValueChange={([value]) => setConfidence(value)}
          />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span>Найз нөхөд</span>
            <span>{friends}</span>
          </div>
          <Slider
            min={1}
            max={5}
            step={1}
            value={[friends]}
            onValueChange={([value]) => setFriends(value)}
          />
        </div>
      </div>

      {/* Image Upload */}
      <div className="space-y-2">
        <Label>Зураг оруулах (заавал биш)</Label>
        <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors">
          {imagePreview ? (
            <div className="relative w-32 h-32 mx-auto mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-xl" />
              <button
                type="button"
                onClick={() => setImagePreview(null)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full text-xs"
              >
                ✕
              </button>
            </div>
          ) : (
            <>
              <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground mb-2">Зураг чирж оруулах эсвэл</p>
            </>
          )}
          <label className="cursor-pointer">
            <span className="text-primary font-medium hover:underline">
              {imagePreview ? "Өөр зураг сонгох" : "Файл сонгох"}
            </span>
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
          </label>
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button
        type="submit"
        size="lg"
        className="w-full rounded-xl gap-2"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Илгээж байна..." : "Илгээх"}
      </Button>
    </form>
  )
}


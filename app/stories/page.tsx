"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { StoryCard } from "@/components/story-card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookOpen, Filter } from "lucide-react"

type CampType = "winter" | "nextgen14" | "nextgen21"

interface Story {
  image: string
  nickname: string
  text: string
  reactions?: {
    thumbsUp: number
    fire: number
    smile: number
  }
  campType: CampType
  age: number
  badge?: string
}

const staticStories: Story[] = [
  {
    image: "/happy-mongolian-student-at-summer-camp-taking-phot.jpg",
    nickname: "Болд",
    text: "Winter Camp маш гоё байсан! Шинэ найзуудтай танилцаж, маш их зүйл сурсан.",
    reactions: { thumbsUp: 24, fire: 12, smile: 18 },
    campType: "winter" as const,
    age: 10,
  },
  {
    image: "/teenage-girl-smiling-at-coding-camp-with-laptop.jpg",
    nickname: "Сарангоо",
    text: "Next Gen 14 хоногт програмчлал сурсан. Одоо өөрийн app хийж чадаж байна!",
    reactions: { thumbsUp: 45, fire: 28, smile: 32 },
    campType: "nextgen14" as const,
    age: 14,
  },
  {
    image: "/young-boy-excited-at-robotics-workshop-camp.jpg",
    nickname: "Тэмүүлэн",
    text: "Робот хийх дуртай болсон. Багш нар маш сайн заадаг байсан.",
    reactions: { thumbsUp: 38, fire: 22, smile: 25 },
    campType: "winter" as const,
    age: 9,
  },
  {
    image: "/student-presenting-project-at-tech-camp.jpg",
    nickname: "Номин",
    text: "21 хоногийн турш маш их зүйл сурсан. Найзуудтайгаа төсөл хийсэн!",
    reactions: { thumbsUp: 52, fire: 35, smile: 40 },
    campType: "nextgen21" as const,
    age: 16,
  },
  {
    image: "/excited-child-at-winter-camp-building-snowman.jpg",
    nickname: "Батаа",
    text: "Өвлийн кэмп маш гайхалтай байсан! Найзуудтайгаа цас тоглож, кодчлол сурсан.",
    reactions: { thumbsUp: 32, fire: 18, smile: 24 },
    campType: "winter" as const,
    age: 8,
  },
  {
    image: "/girl-learning-to-code-at-computer-winter-camp.jpg",
    nickname: "Оюунаа",
    text: "Scratch дээр анхны тоглоомоо хийсэн. Багш нар маш тэвчээртэй заадаг.",
    reactions: { thumbsUp: 45, fire: 28, smile: 35 },
    campType: "winter" as const,
    age: 11,
  },
  {
    image: "/teenage-student-coding-python-on-laptop.jpg",
    nickname: "Баярмаа",
    text: "14 хоногт Python сурсан. Одоо өөрийн тоглоом хийж чадаж байна.",
    reactions: { thumbsUp: 52, fire: 35, smile: 40 },
    campType: "nextgen14" as const,
    age: 15,
  },
  {
    image: "/placeholder.svg?height=400&width=400",
    nickname: "Тэмүүжин",
    text: "21 хоногийн турш AI-ийн тухай сурсан. Машин сургалтын загвар хийсэн.",
    reactions: { thumbsUp: 68, fire: 45, smile: 52 },
    campType: "nextgen21" as const,
    age: 17,
  },
  {
    image: "/kids-doing-team-activities-indoor-winter.jpg",
    nickname: "Энхжин",
    text: "7 хоногийн турш маш их найзуудтай болсон. Дахин ирмээр байна!",
    reactions: { thumbsUp: 28, fire: 15, smile: 22 },
    campType: "winter" as const,
    age: 10,
  },
  {
    image: "/placeholder.svg?height=400&width=400",
    nickname: "Номундарь",
    text: "Бүтэн робот угсарч, програмчилсан. Маш их мэдлэг авсан.",
    reactions: { thumbsUp: 72, fire: 50, smile: 55 },
    campType: "nextgen21" as const,
    age: 16,
  },
  {
    image: "/child-presenting-artwork-at-camp.jpg",
    nickname: "Тэмүүлэн",
    text: "Зургийн цаг дуртай байсан. Өөрийн робот зурж үзүүлсэн.",
    reactions: { thumbsUp: 38, fire: 22, smile: 30 },
    campType: "winter" as const,
    age: 7,
  },
  {
    image: "/placeholder.svg?height=400&width=400",
    nickname: "Анужин",
    text: "Багтайгаа startup төсөл хийсэн. Илтгэх чадвар маш их сайжирсан.",
    reactions: { thumbsUp: 65, fire: 42, smile: 48 },
    campType: "nextgen21" as const,
    age: 17,
  },
]

export default function StoriesPage() {
  const [campFilter, setCampFilter] = useState<string>("all")
  const [ageFilter, setAgeFilter] = useState<string>("all")
  const [stories, setStories] = useState<Story[]>(staticStories)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/feedback")
        if (!res.ok) return
        const data = await res.json()
        if (!data.feedbacks) return

        const fromDb: Story[] = data.feedbacks.map((item: any) => ({
          image: item.imageUrl || "/placeholder.svg",
          nickname: item.nickname || "Нууц навчигч",
          text: item.message,
          reactions: { thumbsUp: 0, fire: 0, smile: 0 },
          campType:
            item.campType === "winter"
              ? "winter"
              : item.campType === "nextgen-14"
                ? "nextgen14"
                : "nextgen21",
          age: item.age ?? 0,
          badge: item.badge,
        }))

        setStories(fromDb.length > 0 ? fromDb : staticStories)
      } catch {
        setStories(staticStories)
      }
    }

    load()
  }, [])

  const filteredStories = stories.filter((story) => {
    const campMatch = campFilter === "all" || story.campType === campFilter
    const ageMatch =
      ageFilter === "all" ||
      (ageFilter === "young" && story.age <= 10) ||
      (ageFilter === "middle" && story.age > 10 && story.age <= 14) ||
      (ageFilter === "teen" && story.age > 14)
    return campMatch && ageMatch
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-b from-accent/20 via-background to-background py-12 md:py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 text-accent-foreground text-sm font-medium mb-6">
              <BookOpen className="w-4 h-4" />
              Сурагчдын түүхүүд
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-4 text-balance">
              Бүх түүхүүд
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Манай кэмпэд оролцсон сурагчдын бодит туршлага, дурсамжуудыг уншаарай
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="py-6 border-b border-border bg-card sticky top-16 z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Filter className="w-4 h-4" />
                <span className="text-sm font-medium">Шүүлтүүр:</span>
              </div>
              <Select value={campFilter} onValueChange={setCampFilter}>
                <SelectTrigger className="w-44 rounded-full">
                  <SelectValue placeholder="Кэмпийн төрөл" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Бүгд</SelectItem>
                  <SelectItem value="winter">Winter Camp</SelectItem>
                  <SelectItem value="nextgen14">Next Gen 14</SelectItem>
                  <SelectItem value="nextgen21">Next Gen 21</SelectItem>
                </SelectContent>
              </Select>
              <Select value={ageFilter} onValueChange={setAgeFilter}>
                <SelectTrigger className="w-44 rounded-full">
                  <SelectValue placeholder="Насны бүлэг" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Бүх нас</SelectItem>
                  <SelectItem value="young">6-10 нас</SelectItem>
                  <SelectItem value="middle">11-14 нас</SelectItem>
                  <SelectItem value="teen">15+ нас</SelectItem>
                </SelectContent>
              </Select>
              {(campFilter !== "all" || ageFilter !== "all") && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-full"
                  onClick={() => {
                    setCampFilter("all")
                    setAgeFilter("all")
                  }}
                >
                  Цэвэрлэх
                </Button>
              )}
              <span className="ml-auto text-sm text-muted-foreground">{filteredStories.length} түүх</span>
            </div>
          </div>
        </section>

        {/* Stories Grid */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            {filteredStories.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredStories.map((story, index) => (
                  <StoryCard key={index} {...story} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">Энэ шүүлтүүрт тохирох түүх олдсонгүй</p>
                <Button
                  variant="outline"
                  className="mt-4 rounded-full bg-transparent"
                  onClick={() => {
                    setCampFilter("all")
                    setAgeFilter("all")
                  }}
                >
                  Бүх түүхийг харах
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { StoryCard } from "@/components/story-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkles, Rocket, Code, Brain, Lightbulb, Users, Presentation, Cpu } from "lucide-react"

const skills = [
  { icon: Code, label: "Програмчлал", description: "Python, JavaScript, Scratch" },
  { icon: Cpu, label: "Робот техник", description: "Arduino, робот угсрах" },
  { icon: Brain, label: "AI & ML", description: "Хиймэл оюун ухаан" },
  { icon: Lightbulb, label: "Бүтээлч сэтгэлгээ", description: "Дизайн, төсөл хийх" },
  { icon: Users, label: "Багийн ажил", description: "Хамтран ажиллах" },
  { icon: Presentation, label: "Илтгэх", description: "Төслөө танилцуулах" },
]

const stories14 = [
  {
    image: "/teenage-student-coding-python-on-laptop.jpg",
    nickname: "Баярмаа",
    text: "14 хоногт Python сурсан. Одоо өөрийн тоглоом хийж чадаж байна. Маш гайхалтай туршлага!",
    reactions: { thumbsUp: 52, fire: 35, smile: 40 },
  },
  {
    image: "/placeholder.svg?height=400&width=400",
    nickname: "Ганзориг",
    text: "Робот хийх маш дуртай болсон. Багш нар маш сайн заадаг, ойлгомжтой тайлбарладаг.",
    reactions: { thumbsUp: 48, fire: 30, smile: 35 },
  },
  {
    image: "/placeholder.svg?height=400&width=400",
    nickname: "Сарантуяа",
    text: "Анхны төслөө хамгаалсан. Маш их зүйл сурч, шинэ найзуудтай болсон.",
    reactions: { thumbsUp: 45, fire: 28, smile: 32 },
  },
]

const stories21 = [
  {
    image: "/placeholder.svg?height=400&width=400",
    nickname: "Тэмүүжин",
    text: "21 хоногийн турш AI-ийн тухай сурсан. Машин сургалтын загвар хийсэн. Гайхалтай!",
    reactions: { thumbsUp: 68, fire: 45, smile: 52 },
  },
  {
    image: "/placeholder.svg?height=400&width=400",
    nickname: "Номундарь",
    text: "Бүтэн робот угсарч, програмчилсан. Маш их мэдлэг авсан, дахин ирмээр байна.",
    reactions: { thumbsUp: 72, fire: 50, smile: 55 },
  },
  {
    image: "/placeholder.svg?height=400&width=400",
    nickname: "Анужин",
    text: "Багтайгаа startup төсөл хийсэн. Илтгэх чадвар маш их сайжирсан. Гайхалтай туршлага!",
    reactions: { thumbsUp: 65, fire: 42, smile: 48 },
  },
]

export default function NextGenPage() {
  const [activeTab, setActiveTab] = useState("14")

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-secondary/10 via-background to-background">
          <div className="container mx-auto px-4 py-12 md:py-20">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-6">
                  <Rocket className="w-4 h-4" />
                  14 / 21 хоногийн хөтөлбөр
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6 text-balance">
                  Next Gen
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 text-pretty">
                  Урт хугацааны гүнзгий суралцах хөтөлбөр. Технологи, бүтээлч сэтгэлгээ, багийн ажил.
                </p>
                <Link href="/feedback">
                  <Button size="lg" className="rounded-full gap-2 text-lg px-8 bg-secondary hover:bg-secondary/90">
                    <Sparkles className="w-5 h-5" />
                    Сэтгэгдлээ үлдээх
                  </Button>
                </Link>
              </div>
              <div className="flex-1 w-full max-w-lg">
                <div className="relative aspect-square">
                  <Image
                    src="/placeholder.svg?height=600&width=600"
                    alt="Next Gen illustration"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Сурах ур чадварууд</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Next Gen хөтөлбөрт ирээдүйд хэрэгтэй ур чадваруудыг эзэмшинэ
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {skills.map((skill, index) => (
                <Card
                  key={index}
                  className="rounded-2xl border-2 border-border hover:border-secondary/50 transition-colors text-center"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-secondary/10 mx-auto mb-4">
                      <skill.icon className="w-7 h-7 text-secondary" />
                    </div>
                    <h3 className="font-bold text-foreground mb-1">{skill.label}</h3>
                    <p className="text-xs text-muted-foreground">{skill.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stories Section with Tabs */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Сурагчдын түүхүүд</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Next Gen хөтөлбөрт оролцсон сурагчдын бодит туршлагууд
              </p>
            </div>

            <Tabs defaultValue="14" className="w-full" onValueChange={setActiveTab}>
              <div className="flex justify-center mb-8">
                <TabsList className="rounded-full p-1">
                  <TabsTrigger value="14" className="rounded-full px-6 py-2">
                    14 хоног
                  </TabsTrigger>
                  <TabsTrigger value="21" className="rounded-full px-6 py-2">
                    21 хоног
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="14">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {stories14.map((story, index) => (
                    <StoryCard key={index} {...story} campType="nextgen14" />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="21">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {stories21.map((story, index) => (
                    <StoryCard key={index} {...story} campType="nextgen21" />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Video Placeholder Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Видео түүхүүд</h2>
              <p className="text-muted-foreground">Сурагчдын туршлагыг видеогоор үзээрэй</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="rounded-2xl overflow-hidden">
                  <div className="relative aspect-video bg-muted flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <span className="text-sm">Видео тун удахгүй</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Next Gen-д оролцсон уу?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">Өөрийн туршлагаа бусадтай хуваалцаарай!</p>
            <Link href="/feedback">
              <Button size="lg" className="rounded-full gap-2 text-lg px-8 bg-secondary hover:bg-secondary/90">
                <Sparkles className="w-5 h-5" />
                Сэтгэгдлээ үлдээх
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

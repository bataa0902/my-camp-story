import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, ArrowRight, Tent, Calendar, Users, Star } from "lucide-react"

import { StoryCard } from "@/components/story-card"

async function getFeaturedStories() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/featured`, {
      next: { revalidate: 60 },
    })
    if (!res.ok) return null
    const data = await res.json()
    return data.feedbacks as
      | {
          _id: string
          nickname?: string
          message: string
          imageUrl?: string
          campType: "winter" | "nextgen-14" | "nextgen-21"
          badge: string
        }[]
      | null
  } catch {
    return null
  }
}

const stats = [
  { icon: Users, value: "500+", label: "Оролцогчид" },
  { icon: Star, value: "4.9", label: "Үнэлгээ" },
  { icon: Calendar, value: "5+", label: "Жил" },
]

export default async function HomePage() {
  const featuredStories = await getFeaturedStories()
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background">
          <div className="container mx-auto px-4 py-12 md:py-20">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 text-accent-foreground text-sm font-medium mb-6">
                  <Tent className="w-4 h-4" />
                  Tsonjin Cyber Boarding School
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6 text-balance">
                  My Camp Story
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 text-pretty">
                  Сурагчдын бодит түүхүүд, дурсамжууд болон туршлагууд. Winter Camp болон Next Gen хөтөлбөрүүдэд
                  оролцсон сурагчдын сэтгэгдлүүд.
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                  <Link href="/feedback">
                    <Button size="lg" className="rounded-full gap-2 text-lg px-8">
                      <Sparkles className="w-5 h-5" />
                      Сэтгэгдлээ үлдээх
                    </Button>
                  </Link>
                  <Link href="/stories">
                    <Button variant="outline" size="lg" className="rounded-full gap-2 text-lg px-8 bg-transparent">
                      Түүхүүд унших
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex-1 w-full max-w-lg">
                <div className="relative aspect-square">
                  <Image
                    src="/happy-diverse-students-at-technology-summer-camp-w.jpg"
                    alt="Camp illustration"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-8 border-y border-border bg-card">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Манай хөтөлбөрүүд</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Хүүхэд бүрд тохирсон хөтөлбөрүүд</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <Link href="/winter-camp">
                <Card className="group rounded-3xl border-2 border-border hover:border-primary transition-colors overflow-hidden h-full">
                  <div className="relative h-48 bg-primary/10">
                    <Image
                      src="/winter-camp-snow-activities-kids-illustration.jpg"
                      alt="Winter Camp"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                        7 хоног
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Winter Camp</h3>
                    <p className="text-muted-foreground">
                      Өвлийн амралтаар зохиогддог, богино хугацааны эрчимтэй хөтөлбөр.
                    </p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/next-gen">
                <Card className="group rounded-3xl border-2 border-border hover:border-secondary transition-colors overflow-hidden h-full">
                  <div className="relative h-48 bg-secondary/10">
                    <Image
                      src="/next-generation-tech-camp-coding-robotics-kids-ill.jpg"
                      alt="Next Gen"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary/10 text-secondary">
                        14 / 21 хоног
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Next Gen</h3>
                    <p className="text-muted-foreground">
                      Урт хугацааны гүнзгий суралцах хөтөлбөр. Технологи, бүтээлч сэтгэлгээ.
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Stories Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Онцлох түүхүүд</h2>
                <p className="text-muted-foreground">Сурагчдын бодит туршлагууд</p>
              </div>
              <Link href="/stories">
                <Button variant="outline" className="rounded-full gap-2 bg-transparent">
                  Бүгдийг харах
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            {featuredStories && featuredStories.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredStories.map((story) => (
                  <StoryCard
                    key={story._id}
                    image={story.imageUrl || "/placeholder.svg"}
                    nickname={story.nickname || "Нууц навчигч"}
                    text={story.message}
                    campType={
                      story.campType === "winter"
                        ? "winter"
                        : story.campType === "nextgen-14"
                          ? "nextgen14"
                          : "nextgen21"
                    }
                    badge={story.badge}
                  />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">Одоогоор онцлох түүх алга. Эхлээд өөрийн түүхээ нэмээрэй!</p>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <Card className="rounded-3xl bg-primary text-primary-foreground overflow-hidden">
              <CardContent className="p-8 md:p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Өөрийн түүхээ хуваалц!</h2>
                <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto text-lg">
                  Та манай кэмпэд оролцож байсан уу? Өөрийн туршлага, дурсамжаа бусадтай хуваалцаарай.
                </p>
                <Link href="/feedback">
                  <Button size="lg" variant="secondary" className="rounded-full gap-2 text-lg px-8">
                    <Sparkles className="w-5 h-5" />
                    Сэтгэгдлээ үлдээх
                  </Button>
                </Link>
                <p className="text-sm text-primary-foreground/60 mt-4">Бүх сурагчдад нээлттэй</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

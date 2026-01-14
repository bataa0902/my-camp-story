"use client"

import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, CheckCircle2 } from "lucide-react"
import { FeedbackForm } from "@/components/feedback-form"
import { useState } from "react"

export default function FeedbackPage() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="max-w-md w-full rounded-3xl text-center">
            <CardContent className="p-8">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Баярлалаа!</h2>
              <p className="text-muted-foreground mb-6">
                Таны сэтгэгдлийг хүлээн авлаа. Бидэнтэй хуваалцсанд баярлалаа!
              </p>
              <Button className="rounded-full" onClick={() => setSubmitted(false)}>
                Өөр сэтгэгдэл үлдээх
              </Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
              {/* Left side - Illustration */}
              <div className="w-full lg:w-1/3 lg:sticky lg:top-24">
                <div className="text-center lg:text-left mb-8 lg:mb-0">
                  <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4 text-balance">
                    Сэтгэгдлээ хуваалцаарай!
                  </h1>
                  <p className="text-muted-foreground mb-6">Таны туршлага бусад хүүхдүүдэд урам өгнө</p>
                  <div className="relative aspect-square max-w-sm mx-auto lg:mx-0">
                    <Image
                      src="/placeholder.svg?height=400&width=400"
                      alt="Feedback illustration"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Right side - Form */}
              <div className="w-full lg:w-2/3">
                <Card className="rounded-3xl border-2 border-border">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl">Сэтгэгдлийн маягт</CardTitle>
                    <p className="text-sm text-muted-foreground">Бүх сурагчдад нээлттэй</p>
                  </CardHeader>
                  <CardContent>
                    <FeedbackForm onSubmitted={() => setSubmitted(true)} />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { StoryCard } from "@/components/story-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Snowflake, Users, Code, Gamepad2, Palette, Music } from "lucide-react"

const activities = [
  { icon: Code, label: "Програмчлал", description: "Үндсэн кодчилол сурах" },
  { icon: Gamepad2, label: "Тоглоом", description: "Багийн тоглоомууд" },
  { icon: Palette, label: "Урлаг", description: "Бүтээлч төслүүд" },
  { icon: Music, label: "Хөгжим", description: "Хамтын дуу хөгжим" },
  { icon: Users, label: "Найзууд", description: "Шинэ найзууд олох" },
  { icon: Snowflake, label: "Өвлийн спорт", description: "Гадна үйл ажиллагаа" },
]

const winterStories = [
  {
    image: "/excited-child-at-winter-camp-building-snowman.jpg",
    nickname: "Батаа",
    text: "Өвлийн кэмп маш гайхалтай байсан! Найзуудтайгаа цас тоглож, кодчлол сурсан.",
    reactions: { thumbsUp: 32, fire: 18, smile: 24 },
  },
  {
    image: "/girl-learning-to-code-at-computer-winter-camp.jpg",
    nickname: "Оюунаа",
    text: "Scratch дээр анхны тоглоомоо хийсэн. Багш нар маш тэвчээртэй заадаг.",
    reactions: { thumbsUp: 45, fire: 28, smile: 35 },
  },
  {
    image: "/kids-doing-team-activities-indoor-winter.jpg",
    nickname: "Энхжин",
    text: "7 хоногийн турш маш их найзуудтай болсон. Дахин ирмээр байна!",
    reactions: { thumbsUp: 28, fire: 15, smile: 22 },
  },
  {
    image: "/child-presenting-artwork-at-camp.jpg",
    nickname: "Тэмүүлэн",
    text: "Зургийн цаг дуртай байсан. Өөрийн робот зурж үзүүлсэн.",
    reactions: { thumbsUp: 38, fire: 22, smile: 30 },
  },
  {
    image: "/happy-student-at-winter-coding-bootcamp.jpg",
    nickname: "Сүхээ",
    text: "Компьютертэй ажиллах дуртай болсон. Гэртээ ч дадлага хийж байна.",
    reactions: { thumbsUp: 41, fire: 25, smile: 28 },
  },
  {
    image: "/children-playing-educational-games-winter-camp.jpg",
    nickname: "Мөнхзул",
    text: "Тоглоомууд маш сонирхолтой байсан. Математик тоглоом дуртай!",
    reactions: { thumbsUp: 35, fire: 20, smile: 26 },
  },
]

export default function WinterCampPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background">
          <div className="container mx-auto px-4 py-12 md:py-20">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <Snowflake className="w-4 h-4" />7 хоногийн хөтөлбөр
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6 text-balance">
                  Winter Camp
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 text-pretty">
                  Өвлийн амралтаар зохиогддог, богино хугацааны эрчимтэй хөтөлбөр. Шинэ найзууд, шинэ мэдлэг, шинэ
                  дурсамж.
                </p>
                <Link href="/feedback">
                  <Button size="lg" className="rounded-full gap-2 text-lg px-8">
                    <Sparkles className="w-5 h-5" />
                    Сэтгэгдлээ үлдээх
                  </Button>
                </Link>
              </div>
              <div className="flex-1 w-full max-w-lg">
                <div className="relative aspect-square">
                  <Image
                    src="/winter-camp-fun-activities-kids-snow-illustration-.jpg"
                    alt="Winter Camp illustration"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Activities Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Үйл ажиллагаанууд</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Winter Camp-д хүүхдүүд олон төрлийн сонирхолтой үйл ажиллагаанд оролцоно
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {activities.map((activity, index) => (
                <Card
                  key={index}
                  className="rounded-2xl border-2 border-border hover:border-primary/50 transition-colors text-center"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mx-auto mb-4">
                      <activity.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-foreground mb-1">{activity.label}</h3>
                    <p className="text-xs text-muted-foreground">{activity.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stories Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Сурагчдын сэтгэгдлүүд</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Winter Camp-д оролцсон сурагчдын бодит туршлагууд
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {winterStories.map((story, index) => (
                <StoryCard key={index} {...story} campType="winter" />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Winter Camp-д оролцсон уу?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">Өөрийн туршлагаа бусадтай хуваалцаарай!</p>
            <Link href="/feedback">
              <Button size="lg" className="rounded-full gap-2 text-lg px-8">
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

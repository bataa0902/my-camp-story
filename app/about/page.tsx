import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, School, Target, Heart, Mail, Phone, MapPin } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Зорилго",
    description: "Хүүхэд бүрд ирээдүйн ур чадварыг эзэмшүүлэх, бүтээлч сэтгэлгээг хөгжүүлэх",
  },
  {
    icon: Heart,
    title: "Үнэт зүйлс",
    description: "Аюулгүй, дэмжлэгтэй орчин, хүүхдийн сонирхлыг дээдлэх, инноваци",
  },
  {
    icon: School,
    title: "Туршлага",
    description: "5+ жилийн туршлага, 500+ оролцогч, мэргэжлийн багш нар",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-muted via-background to-background py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <School className="w-4 h-4" />
                  Бидний тухай
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6 text-balance">
                  Tsonjin Cyber Boarding School
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 text-pretty">
                  Монголын тэргүүлэгч технологийн сургууль. Хүүхдүүдэд ирээдүйн ур чадварыг эзэмшүүлэх Winter Camp болон
                  Next Gen хөтөлбөрүүдийг зохион байгуулдаг.
                </p>
              </div>
              <div className="flex-1 w-full max-w-lg">
                <div className="relative aspect-square">
                  <Image
                    src="/placeholder.svg?height=600&width=600"
                    alt="School illustration"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Манай эрхэм зорилго</h2>
              <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
                Хүүхэд бүрд технологийн боломжийг нээж өгөх, бүтээлч сэтгэлгээ, багаар ажиллах чадварыг хөгжүүлэх замаар
                ирээдүйн манлайлагчдыг бэлтгэх.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {values.map((value, index) => (
                <Card key={index} className="rounded-3xl border-2 border-border text-center">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mx-auto mb-6">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Camp Programs */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Манай хөтөлбөрүүд</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="rounded-3xl border-2 border-primary/20 overflow-hidden">
                <div className="relative h-48 bg-primary/10">
                  <Image src="/placeholder.svg?height=300&width=500" alt="Winter Camp" fill className="object-cover" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-foreground mb-3">Winter Camp</h3>
                  <p className="text-muted-foreground mb-4">
                    Өвлийн амралтаар зохиогддог 7 хоногийн богино хугацааны эрчимтэй хөтөлбөр. Програмчлал, робот
                    техник, урлаг, спортын үйл ажиллагаанууд.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                      7 хоног
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                      6-14 нас
                    </span>
                  </div>
                </CardContent>
              </Card>
              <Card className="rounded-3xl border-2 border-secondary/20 overflow-hidden">
                <div className="relative h-48 bg-secondary/10">
                  <Image src="/placeholder.svg?height=300&width=500" alt="Next Gen" fill className="object-cover" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-foreground mb-3">Next Gen</h3>
                  <p className="text-muted-foreground mb-4">
                    14 эсвэл 21 хоногийн урт хугацааны гүнзгий суралцах хөтөлбөр. Python, AI, робот техник, төсөл
                    хамгаалалт.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary">
                      14 / 21 хоног
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                      12-18 нас
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Холбоо барих</h2>
              <p className="text-muted-foreground">Бидэнтэй холбогдоорой</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card className="rounded-2xl text-center">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mx-auto mb-4">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">Имэйл</h3>
                  <p className="text-muted-foreground text-sm">info@tsonjin.edu.mn</p>
                </CardContent>
              </Card>
              <Card className="rounded-2xl text-center">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mx-auto mb-4">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">Утас</h3>
                  <p className="text-muted-foreground text-sm">+976 7711 1234</p>
                </CardContent>
              </Card>
              <Card className="rounded-2xl text-center">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mx-auto mb-4">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">Хаяг</h3>
                  <p className="text-muted-foreground text-sm">Улаанбаатар хот</p>
                </CardContent>
              </Card>
            </div>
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
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

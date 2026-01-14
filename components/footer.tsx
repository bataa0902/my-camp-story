import Link from "next/link"
import { Tent, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground">
              <Tent className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-foreground">My Camp Story</span>
          </Link>

          <nav className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link href="/winter-camp" className="text-muted-foreground hover:text-foreground transition-colors">
              Winter Camp
            </Link>
            <Link href="/next-gen" className="text-muted-foreground hover:text-foreground transition-colors">
              Next Gen
            </Link>
            <Link href="/stories" className="text-muted-foreground hover:text-foreground transition-colors">
              Түүхүүд
            </Link>
            <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
              Бидний тухай
            </Link>
          </nav>

          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-secondary fill-secondary" />
            <span>by Tsonjin</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

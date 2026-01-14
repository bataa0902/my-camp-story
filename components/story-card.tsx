import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { ThumbsUp, Flame, Smile } from "lucide-react"

interface StoryCardProps {
  image: string
  nickname: string
  text: string
  reactions?: {
    thumbsUp: number
    fire: number
    smile: number
  }
  campType?: "winter" | "nextgen14" | "nextgen21"
  badge?: string
}

export function StoryCard({ image, nickname, text, reactions, campType, badge }: StoryCardProps) {
  return (
    <Card className="overflow-hidden rounded-2xl border-2 border-border hover:border-primary/50 transition-colors group">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={image || "/placeholder.svg"}
          alt={`${nickname}-ийн түүх`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {campType && (
          <div className="absolute top-3 right-3">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent text-accent-foreground">
              {campType === "winter" ? "Winter Camp" : campType === "nextgen14" ? "14 хоног" : "21 хоног"}
            </span>
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-2 mb-1">
          <p className="font-bold text-foreground">{nickname}</p>
          {badge && (
            <span className="inline-flex items-center rounded-full bg-primary/10 text-primary text-[11px] font-semibold px-2 py-0.5">
              {badge}
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground line-clamp-3 mb-3">{text}</p>
        {reactions && (
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
              <ThumbsUp className="w-4 h-4" />
              <span>{reactions.thumbsUp}</span>
            </button>
            <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-secondary transition-colors">
              <Flame className="w-4 h-4" />
              <span>{reactions.fire}</span>
            </button>
            <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-accent transition-colors">
              <Smile className="w-4 h-4" />
              <span>{reactions.smile}</span>
            </button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

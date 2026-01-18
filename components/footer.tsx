import { Sparkles, Instagram, Globe } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background/50">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Sparkles className="h-4 w-4" />
          <span>ChackMateImg.ai</span>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-sm text-muted-foreground">
            Made by <span className="font-medium text-foreground">Bhavya S Solanki</span>
          </p>
          <div className="flex items-center gap-2">
            <Link
              href="https://www.instagram.com/bhavya_._007/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </Link>
            <Link
              href="https://bhavyasolanki.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              aria-label="Website"
            >
              <Globe className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

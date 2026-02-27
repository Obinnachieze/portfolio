import Link from "next/link"
import { Github, Linkedin, Twitter } from "lucide-react"

export function Footer() {
    return (
        <footer className="border-t border-white/5 bg-background py-12 md:py-16">
            <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">

                <div className="flex flex-col items-center md:items-start gap-2">
                    <Link href="/" className="font-heading text-xl font-bold tracking-tighter">
                        Creator<span className="text-primary">.</span>
                    </Link>
                    <p className="text-sm text-muted-foreground text-center md:text-left">
                        Crafting digital experiences with precision and intent.
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 duration-200">
                        <Github className="h-5 w-5" />
                        <span className="sr-only">GitHub</span>
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 duration-200">
                        <Linkedin className="h-5 w-5" />
                        <span className="sr-only">LinkedIn</span>
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 duration-200">
                        <Twitter className="h-5 w-5" />
                        <span className="sr-only">Twitter</span>
                    </a>
                </div>
            </div>
        </footer>
    )
}

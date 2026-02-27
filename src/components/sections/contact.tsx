"use client"

import { Button } from "@/components/ui/button"
import { FadeIn, Section } from "@/components/layout/section"
import { Mail } from "lucide-react"

export function Contact() {
    return (
        <Section id="contact" className="bg-card/30 border-t border-white/5 py-32 md:py-48 text-center relative overflow-hidden">
            {/* Subtle glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10 mix-blend-screen" />

            <FadeIn className="max-w-2xl mx-auto flex flex-col items-center">
                <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tighter mb-6">
                    Ready to <span className="text-primary">build?</span>
                </h2>

                <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                    Whether you need a full system architecture overhaul or a pixel-perfect front-end implementation, I'm currently available for freelance opportunities.
                </p>

                <Button size="lg" className="h-14 px-8 text-base rounded-full font-semibold group bg-primary/20 text-primary border border-primary/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300" asChild>
                    <a href="mailto:hello@example.com">
                        Say Hello
                        <Mail className="ml-2 h-5 w-5 transition-transform group-hover:scale-110" />
                    </a>
                </Button>
            </FadeIn>
        </Section>
    )
}

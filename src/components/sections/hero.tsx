"use client"

import { Button } from "@/components/ui/button"
import { FadeIn, Section } from "@/components/layout/section"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function Hero() {
    return (
        <Section className="min-h-[90vh] flex flex-col justify-center overflow-hidden pt-32 pb-16">
            {/* Background glow effects */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 mix-blend-screen animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-[100px] -z-10 mix-blend-screen" />

            <FadeIn className="pt-20">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8">
                    <Sparkles className="h-4 w-4" />
                    <span>Available for new opportunities</span>
                </div>

                <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 leading-[1.1]">
                    Building digital <br />
                    <span className="text-gradient">experiences</span> that scale.
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
                    I'm a senior full-stack architect and UI/UX engineer. I craft premium,
                    production-grade web applications that blend aesthetic beauty with robust system architecture.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Button size="lg" className="rounded-full font-semibold group h-12 px-8" asChild>
                        <Link href="#work">
                            View My Work
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                    <Button size="lg" variant="outline" className="rounded-full font-semibold h-12 px-8 bg-background/50 backdrop-blur-sm" asChild>
                        <Link href="#about">
                            Get to Know Me
                        </Link>
                    </Button>
                </div>
            </FadeIn>
        </Section>
    )
}

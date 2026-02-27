"use client"

import { FadeIn, Section } from "@/components/layout/section"
import { Code2, Layers, Cpu } from "lucide-react"

const principles = [
    {
        icon: Layers,
        title: "Design Systems",
        description: "Every color, shadow, and spacing is mathematically intentional. True premium design comes from cohesive, reusable systems, not ad-hoc styling."
    },
    {
        icon: Code2,
        title: "Clean Architecture",
        description: "Semantic markup, strict type-safety, and decoupled logic. Code shouldn't just run; it should be legible, extensible, and a joy to maintain."
    },
    {
        icon: Cpu,
        title: "Performance & Scale",
        description: "Caching strategies, edge networks, and optimized assets. A beautiful interface means nothing if it takes three seconds to load."
    }
]

export function About() {
    return (
        <Section id="about" className="bg-card/30 border-y border-white/5 relative">
            <FadeIn>
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

                    <div className="sticky top-32">
                        <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tighter mb-6">
                            Engineering with <br />
                            <span className="text-primary">intent.</span>
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            With over 10 years of experience, I approach development holistically.
                            The line between engineering and design is artificial. A great product requires
                            deep empathy for the user interface, alongside a rigorous, scalable backend architecture.
                        </p>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            My archetype is the Creator: I build not just for functionality, but for self-expression
                            and the pursuit of craftsmanship in the digital space.
                        </p>
                    </div>

                    <div className="grid gap-8">
                        {principles.map((principle, index) => {
                            const Icon = principle.icon
                            return (
                                <FadeIn key={index} delay={index * 0.1} className="glass rounded-2xl p-8 hover:bg-card/60 transition-colors duration-300">
                                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="font-heading text-xl font-bold mb-3">{principle.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {principle.description}
                                    </p>
                                </FadeIn>
                            )
                        })}
                    </div>

                </div>
            </FadeIn>
        </Section>
    )
}

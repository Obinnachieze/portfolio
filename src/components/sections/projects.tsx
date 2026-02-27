"use client"

import { FadeIn, Section } from "@/components/layout/section"
import { ExternalLink, Github, Folder } from "lucide-react"

const projects = [
    {
        title: "Project Jarvis",
        description: "An advanced Voice-controlled intelligent assistant. Refactored the STT flow and optimized Gemini API execution for minimal latency.",
        stack: ["Node.js", "WebSockets", "Gemini API"],
        link: "#",
        github: "#"
    },
    {
        title: "AeroScape Suite",
        description: "A comprehensive SaaS platform. Redesigned the core UI system, introducing a custom sticky glassmorphic navbar and premium card components.",
        stack: ["React", "TypeScript", "Tailwind"],
        link: "#",
        github: "#"
    },
    {
        title: "System Architecture Audit",
        description: "Security and compliance audit following OWASP Top 10. Implemented robust JWT auth, Content Security Policies, and rate-limiting.",
        stack: ["Express", "Redis", "Security"],
        link: "#",
        github: "#"
    }
]

export function Projects() {
    return (
        <Section id="work" className="relative">
            <FadeIn className="mb-16">
                <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                    Featured <span className="text-primary">Work.</span>
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl">
                    A selection of recent projects emphasizing complex front-end interactions and secure, scalable backend systems.
                </p>
            </FadeIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, index) => (
                    <FadeIn
                        key={index}
                        delay={index * 0.15}
                        className="group relative flex flex-col justify-between glass rounded-3xl p-8 hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_0_40px_-10px_rgba(var(--primary),0.3)]"
                    >
                        <div>
                            <div className="flex justify-between items-start mb-6">
                                <div className="h-10 w-10 text-primary">
                                    <Folder className="h-10 w-10" />
                                </div>
                                <div className="flex gap-4 text-muted-foreground">
                                    <a href={project.github} className="hover:text-primary transition-colors"><Github className="h-5 w-5" /></a>
                                    <a href={project.link} className="hover:text-primary transition-colors"><ExternalLink className="h-5 w-5" /></a>
                                </div>
                            </div>

                            <h3 className="font-heading text-xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                                {project.description}
                            </p>
                        </div>

                        <ul className="flex flex-wrap gap-2 mt-auto">
                            {project.stack.map(tech => (
                                <li key={tech} className="text-xs font-mono text-primary/80 bg-primary/10 px-2 py-1 rounded-md">
                                    {tech}
                                </li>
                            ))}
                        </ul>
                    </FadeIn>
                ))}
            </div>
        </Section>
    )
}

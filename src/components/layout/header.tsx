"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { cn } from "@/lib/utils"

export function Header() {
    const { scrollY } = useScroll()
    const [isScrolled, setIsScrolled] = React.useState(false)

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50)
    })

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled ? "py-4" : "py-6"
            )}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div
                    className={cn(
                        "mx-auto flex max-w-5xl items-center justify-between rounded-2xl px-6 py-4 transition-all duration-500",
                        isScrolled ? "glass shadow-lg" : "bg-transparent"
                    )}
                >
                    <Link href="/" className="font-heading text-xl font-bold tracking-tighter">
                        Creator<span className="text-primary">.</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                        <Link href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                            About
                        </Link>
                        <Link href="#work" className="text-muted-foreground hover:text-foreground transition-colors">
                            Work
                        </Link>
                        <Link href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                            Contact
                        </Link>
                    </nav>
                </div>
            </div>
        </motion.header>
    )
}

"use client"

import { cn } from "@/lib/utils"
import { HTMLAttributes } from "react"
import { motion, HTMLMotionProps } from "framer-motion"

interface SectionProps extends HTMLAttributes<HTMLElement> {
    container?: boolean
}

export function Section({ className, container = true, children, ...props }: SectionProps) {
    return (
        <section
            className={cn(
                "py-24 md:py-32 lg:py-40 relative isolate",
                className
            )}
            {...props}
        >
            {container ? (
                <div className="container px-4 md:px-6 mx-auto max-w-5xl">
                    {children}
                </div>
            ) : (
                children
            )}
        </section>
    )
}

export function FadeIn({
    children,
    className,
    delay = 0,
    ...props
}: HTMLMotionProps<"div"> & { delay?: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    )
}

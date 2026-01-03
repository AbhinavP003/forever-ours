"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { format, isFuture } from "date-fns";
import { Clock } from "lucide-react";

interface TimelineEvent {
    date: string | Date;
    title: string;
    description: string;
}

interface TimelineProps {
    events: TimelineEvent[];
}

export function Timeline({ events }: TimelineProps) {
    return (
        <div className="relative border-l-2 border-primary/10 ml-4 md:ml-6 space-y-12 py-4">
            {events.map((event, index) => {
                const eventDate = new Date(event.date);
                const isUpcoming = isFuture(eventDate);

                return (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.15, duration: 0.5 }}
                        viewport={{ once: true }}
                        className="relative pl-8 md:pl-10 group"
                    >
                        {/* Timeline Dot */}
                        <div className={cn(
                            "absolute top-1 left-[-9px] h-4 w-4 rounded-full border-4 border-background transition-colors duration-300",
                            isUpcoming ? "bg-primary/50 animate-pulse" : "bg-primary"
                        )} />

                        {/* Date Badge */}
                        <div className="flex items-center gap-2 mb-2">
                            <time className={cn(
                                "text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded-full",
                                isUpcoming
                                    ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                                    : "bg-primary/10 text-primary"
                            )}>
                                {format(eventDate, "MMMM do, yyyy")}
                            </time>
                            {isUpcoming && (
                                <span className="flex items-center text-xs text-muted-foreground gap-1">
                                    <Clock className="w-3 h-3" /> Upcoming
                                </span>
                            )}
                        </div>

                        <h3 className={cn(
                            "text-xl font-serif font-bold text-foreground mb-2 group-hover:text-primary transition-colors",
                            isUpcoming && "text-muted-foreground"
                        )}>
                            {event.title}
                        </h3>

                        <p className="text-base leading-relaxed text-muted-foreground max-w-md">
                            {event.description}
                        </p>
                    </motion.div>
                );
            })}
        </div>
    );
}

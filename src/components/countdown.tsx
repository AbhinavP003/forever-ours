"use client";

import { useEffect, useState } from "react";
import { intervalToDuration } from "date-fns";
import { motion } from "framer-motion";

interface CountdownProps {
    targetDate: Date;
    label?: string; // Optional custom label
}

export function Countdown({ targetDate, label }: CountdownProps) {
    const [mounted, setMounted] = useState(false);
    const [duration, setDuration] = useState({
        years: 0,
        months: 0,
        days: 0,
        hours: 0,
        minutes: 0,
    });

    useEffect(() => {
        setMounted(true);
        const calculateTime = () => {
            const now = new Date();
            // Handle both Past and Future dates
            // If targetDate is in past (e.g. First Meeting), we show "Time Since"
            // If targetDate is in future (e.g. Wedding), we show "Time Until"

            const start = targetDate < now ? targetDate : now;
            const end = targetDate < now ? now : targetDate;

            const dur = intervalToDuration({ start, end });

            setDuration({
                years: dur.years || 0,
                months: dur.months || 0,
                days: dur.days || 0,
                hours: dur.hours || 0,
                minutes: dur.minutes || 0,
            });
        };

        calculateTime();
        const timer = setInterval(calculateTime, 1000); // Update every second

        return () => clearInterval(timer);
    }, [targetDate]);

    if (!mounted) return null;

    return (
        <div className="flex flex-col items-center space-y-4">
            {label && <h2 className="text-2xl font-serif text-primary/80">{label}</h2>}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-6 text-center">
                {duration.years > 0 && <TimeUnit value={duration.years} label="Years" />}
                <TimeUnit value={duration.months} label="Months" />
                <TimeUnit value={duration.days} label="Days" />
                <TimeUnit value={duration.hours} label="Hours" />
                <TimeUnit value={duration.minutes} label="Minutes" />
            </div>
        </div>
    );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center p-3 md:p-4 bg-card/40 backdrop-blur-sm rounded-xl border border-primary/20 shadow-sm min-w-[80px]"
        >
            <span className="text-3xl md:text-4xl font-bold text-primary font-serif tabular-nums">
                {value}
            </span>
            <span className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{label}</span>
        </motion.div>
    );
}

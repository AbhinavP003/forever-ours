"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { UploadMemory } from "@/components/upload-memory";
import { supabase } from "@/lib/supabase";

interface Memory {
    id: string;
    image_url: string;
    caption?: string;
    created_at: string;
}

// Placeholder images as fallback
const PLACEHOLDERS = [
    "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=2787&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=2793&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2940&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=2942&auto=format&fit=crop",
];

export function Gallery() {
    const [memories, setMemories] = useState<Memory[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchMemories = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('memories')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) {
                console.warn("Could not fetch memories (might be missing credentials/table), showing placeholders.", error);
                // Transform placeholders to Memory format for demo
                const fakeMemories = PLACEHOLDERS.map((url, i) => ({
                    id: `placeholder-${i}`,
                    image_url: url,
                    created_at: new Date().toISOString()
                }));
                setMemories(fakeMemories);
            } else if (data) {
                setMemories(data);
                // If no data, maybe show placeholders too? Or just empty state.
                if (data.length === 0) {
                    const fakeMemories = PLACEHOLDERS.map((url, i) => ({
                        id: `placeholder-${i}`,
                        image_url: url,
                        created_at: new Date().toISOString()
                    }));
                    setMemories(fakeMemories);
                }
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMemories();
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground">Captured moments of us.</p>
                <UploadMemory onUploadComplete={fetchMemories} />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {memories.map((memory, index) => (
                    <motion.div
                        key={memory.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
                        className={cn(
                            "relative aspect-square overflow-hidden rounded-xl shadow-md cursor-pointer group",
                            index === 0 && "md:col-span-2 md:row-span-2"
                        )}
                    >
                        <img
                            src={memory.image_url}
                            alt={memory.caption || "Memory"}
                            className="w-full h-full object-cover"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                        {memory.caption && (
                            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                                {memory.caption}
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

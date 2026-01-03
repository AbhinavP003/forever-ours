"use client";

import { Timeline } from "@/components/timeline";
import { Gallery } from "@/components/gallery";
import { LoveNotes } from "@/components/love-notes";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Image as ImageIcon, MessageCircleHeart } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const MILESTONES = [
    {
        date: "2025-04-28",
        title: "The Beginning",
        description: "The moment our eyes met, and the world stopped for just a second. April 28th, 2025 marked the start of our beautiful forever."
    },
    {
        date: "2025-05-23",
        title: "Our Engagement",
        description: "A promise made, a ring exchanged, and hearts officially intertwined. May 23rd, 2025 was the day we said 'Yes' to a lifetime together."
    },
    {
        date: "2026-05-01",
        title: "The Day We Become Family",
        description: "Counting down the days until we officially become husband and wife. May 1st, 2026—the first day of the rest of our lives."
    },
];


export default function Dashboard() {
    return (
        <div className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <header className="flex items-center justify-between pb-6 border-b border-border">
                    <div className="space-y-1">
                        <h1 className="text-3xl font-serif font-bold tracking-tight">Our Dashboard</h1>
                        <p className="text-muted-foreground">Welcome to our little corner of the internet.</p>
                    </div>
                    <Link href="/">
                        <Button variant="ghost" size="sm">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back Home
                        </Button>
                    </Link>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Gallery Section */}
                        <section>
                            <div className="flex items-center gap-2 mb-4">
                                <ImageIcon className="h-5 w-5 text-primary" />
                                <h2 className="text-xl font-semibold">Memories</h2>
                            </div>
                            <Gallery />
                        </section>

                        {/* Timeline Section */}
                        <section>
                            <div className="flex items-center gap-2 mb-4">
                                <Calendar className="h-5 w-5 text-primary" />
                                <h2 className="text-xl font-semibold">Our Journey</h2>
                            </div>
                            <Card>
                                <CardContent className="pt-6">
                                    <Timeline events={MILESTONES} />
                                </CardContent>
                            </Card>
                        </section>
                    </div>

                    {/* Sidebar Area */}
                    <div className="space-y-8">
                        {/* Love Notes Section */}
                        <section>
                            <div className="flex items-center gap-2 mb-4">
                                <MessageCircleHeart className="h-5 w-5 text-primary" />
                                <h2 className="text-xl font-semibold">Love Notes</h2>
                            </div>
                            <LoveNotes />
                        </section>

                        {/* Quick Stats or Other Widgets */}
                        <Card className="bg-primary/5 border-primary/10">
                            <CardHeader>
                                <CardTitle className="text-base text-primary">Did you know?</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">
                                    We've been together for over 1,000,000 minutes! That's a lot of minutes.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}

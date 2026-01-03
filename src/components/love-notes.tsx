"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send } from "lucide-react";

export function LoveNotes() {
    const [note, setNote] = useState("");
    const [notes, setNotes] = useState([
        { id: 1, text: "Can't wait to see you!", date: "Today" },
        { id: 2, text: "You are my sunshine.", date: "Yesterday" },
    ]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!note.trim()) return;

        setNotes([{ id: Date.now(), text: note, date: "Just now" }, ...notes]);
        setNote("");
    };

    return (
        <div className="space-y-6">
            <Card className="border-none shadow-none bg-secondary/50">
                <CardHeader>
                    <CardTitle className="text-lg">Leave a Note</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="flex gap-2">
                        <input
                            type="text"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Write something sweet..."
                            className="flex-1 bg-background rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                        <Button size="icon" type="submit">
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-3">
                {notes.map((n) => (
                    <div
                        key={n.id}
                        className="bg-card p-4 rounded-lg shadow-sm border border-border flex justify-between items-start animate-in fade-in slide-in-from-bottom-2"
                    >
                        <p className="text-sm">{n.text}</p>
                        <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">{n.date}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

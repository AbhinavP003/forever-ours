"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Upload, ImageIcon, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";

interface UploadMemoryProps {
    onUploadComplete?: () => void;
}

export function UploadMemory({ onUploadComplete }: UploadMemoryProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        // Check for valid configuration
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        console.log("Supabase URL Configured:", supabaseUrl ? "Yes" : "No", supabaseUrl);

        if (!supabaseUrl) {
            alert("Supabase Configuration Missing! Check console for details.");
            return;
        }

        try {
            setUploading(true);
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `${fileName}`;

            // Upload to Storage
            const { error: uploadError } = await supabase.storage
                .from('gallery')
                .upload(filePath, file);

            if (uploadError) {
                throw uploadError;
            }

            // Get Public URL
            const { data: { publicUrl } } = supabase.storage
                .from('gallery')
                .getPublicUrl(filePath);

            // Save to Database
            const { error: dbError } = await supabase
                .from('memories')
                .insert([
                    { image_url: publicUrl, caption: "A beautiful memory" }
                ]);

            if (dbError) {
                throw dbError;
            }

            setIsOpen(false);
            setFile(null);
            setPreview(null);
            if (onUploadComplete) onUploadComplete();

        } catch (error) {
            console.error('Error uploading:', error);
            alert('Error uploading photo. Please check the console.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                    <Upload className="h-4 w-4" />
                    Add Memory
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Upload a Memory</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col items-center gap-6 py-4">
                    <div
                        className={cn(
                            "w-full h-64 border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer transition-colors relative overflow-hidden",
                            file ? "border-primary/50 bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50"
                        )}
                        onClick={() => document.getElementById('file-input')?.click()}
                    >
                        {preview ? (
                            <img src={preview} alt="Preview" className="w-full h-full object-contain" />
                        ) : (
                            <>
                                <ImageIcon className="h-10 w-10 text-muted-foreground mb-3" />
                                <p className="text-sm text-muted-foreground font-medium">Click to select an image</p>
                                <p className="text-xs text-muted-foreground/70">JPG, PNG, WebP supported</p>
                            </>
                        )}
                        <input
                            id="file-input"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleFileSelect}
                        />
                    </div>

                    <div className="flex justify-end gap-2 w-full">
                        <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
                        <Button onClick={handleUpload} disabled={!file || uploading}>
                            {uploading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {uploading ? "Uploading..." : "Upload Photo"}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}

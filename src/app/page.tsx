"use client";

import { Button } from "@/components/ui/button"; // Will create this next
import { Countdown } from "@/components/countdown";
import { Heart, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

// START DATE - April 28, 2025
const START_DATE = new Date("2025-04-28");

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center gap-8 max-w-4xl w-full z-10"
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="rounded-full bg-primary/10 p-5 ring-1 ring-primary/20 backdrop-blur-sm cursor-pointer"
        >
          <Heart className="h-12 w-12 text-primary animate-pulse" fill="currentColor" />
        </motion.div>

        <div className="text-center space-y-4">
          <h1 className="font-serif text-6xl font-bold tracking-tight sm:text-8xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60 pb-2">
            Forever Ours
          </h1>
          <p className="max-w-lg mx-auto text-xl text-muted-foreground font-light leading-relaxed">
            Every second with you is a memory I execute. <br />
            Here is our story, written in time.
          </p>
        </div>

        <div className="w-full max-w-4xl py-6 md:py-8">
          <Countdown targetDate={START_DATE} label="Time Spent Together" />
        </div>


        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Link href="/dashboard" passHref>
            <Button size="lg" className="text-lg px-8 py-6 rounded-full group">
              Enter Our World
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </motion.main>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 text-sm text-muted-foreground"
      >
        Built with ❤️ for us.
      </motion.footer>
    </div>
  );
}


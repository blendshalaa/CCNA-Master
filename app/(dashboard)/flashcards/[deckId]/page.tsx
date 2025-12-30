"use client";

import { useState, use } from "react";
import { decks } from "@/lib/flashcards";
import { notFound, useRouter } from "next/navigation";
import { ChevronLeft, RotateCw, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface StudyPageProps {
    params: Promise<{
        deckId: string;
    }>;
}

export default function StudyPage({ params }: StudyPageProps) {
    const { deckId } = use(params);
    const deck = decks.find((d) => d.id === deckId);
    const router = useRouter();

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [isFinished, setIsFinished] = useState(false);

    if (!deck) notFound();

    const currentCard = deck.cards[currentIndex];

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    const handleRate = (rating: "again" | "hard" | "good" | "easy") => {
        // In a real app, we would update the SM-2 algorithm here
        console.log(`Rated card ${currentCard.id} as ${rating}`);

        if (currentIndex < deck.cards.length - 1) {
            setIsFlipped(false);
            setTimeout(() => setCurrentIndex((prev) => prev + 1), 150);
        } else {
            setIsFinished(true);
        }
    };

    if (isFinished) {
        return (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-10rem)] text-center space-y-6">
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold text-white">Session Complete!</h2>
                <p className="text-zinc-400 max-w-md">
                    You've reviewed all due cards for this deck. Great job keeping up with your streak!
                </p>
                <Link
                    href="/flashcards"
                    className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition"
                >
                    Back to Decks
                </Link>
            </div>
        );
    }

    if (!currentCard) {
        return (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-10rem)] text-center space-y-6">
                <h2 className="text-2xl font-bold text-white">No cards available</h2>
                <Link href="/flashcards" className="text-primary hover:underline">Back to Decks</Link>
            </div>
        )
    }

    return (
        <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <Link
                    href="/flashcards"
                    className="text-zinc-400 hover:text-white transition flex items-center"
                >
                    <ChevronLeft className="w-5 h-5 mr-1" />
                    Back
                </Link>
                <div className="text-zinc-500 font-mono text-sm">
                    {currentIndex + 1} / {deck.cards.length}
                </div>
            </div>

            {/* Card Area */}
            <div className="flex-1 flex flex-col justify-center perspective-1000">
                <div
                    onClick={handleFlip}
                    className={cn(
                        "relative w-full aspect-[3/2] cursor-pointer transition-all duration-500 transform-style-3d",
                        isFlipped ? "rotate-y-180" : ""
                    )}
                >
                    {/* Front */}
                    <div className="absolute inset-0 backface-hidden bg-card border border-border/50 rounded-2xl flex items-center justify-center p-8 shadow-xl">
                        <div className="text-2xl md:text-3xl font-medium text-center text-white">
                            {currentCard.front}
                        </div>
                        <div className="absolute bottom-6 text-xs text-zinc-500 uppercase tracking-widest">
                            Tap to Flip
                        </div>
                    </div>

                    {/* Back */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 bg-card border border-border/50 rounded-2xl flex items-center justify-center p-8 shadow-xl">
                        <div className="text-xl md:text-2xl text-center text-zinc-200">
                            {currentCard.back}
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className={cn("h-24 grid grid-cols-4 gap-4 mt-8 transition-opacity duration-300", isFlipped ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")}>
                <button
                    onClick={() => handleRate("again")}
                    className="flex flex-col items-center justify-center rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition group"
                >
                    <span className="text-red-400 font-bold mb-1 group-hover:scale-110 transition">Again</span>
                    <span className="text-xs text-red-500/50">1m</span>
                </button>
                <button
                    onClick={() => handleRate("hard")}
                    className="flex flex-col items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20 hover:bg-orange-500/20 transition group"
                >
                    <span className="text-orange-400 font-bold mb-1 group-hover:scale-110 transition">Hard</span>
                    <span className="text-xs text-orange-500/50">10m</span>
                </button>
                <button
                    onClick={() => handleRate("good")}
                    className="flex flex-col items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 transition group"
                >
                    <span className="text-blue-400 font-bold mb-1 group-hover:scale-110 transition">Good</span>
                    <span className="text-xs text-blue-500/50">1d</span>
                </button>
                <button
                    onClick={() => handleRate("easy")}
                    className="flex flex-col items-center justify-center rounded-xl bg-green-500/10 border border-green-500/20 hover:bg-green-500/20 transition group"
                >
                    <span className="text-green-400 font-bold mb-1 group-hover:scale-110 transition">Easy</span>
                    <span className="text-xs text-green-500/50">4d</span>
                </button>
            </div>
        </div>
    );
}

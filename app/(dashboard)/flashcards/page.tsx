import Link from "next/link";
import { decks } from "@/lib/flashcards";
import { BrainCircuit, Layers, Clock } from "lucide-react";

export default function FlashcardsPage() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight text-white">Flashcards</h1>
                <p className="text-zinc-400">
                    Master key concepts with spaced repetition. Review your due cards daily.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {decks.map((deck) => (
                    <Link
                        key={deck.id}
                        href={`/flashcards/${deck.id}`}
                        className="group relative flex flex-col p-6 rounded-xl glass-card border border-border/50 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition">
                                <BrainCircuit className="w-6 h-6" />
                            </div>
                            {deck.dueCount > 0 && (
                                <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-medium border border-red-500/20">
                                    {deck.dueCount} Due
                                </span>
                            )}
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition">
                            {deck.title}
                        </h3>
                        <p className="text-sm text-zinc-400 mb-6 flex-1">
                            {deck.description}
                        </p>

                        <div className="flex items-center justify-between text-xs text-zinc-500 pt-4 border-t border-white/5">
                            <div className="flex items-center">
                                <Layers className="w-4 h-4 mr-1" />
                                {deck.cardCount} Cards
                            </div>
                            <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                ~{Math.ceil(deck.dueCount * 1.5)} min
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

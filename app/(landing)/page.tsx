import Link from "next/link";
import { ArrowRight, Network } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            <header className="px-4 lg:px-6 h-14 flex items-center border-b border-border/50 backdrop-blur-md fixed w-full z-50">
                <Link className="flex items-center justify-center" href="#">
                    <Network className="h-6 w-6 text-primary mr-2" />
                    <span className="font-bold text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        CCNA Master
                    </span>
                </Link>
                <nav className="ml-auto flex gap-4 sm:gap-6">
                    <Link className="text-sm font-medium hover:text-primary transition-colors" href="#">
                        Features
                    </Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" href="#">
                        Pricing
                    </Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" href="#">
                        About
                    </Link>
                </nav>
            </header>
            <main className="flex-1 pt-20">
                <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 flex flex-col items-center text-center px-4 md:px-6">
                    <div className="space-y-4 max-w-3xl">
                        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none bg-gradient-to-br from-white via-white to-zinc-500 bg-clip-text text-transparent">
                            Master Networking with <br />
                            <span className="text-primary">Precision & Style</span>
                        </h1>
                        <p className="mx-auto max-w-[700px] text-zinc-400 md:text-xl">
                            The most advanced CCNA preparation platform. Interactive labs, spaced repetition flashcards, and premium content designed for the modern engineer.
                        </p>
                        <div className="space-x-4">
                            <Link
                                href="/dashboard"
                                className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                            >
                                Start Learning
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                            <Link
                                href="#"
                                className="inline-flex h-12 items-center justify-center rounded-lg border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                            >
                                View Curriculum
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Features Grid */}
                <section className="w-full py-12 md:py-24 lg:py-32 bg-white/5 border-y border-white/5">
                    <div className="container px-4 md:px-6 mx-auto">
                        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold text-white">Interactive Labs</h3>
                                <p className="text-zinc-400">
                                    Downloadable Packet Tracer labs with detailed walkthroughs and solution guides.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold text-white">Spaced Repetition</h3>
                                <p className="text-zinc-400">
                                    Built-in Anki-style flashcards to ensure you never forget a protocol or port number.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold text-white">Progress Tracking</h3>
                                <p className="text-zinc-400">
                                    Visual heatmaps and streak counters to keep you motivated and on track.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-border/50">
                <p className="text-xs text-zinc-500">
                    © 2025 CCNA Master. All rights reserved.
                </p>
                <nav className="sm:ml-auto flex gap-4 sm:gap-6">
                    <Link className="text-xs hover:underline underline-offset-4 text-zinc-500" href="#">
                        Terms of Service
                    </Link>
                    <Link className="text-xs hover:underline underline-offset-4 text-zinc-500" href="#">
                        Privacy
                    </Link>
                </nav>
            </footer>
        </div>
    );
}

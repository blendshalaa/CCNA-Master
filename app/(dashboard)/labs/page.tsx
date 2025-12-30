import Link from "next/link";
import { courses } from "@/lib/data";
import { Terminal, Download, Search, Filter } from "lucide-react";

export default function LabsPage() {
    // Extract all labs from all courses
    const allLabs = courses.flatMap((course) =>
        course.modules.flatMap((module) =>
            module.lessons
                .filter((lesson) => lesson.type === "lab")
                .map((lesson) => ({
                    ...lesson,
                    courseTitle: course.title,
                    moduleTitle: module.title,
                    courseId: course.id,
                }))
        )
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight text-white">Lab Repository</h1>
                <p className="text-zinc-400">
                    Practice with our collection of Packet Tracer labs. Download the .pka files and master the CLI.
                </p>
            </div>

            {/* Search and Filter Bar */}
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                        type="text"
                        placeholder="Search labs..."
                        className="w-full bg-card/50 border border-border/50 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                </div>
                <button className="flex items-center px-4 py-2 bg-card/50 border border-border/50 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                </button>
            </div>

            <div className="grid gap-4">
                {allLabs.map((lab) => (
                    <div
                        key={lab.id}
                        className="group flex items-center justify-between p-4 rounded-xl glass-card border border-border/50 hover:border-primary/50 transition"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition">
                                <Terminal className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-white group-hover:text-primary transition">
                                    {lab.title}
                                </h3>
                                <p className="text-sm text-zinc-400">
                                    {lab.courseTitle} • {lab.moduleTitle}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="text-sm text-zinc-500 hidden md:block">
                                {lab.duration}
                            </div>
                            <Link
                                href={`/courses/${lab.courseId}/lessons/${lab.id}`}
                                className="px-4 py-2 rounded-lg bg-white/5 text-sm font-medium text-white hover:bg-white/10 transition"
                            >
                                View Guide
                            </Link>
                            <button className="p-2 rounded-lg text-zinc-400 hover:text-primary hover:bg-primary/10 transition">
                                <Download className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

import Link from "next/link";
import { courses } from "@/lib/data";
import { PlayCircle, Award, Clock, BookOpen } from "lucide-react";

export default function CoursesPage() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight text-white">Courses</h1>
                <p className="text-zinc-400">Select a course to start learning.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                    <Link
                        key={course.id}
                        href={`/courses/${course.id}`}
                        className="group relative flex flex-col overflow-hidden rounded-xl glass-card border border-border/50 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
                    >
                        <div className="aspect-video w-full bg-zinc-800 relative">
                            {/* Placeholder for thumbnail */}
                            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900">
                                <span className="text-4xl font-bold text-zinc-700 group-hover:text-primary/50 transition-colors">CCNA</span>
                            </div>
                        </div>
                        <div className="flex flex-col flex-1 p-6 space-y-4">
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                                    {course.title}
                                </h3>
                                <p className="text-sm text-zinc-400 line-clamp-2">
                                    {course.description}
                                </p>
                            </div>

                            <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-500">
                                <div className="flex items-center">
                                    <BookOpen className="w-4 h-4 mr-1" />
                                    {course.modules.reduce((acc, mod) => acc + mod.lessons.length, 0)} Lessons
                                </div>
                                <div className="flex items-center">
                                    <Clock className="w-4 h-4 mr-1" />
                                    45 Hours
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between text-xs text-zinc-400">
                                    <span>Progress</span>
                                    <span>{course.progress}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary rounded-full"
                                        style={{ width: `${course.progress}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

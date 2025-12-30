import Link from "next/link";
import { courses } from "@/lib/data";
import { notFound } from "next/navigation";
import { CheckCircle, Play, Lock, FileText, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

interface CoursePageProps {
    params: Promise<{
        courseId: string;
    }>;
}

export default async function CoursePage({ params }: CoursePageProps) {
    const { courseId } = await params;
    const course = courses.find((c) => c.id === courseId);

    if (!course) {
        notFound();
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="space-y-4">
                <h1 className="text-3xl font-bold text-white">{course.title}</h1>
                <p className="text-zinc-400 max-w-2xl">{course.description}</p>

                <div className="flex items-center gap-4 pt-4">
                    <Link
                        href={`/courses/${course.id}/lessons/${course.modules[0].lessons[0].id}`}
                        className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition"
                    >
                        <Play className="w-4 h-4 mr-2 fill-current" />
                        Start Course
                    </Link>
                </div>
            </div>

            <div className="space-y-6">
                {course.modules.map((module, index) => (
                    <div key={module.id} className="rounded-xl glass-card border border-border/50 overflow-hidden">
                        <div className="p-6 border-b border-white/5 bg-white/5">
                            <h3 className="text-lg font-semibold text-white">
                                Module {index + 1}: {module.title}
                            </h3>
                            <p className="text-sm text-zinc-400 mt-1">{module.description}</p>
                        </div>
                        <div className="divide-y divide-white/5">
                            {module.lessons.map((lesson) => (
                                <Link
                                    key={lesson.id}
                                    href={`/courses/${course.id}/lessons/${lesson.id}`}
                                    className="flex items-center p-4 hover:bg-white/5 transition group"
                                >
                                    <div className="mr-4">
                                        {lesson.completed ? (
                                            <CheckCircle className="w-5 h-5 text-primary" />
                                        ) : (
                                            <div className="w-5 h-5 rounded-full border-2 border-zinc-700 group-hover:border-zinc-500 transition" />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-sm font-medium text-zinc-200 group-hover:text-white transition">
                                            {lesson.title}
                                        </div>
                                        <div className="text-xs text-zinc-500 mt-0.5 flex items-center">
                                            {lesson.type === 'text' && <FileText className="w-3 h-3 mr-1" />}
                                            {lesson.type === 'lab' && <Terminal className="w-3 h-3 mr-1" />}
                                            {lesson.type === 'quiz' && <FileText className="w-3 h-3 mr-1" />}
                                            {lesson.duration}
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <Play className="w-4 h-4 text-zinc-600 group-hover:text-primary transition opacity-0 group-hover:opacity-100" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

import Link from "next/link";
import { courses } from "@/lib/data";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight, CheckCircle, Play, Terminal, FileText, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { lessonContent } from "@/lib/content";
import { QuizPlayer } from "@/components/QuizPlayer";
import { quizzes } from "@/lib/quizzes";

interface LessonPageProps {
    params: Promise<{
        courseId: string;
        lessonId: string;
    }>;
}

export default async function LessonPage({ params }: LessonPageProps) {
    const { courseId, lessonId } = await params;
    const course = courses.find((c) => c.id === courseId);

    if (!course) notFound();

    // Find current lesson and module
    let currentLesson;
    let currentModule;

    for (const module of course.modules) {
        const lesson = module.lessons.find((l) => l.id === lessonId);
        if (lesson) {
            currentLesson = lesson;
            currentModule = module;
            break;
        }
    }

    if (!currentLesson || !currentModule) notFound();

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)] -m-8">
            {/* Top Bar */}
            <div className="h-14 border-b border-border/50 bg-card/50 backdrop-blur flex items-center px-6 justify-between shrink-0">
                <div className="flex items-center gap-4">
                    <Link href={`/courses/${courseId}`} className="text-zinc-400 hover:text-white transition">
                        <ChevronLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="text-sm font-medium text-white truncate max-w-md">
                        {currentModule.title} / <span className="text-primary">{currentLesson.title}</span>
                    </h1>
                </div>
                <div className="flex items-center gap-2">
                    <button className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full font-medium hover:bg-primary/20 transition">
                        Mark Complete
                    </button>
                </div>
            </div>

            <div className="flex flex-1 overflow-hidden">
                {/* Main Content Area */}
                <div className="flex-1 overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-zinc-800">
                    <div className="max-w-4xl mx-auto space-y-8">
                        {/* Lesson Content */}
                        {currentLesson.type === 'quiz' ? (
                            <div className="mt-8">
                                {quizzes[lessonId] ? (
                                    <QuizPlayer quiz={quizzes[lessonId]} />
                                ) : (
                                    <div className="text-center text-zinc-500 py-12">
                                        Quiz data not found for this lesson.
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="prose prose-invert max-w-none prose-img:rounded-xl prose-img:border prose-img:border-white/10 prose-headings:text-white prose-p:text-zinc-300 prose-strong:text-white prose-code:text-primary prose-pre:bg-black/50 prose-pre:border prose-pre:border-white/10">
                                {lessonContent[lessonId] ? (
                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                        {lessonContent[lessonId]}
                                    </ReactMarkdown>
                                ) : (
                                    <div>
                                        <h2>{currentLesson.title}</h2>
                                        <p>Content coming soon...</p>
                                    </div>
                                )}

                                {currentLesson.type === 'lab' && (
                                    <div className="not-prose mt-8 p-6 rounded-xl border border-primary/20 bg-primary/5">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-lg font-bold text-white flex items-center">
                                                <Terminal className="w-5 h-5 mr-2 text-primary" />
                                                Lab Exercise
                                            </h3>
                                            <button className="flex items-center text-sm bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition">
                                                <Download className="w-4 h-4 mr-2" />
                                                Download .pka
                                            </button>
                                        </div>
                                        <p className="text-zinc-400 text-sm mb-4">
                                            Download the Packet Tracer activity file and follow the instructions below.
                                        </p>
                                        <div className="bg-black/50 rounded-lg p-4 font-mono text-sm text-zinc-300">
                                            <div className="text-zinc-500 mb-2"># Lab Instructions</div>
                                            1. Configure hostname on R1<br />
                                            2. Set enable secret<br />
                                            3. Configure console password<br />
                                            4. Verify connectivity
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Sidebar - Playlist */}
                <div className="w-80 border-l border-border/50 bg-card/30 hidden xl:flex flex-col">
                    <div className="p-4 border-b border-border/50 font-medium text-white">
                        Course Content
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-6">
                        {course.modules.map((module, idx) => (
                            <div key={module.id}>
                                <div className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
                                    Module {idx + 1}
                                </div>
                                <div className="space-y-1">
                                    {module.lessons.map((lesson) => (
                                        <Link
                                            key={lesson.id}
                                            href={`/courses/${courseId}/lessons/${lesson.id}`}
                                            className={cn(
                                                "flex items-start p-2 rounded-lg text-sm transition",
                                                lesson.id === lessonId
                                                    ? "bg-primary/10 text-primary"
                                                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                                            )}
                                        >
                                            <div className="mt-0.5 mr-2">
                                                {lesson.completed ? (
                                                    <CheckCircle className="w-4 h-4" />
                                                ) : (
                                                    <div className="w-4 h-4 rounded-full border border-current" />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <div className="font-medium">{lesson.title}</div>
                                                <div className="text-xs opacity-70 mt-0.5">{lesson.duration}</div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

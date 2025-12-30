"use client";

import { useState } from "react";
import { Quiz } from "@/lib/quizzes";
import { CheckCircle, XCircle, AlertCircle, RefreshCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuizPlayerProps {
    quiz: Quiz;
}

export function QuizPlayer({ quiz }: QuizPlayerProps) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [score, setScore] = useState(0);
    const [showResults, setShowResults] = useState(false);

    const currentQuestion = quiz.questions[currentQuestionIndex];

    const handleOptionSelect = (index: number) => {
        if (isSubmitted) return;
        setSelectedOption(index);
    };

    const handleSubmit = () => {
        if (selectedOption === null) return;

        setIsSubmitted(true);
        if (selectedOption === currentQuestion.correctAnswer) {
            setScore((prev) => prev + 1);
        }
    };

    const handleNext = () => {
        if (currentQuestionIndex < quiz.questions.length - 1) {
            setCurrentQuestionIndex((prev) => prev + 1);
            setSelectedOption(null);
            setIsSubmitted(false);
        } else {
            setShowResults(true);
        }
    };

    const handleRetry = () => {
        setCurrentQuestionIndex(0);
        setSelectedOption(null);
        setIsSubmitted(false);
        setScore(0);
        setShowResults(false);
    };

    if (showResults) {
        const percentage = Math.round((score / quiz.questions.length) * 100);
        return (
            <div className="flex flex-col items-center justify-center p-8 bg-card/50 border border-border/50 rounded-xl text-center space-y-6">
                <div className="w-20 h-20 rounded-full flex items-center justify-center bg-primary/10 text-primary">
                    <CheckCircle className="w-10 h-10" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">Quiz Complete!</h2>
                    <p className="text-zinc-400 mt-2">
                        You scored {score} out of {quiz.questions.length} ({percentage}%)
                    </p>
                </div>
                <button
                    onClick={handleRetry}
                    className="flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition"
                >
                    <RefreshCcw className="w-4 h-4 mr-2" />
                    Retry Quiz
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            {/* Progress Bar */}
            <div className="space-y-2">
                <div className="flex justify-between text-xs text-zinc-500">
                    <span>Question {currentQuestionIndex + 1} of {quiz.questions.length}</span>
                    <span>{Math.round(((currentQuestionIndex) / quiz.questions.length) * 100)}% Completed</span>
                </div>
                <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${((currentQuestionIndex) / quiz.questions.length) * 100}%` }}
                    />
                </div>
            </div>

            {/* Question */}
            <div className="space-y-6">
                <h2 className="text-xl font-bold text-white">{currentQuestion.text}</h2>

                <div className="space-y-3">
                    {currentQuestion.options.map((option, index) => {
                        const isSelected = selectedOption === index;
                        const isCorrect = index === currentQuestion.correctAnswer;
                        const showCorrect = isSubmitted && isCorrect;
                        const showIncorrect = isSubmitted && isSelected && !isCorrect;

                        return (
                            <button
                                key={index}
                                onClick={() => handleOptionSelect(index)}
                                disabled={isSubmitted}
                                className={cn(
                                    "w-full text-left p-4 rounded-xl border transition-all relative",
                                    isSelected && !isSubmitted ? "border-primary bg-primary/10 text-white" : "border-border/50 bg-card/30 text-zinc-300 hover:bg-white/5",
                                    showCorrect ? "border-green-500 bg-green-500/10 text-green-400" : "",
                                    showIncorrect ? "border-red-500 bg-red-500/10 text-red-400" : ""
                                )}
                            >
                                <div className="flex items-center justify-between">
                                    <span>{option}</span>
                                    {showCorrect && <CheckCircle className="w-5 h-5 text-green-500" />}
                                    {showIncorrect && <XCircle className="w-5 h-5 text-red-500" />}
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Explanation & Controls */}
            {isSubmitted && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 text-sm">
                        <div className="flex items-center text-blue-400 font-bold mb-1">
                            <AlertCircle className="w-4 h-4 mr-2" />
                            Explanation
                        </div>
                        <p className="text-zinc-300">{currentQuestion.explanation}</p>
                    </div>

                    <div className="flex justify-end">
                        <button
                            onClick={handleNext}
                            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition"
                        >
                            {currentQuestionIndex < quiz.questions.length - 1 ? "Next Question" : "View Results"}
                        </button>
                    </div>
                </div>
            )}

            {!isSubmitted && (
                <div className="flex justify-end">
                    <button
                        onClick={handleSubmit}
                        disabled={selectedOption === null}
                        className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Submit Answer
                    </button>
                </div>
            )}
        </div>
    );
}

export type Question = {
    id: string;
    text: string;
    options: string[];
    correctAnswer: number; // Index of the correct option
    explanation: string;
};

export type Quiz = {
    lessonId: string;
    questions: Question[];
};

export const quizzes: Record<string, Quiz> = {
    "l-4": {
        lessonId: "l-4",
        questions: [
            {
                id: "q-1",
                text: "Which layer of the OSI model is responsible for logical addressing?",
                options: [
                    "Layer 2 (Data Link)",
                    "Layer 3 (Network)",
                    "Layer 4 (Transport)",
                    "Layer 1 (Physical)",
                ],
                correctAnswer: 1,
                explanation: "Layer 3 (Network Layer) handles logical addressing (IP addresses) and routing.",
            },
            {
                id: "q-2",
                text: "What is the PDU of the Transport Layer?",
                options: ["Packet", "Frame", "Segment", "Bit"],
                correctAnswer: 2,
                explanation: "The PDU for the Transport Layer is the Segment (TCP) or Datagram (UDP).",
            },
            {
                id: "q-3",
                text: "Which device is used to connect different networks together?",
                options: ["Switch", "Hub", "Router", "Repeater"],
                correctAnswer: 2,
                explanation: "Routers are Layer 3 devices designed to connect different networks (LANs/WANs) together.",
            },
        ],
    },
};

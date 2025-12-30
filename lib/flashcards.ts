export type Flashcard = {
    id: string;
    front: string;
    back: string;
};

export type Deck = {
    id: string;
    title: string;
    description: string;
    cardCount: number;
    dueCount: number;
    cards: Flashcard[];
};

export const decks: Deck[] = [
    {
        id: "net-fund",
        title: "Network Fundamentals",
        description: "OSI Model, TCP/IP, Cabling, and Basic Hardware.",
        cardCount: 25,
        dueCount: 12,
        cards: [
            {
                id: "c-1",
                front: "What is the PDU of Layer 2?",
                back: "Frame",
            },
            {
                id: "c-2",
                front: "Which layer is responsible for logical addressing?",
                back: "Layer 3 (Network Layer)",
            },
            {
                id: "c-3",
                front: "What is the maximum length of a UTP cable segment?",
                back: "100 meters (328 feet)",
            },
            {
                id: "c-4",
                front: "What protocol is used to map IP addresses to MAC addresses?",
                back: "ARP (Address Resolution Protocol)",
            },
        ],
    },
    {
        id: "ip-conn",
        title: "IP Connectivity",
        description: "Routing Protocols, OSPF, Static Routes.",
        cardCount: 40,
        dueCount: 28,
        cards: [
            {
                id: "c-5",
                front: "What is the administrative distance of a static route?",
                back: "1",
            },
            {
                id: "c-6",
                front: "What is the administrative distance of OSPF?",
                back: "110",
            },
        ],
    },
    {
        id: "sec-fund",
        title: "Security Fundamentals",
        description: "VPNs, ACLs, Port Security.",
        cardCount: 30,
        dueCount: 5,
        cards: [],
    },
];

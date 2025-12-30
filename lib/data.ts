export type Lesson = {
    id: string;
    title: string;
    duration: string;
    type: "text" | "lab" | "quiz";
    completed: boolean;
};

export type Module = {
    id: string;
    title: string;
    description: string;
    lessons: Lesson[];
};

export type Course = {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    progress: number;
    modules: Module[];
};

export const courses: Course[] = [
    {
        id: "ccna-200-301",
        title: "CCNA 200-301 Complete Course",
        description: "The ultimate guide to passing the Cisco Certified Network Associate exam. Covers all exam topics with hands-on labs.",
        thumbnail: "/thumbnails/ccna.jpg",
        progress: 12,
        modules: [
            {
                id: "mod-1",
                title: "Network Fundamentals",
                description: "Routers, Switches, Cabling, TCP/UDP, IPv4/IPv6",
                lessons: [
                    { id: "l-1", title: "Introduction to Networking", duration: "10 min", type: "text", completed: true },
                    { id: "l-2", title: "OSI Model vs TCP/IP", duration: "15 min", type: "text", completed: true },
                    { id: "l-3", title: "Lab: Basic Switch Configuration", duration: "20 min", type: "lab", completed: false },
                    { id: "l-4", title: "Quiz: Network Fundamentals", duration: "10 min", type: "quiz", completed: false },
                ],
            },
            {
                id: "mod-2",
                title: "Network Access",
                description: "VLANs, Trunking, Spanning Tree, Wireless",
                lessons: [
                    { id: "l-5", title: "Introduction to VLANs", duration: "12 min", type: "text", completed: false },
                    { id: "l-6", title: "Configuring Trunk Ports", duration: "18 min", type: "text", completed: false },
                    { id: "l-7", title: "Lab: VLANs and Trunks", duration: "25 min", type: "lab", completed: false },
                ],
            },
            {
                id: "mod-3",
                title: "IP Connectivity",
                description: "Routing, OSPF, Static Routes",
                lessons: [
                    { id: "l-8", title: "Static Routing", duration: "14 min", type: "text", completed: false },
                    { id: "l-9", title: "OSPF Concepts", duration: "22 min", type: "text", completed: false },
                    { id: "l-10", title: "Lab: OSPF Configuration", duration: "30 min", type: "lab", completed: false },
                ],
            },
        ],
    },
];

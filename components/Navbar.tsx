"use client";

import { Bell, Search, User } from "lucide-react";

export function Navbar() {
    return (
        <div className="flex items-center p-4 border-b border-border/50 bg-card/50 backdrop-blur-xl">
            <div className="flex w-full justify-end gap-x-4">
                <button className="p-2 hover:bg-white/10 rounded-full transition text-zinc-400 hover:text-white">
                    <Search className="w-5 h-5" />
                </button>
                <button className="p-2 hover:bg-white/10 rounded-full transition text-zinc-400 hover:text-white">
                    <Bell className="w-5 h-5" />
                </button>
                <button className="p-2 hover:bg-white/10 rounded-full transition text-zinc-400 hover:text-white">
                    <User className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                    Dashboard
                </h2>
            </div>
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {/* Placeholder for Stats Cards */}
                <div className="p-6 rounded-xl glass-card border border-border/50">
                    <div className="text-sm font-medium text-zinc-400">Total Progress</div>
                    <div className="text-2xl font-bold text-white mt-2">12%</div>
                </div>
                <div className="p-6 rounded-xl glass-card border border-border/50">
                    <div className="text-sm font-medium text-zinc-400">Study Streak</div>
                    <div className="text-2xl font-bold text-white mt-2">3 Days</div>
                </div>
                <div className="p-6 rounded-xl glass-card border border-border/50">
                    <div className="text-sm font-medium text-zinc-400">Labs Completed</div>
                    <div className="text-2xl font-bold text-white mt-2">5/40</div>
                </div>
                <div className="p-6 rounded-xl glass-card border border-border/50">
                    <div className="text-sm font-medium text-zinc-400">Cards Reviewed</div>
                    <div className="text-2xl font-bold text-white mt-2">128</div>
                </div>
            </div>

            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4 p-6 rounded-xl glass-card border border-border/50 min-h-[300px]">
                    <h3 className="text-lg font-medium text-white mb-4">Activity</h3>
                    {/* Chart placeholder */}
                    <div className="h-full flex items-center justify-center text-zinc-500">
                        Activity Heatmap Coming Soon
                    </div>
                </div>
                <div className="col-span-3 p-6 rounded-xl glass-card border border-border/50 min-h-[300px]">
                    <h3 className="text-lg font-medium text-white mb-4">Continue Learning</h3>
                    {/* Continue Learning placeholder */}
                    <div className="h-full flex items-center justify-center text-zinc-500">
                        Next Lesson: OSPF Configuration
                    </div>
                </div>
            </div>
        </div>
    );
}

import { Search, Bell, User } from 'lucide-react'

export default function Topbar() {
    return (
        <header className="h-14 bg-surface border-b border-border flex items-center justify-between px-5">
            <div className="flex items-center gap-2 bg-bgapp px-3 py-1.5 rounded w-64">
                <Search size={16} className="text-textmain/50" />
                <input placeholder="Search..." className="bg-transparent text-sm outline-none w-full" />
            </div>

            <div className="flex items-center gap-4">
                <Bell size={18} className="text-textmain/70 cursor-pointer" />
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs">
                        A
                    </div>
                    <span className="text-sm">Admin</span>
                </div>
            </div>
        </header>
    )
}
'use client';

import { useState } from 'react';
import { AdminHeader } from "../../components/layout/header";
import { AdminSidebar } from "../../components/layout/sidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const sidebarWidth = isSidebarOpen ? '256px' : '80px';

    return (
        <div className="flex min-h-screen" style={{fontFamily: '"Hiragino Sans", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif'}}>
            <AdminHeader isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
            <AdminSidebar isSidebarOpen={isSidebarOpen} />
            <main
                className="flex-1 transition-all duration-300 ease-in-out bg-gray-50"
                style={{ marginLeft: sidebarWidth, paddingTop: '64px'}}
            >
                {children}
            </main>
        </div>
    )
}
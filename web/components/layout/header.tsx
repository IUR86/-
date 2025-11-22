'use client';

import { Dispatch, SetStateAction } from 'react';
import { MenuIcon } from '../ui/icon';

interface HeaderProps {
    isSidebarOpen: boolean;
    setIsSidebarOpen: Dispatch<SetStateAction<boolean>>;
}

export const AdminHeader = ({ isSidebarOpen, setIsSidebarOpen }: HeaderProps) => {
    return (
        <header className="fixed top-0 left-0 right-0 z-20 h-16 bg-white shadow-md flex items-center justify-between px-4 transition-all duration-300 ease-in-out">
            <div className="flex items-center">
                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    aria-label="Toggle sidebar"
                    className="p-2 mr-4 text-gray-500 hover:text-blue-600 transition duration-150 rounded-full hover:bg-gray-100"
                >
                    <MenuIcon size={24} />
                </button>
                <h1 className="text-xl font-bold text-gray-800 hidden sm:block">
                    勤怠管理システム
                </h1>
            </div>
            <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-semibold cursor-pointer hover:shadow-lg transition">
                    管
                </div>
            </div>
        </header>
    );
};

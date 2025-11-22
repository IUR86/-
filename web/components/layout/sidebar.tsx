'use client';

import { SettingsIcon, UserIcon } from '../ui/icon';
import { usePathname } from 'next/navigation';

interface NavItemType {
    name: string;
    icon: any;
    href: string;
}

export const AdminSidebar = ({ isSidebarOpen }: { isSidebarOpen: boolean }) => {
    const pathname = usePathname();
    const widthClass = isSidebarOpen ? 'w-64' : 'w-20';

    const navItems: NavItemType[] = [
        { name: 'ユーザー一覧', icon: UserIcon, href: '/admin/user' },
        { name: '設定', icon: SettingsIcon, href: '/admin/setting' },
    ];

    const NavItem = ({ item }: { item: NavItemType }) => {
        const isCurrent = pathname === item.href;

        return (
            <a
                href={item.href}
                className={`flex items-center py-3 px-4 rounded-xl transition duration-150 ${isCurrent
                        ? 'bg-blue-600 text-white font-semibold shadow-md'
                        : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                    } ${isSidebarOpen ? 'justify-start' : 'justify-center'}`}
            >
                <item.icon size={20} className={isSidebarOpen ? 'mr-3' : ''} />
                {isSidebarOpen && <span>{item.name}</span>}
            </a>
        );
    };

    return (
        <nav
            className={`fixed top-0 left-0 h-full pt-16 z-10 bg-white shadow-xl transition-all duration-300 ease-in-out ${widthClass}`}
            aria-label="Sidebar"
        >
            <div className={`p-4 ${isSidebarOpen ? 'space-y-2' : 'space-y-4'}`}>
                {navItems.map((item) => (
                    <NavItem key={item.name} item={item} />
                ))}
            </div>
        </nav>
    );
};

"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { ChartNoAxesCombined, List, LogOut } from 'lucide-react';

const Sidebar = () => {
    const pathname = usePathname();

    const handleLogout = () => {
        signOut({ callbackUrl: '/' });
    };

    const isActive = (path) => pathname === path;

    return (
        <aside className='w-1/6 rounded-xl bg-gray-200 h-screen shadow-lg p-8 flex flex-col justify-between border border-gray-300'>
            <nav>
                <p className='text-lg font-bold px-1'>Task Manager</p>
                <ul className='mt-5'>
                    <li>
                        <Link
                            href="/dashboard"
                            className={`block text-black rounded-md px-2 py-2 my-1 ${isActive('/dashboard') ? 'bg-gray-300/50' : 'hover:bg-gray-300/50'}`}
                        >
                            <ChartNoAxesCombined className='inline mr-2 mb-1 size-4' />
                            Dashboard
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/dashboard/task"
                            className={`block text-black rounded-md px-2 py-2 my-1 ${isActive('/dashboard/task') ? 'bg-gray-300/50' : 'hover:bg-gray-300/50'}`}
                        >
                            <List className='inline mr-2 mb-1 size-4' />
                            Task
                        </Link>
                    </li>
                </ul>
                <hr className=' border-gray-400 lg:border-1 rounded my-3 w-auto' />
            </nav>
            <div>
                <button type='submit' className='cursor-pointer border-2 border-red-400 rounded-xl w-full px-2 py-2 text-red-500 hover:bg-gray-300/50' onClick={handleLogout}>
                    <span>
                        <LogOut className='inline mr-2 mb-1 size-4' />
                        Logout
                    </span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;

    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    // Inisial nama untuk avatar bulat di navbar (mis. "hengky" -> "H")
    const initial = user?.name ? user.name.trim().charAt(0).toUpperCase() : '?';

    return (
        <div className="min-h-screen bg-[#f4efe1]">
            {/* ================= NAVBAR — EMERALD + EMAS ================= */}
            <nav
                className="relative shadow-md"
                style={{ background: 'linear-gradient(120deg,#052e21 0%,#0b4d3c 55%,#0e5c47 100%)' }}
            >
                {/* Lapisan dekoratif TERPISAH dengan overflow-hidden sendiri —
                    supaya efeknya tetap rapi tanpa memotong dropdown di bawahnya. */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    {/* Garis emas tipis di tepi bawah navbar */}
                    <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400/80 to-transparent" />
                    {/* Pendar cahaya emas samar di pojok kanan */}
                    <div className="absolute -top-10 right-10 h-40 w-40 rounded-full bg-amber-400/10 blur-3xl" />
                </div>

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between">
                        <div className="flex">
                            {/* LOGO DAN MENU DASHBOARD TELAH DIHAPUS DARI SINI UNTUK TAMPILAN BERSIH */}
                        </div>

                        <div className="hidden sm:ms-6 sm:flex sm:items-center">
                            <div className="relative ms-3">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <span className="inline-flex rounded-full">
                                            <button
                                                type="button"
                                                className="inline-flex items-center gap-2.5 rounded-full border border-amber-300/30 bg-white/5 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-emerald-50 backdrop-blur-sm transition duration-150 ease-in-out hover:border-amber-300/60 hover:bg-white/10 focus:outline-none"
                                            >
                                                <span
                                                    className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold text-[#0b4d3c] shadow-sm"
                                                    style={{ background: 'linear-gradient(150deg,#f6e3a1,#d9ad3f)' }}
                                                >
                                                    {initial}
                                                </span>
                                                {user.name}

                                                <svg
                                                    className="-me-0.5 ms-1 h-4 w-4 text-amber-300"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                        </span>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content contentClasses="py-1.5 bg-white rounded-xl shadow-xl ring-1 ring-amber-200/60 border border-amber-100">
                                        <Dropdown.Link
                                            href={route('profile.edit')}
                                            className="flex items-center gap-2.5 !text-stone-700 hover:!bg-emerald-50 hover:!text-emerald-800 font-medium transition-colors"
                                        >
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                                                 strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-emerald-600">
                                                <path d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20a7.5 7.5 0 0 1 15 0" />
                                            </svg>
                                            Profile
                                        </Dropdown.Link>
                                        <Dropdown.Link
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                            className="flex items-center gap-2.5 !text-stone-700 hover:!bg-red-50 hover:!text-red-700 font-medium transition-colors"
                                        >
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                                                 strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-red-500">
                                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
                                            </svg>
                                            Log Out
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

                        <div className="-me-2 flex items-center sm:hidden">
                            <button
                                onClick={() =>
                                    setShowingNavigationDropdown(
                                        (previousState) => !previousState,
                                    )
                                }
                                className="inline-flex items-center justify-center rounded-md p-2 text-emerald-100 transition duration-150 ease-in-out hover:bg-white/10 hover:text-amber-300 focus:bg-white/10 focus:text-amber-300 focus:outline-none"
                            >
                                <svg
                                    className="h-6 w-6"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        className={
                                            !showingNavigationDropdown
                                                ? 'inline-flex'
                                                : 'hidden'
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                    <path
                                        className={
                                            showingNavigationDropdown
                                                ? 'inline-flex'
                                                : 'hidden'
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div
                    className={
                        (showingNavigationDropdown ? 'block' : 'hidden') +
                        ' sm:hidden border-t border-white/10 bg-[#083227]'
                    }
                >
                    {/* MENU RESPONSIF DASHBOARD JUGA DIHAPUS SUPAYA SERAGAM */}

                    <div className="border-t border-white/10 pb-1 pt-4">
                        <div className="flex items-center gap-3 px-4">
                            <span
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-[#0b4d3c]"
                                style={{ background: 'linear-gradient(150deg,#f6e3a1,#d9ad3f)' }}
                            >
                                {initial}
                            </span>
                            <div>
                                <div className="text-base font-semibold text-white">
                                    {user.name}
                                </div>
                                <div className="text-sm font-medium text-emerald-200/70">
                                    {user.email}
                                </div>
                            </div>
                        </div>

                        <div className="mt-3 space-y-1 px-2">
                            <ResponsiveNavLink
                                href={route('profile.edit')}
                                className="!text-emerald-100 hover:!bg-white/5 hover:!border-amber-400"
                            >
                                Profile
                            </ResponsiveNavLink>
                            <ResponsiveNavLink
                                method="post"
                                href={route('logout')}
                                as="button"
                                className="!text-emerald-100 hover:!bg-white/5 hover:!border-amber-400"
                            >
                                Log Out
                            </ResponsiveNavLink>
                        </div>
                    </div>
                </div>
            </nav>

            {header && (
                <header className="relative overflow-hidden border-b border-amber-200/50 bg-white shadow-sm">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main>{children}</main>
        </div>
    );
}
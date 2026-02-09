"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: "Sobre nós", href: "/sobre-nos/" },
        { name: "Serviços", href: "/servicos/" },
        { name: "Contato", href: "/contato/" },
    ];

    return (
        <header className="sticky top-0 z-50 w-full bg-slate-100/90 backdrop-blur border-b border-slate-200">
            <div className="container mx-auto px-4 md:px-6">
                <div className="relative flex h-20 items-center justify-between">

                    {/* Brand/Logo - Left aligned (if we wanted one, currently part of nav loop, let's keep it as is but center the block) */}

                    {/* Desktop Nav - Centered Absolute or Flex Grow */}
                    <nav className="hidden md:flex items-center gap-8 mx-auto absolute left-1/2 -translate-x-1/2">
                        {/* Brand as first link item */}
                        <Link
                            href="/"
                            className={cn(
                                "text-sm transition-colors hover:text-primary/80",
                                pathname === "/" ? "font-bold text-primary" : "font-medium text-slate-600"
                            )}
                        >
                            Simone Militz
                        </Link>

                        {navLinks.map((link) => {
                            // Normalize paths by removing trailing slashes for consistent comparison
                            const normalizePath = (path: string) => path.replace(/\/$/, "");
                            const currentPath = normalizePath(pathname || "");
                            const linkPath = normalizePath(link.href);

                            const isActive = currentPath === linkPath || (linkPath !== "" && currentPath.startsWith(linkPath));

                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={cn(
                                        "text-sm transition-all duration-200 relative py-1",
                                        isActive
                                            ? "font-bold text-primary"
                                            : "font-medium text-slate-500 hover:text-primary"
                                    )}
                                >
                                    {link.name}
                                    {isActive && (
                                        <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-primary animate-in fade-in zoom-in duration-300" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Mobile Logo (Visible only on mobile) */}
                    <div className="md:hidden">
                        <Link href="/" className="font-heading text-lg font-bold text-primary">
                            Simone Militz
                        </Link>
                    </div>

                    {/* CTA Button - Right Side (Pushed to end) */}
                    <div className="hidden md:flex items-center ml-auto">
                        <Link
                            href="/sobre-nos/"
                            className={cn(
                                "inline-flex items-center justify-center rounded-md text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                                "bg-primary text-white shadow hover:bg-primary/90",
                                "h-10 px-6 py-2"
                            )}
                        >
                            Conheça a Podóloga
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-slate-600"
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden border-t bg-slate-50">
                    <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
                        <Link
                            href="/"
                            onClick={() => setIsOpen(false)}
                            className="text-base font-medium text-slate-900 border-l-4 border-primary pl-3"
                        >
                            Simone Militz Podologia
                        </Link>
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-base font-medium text-slate-600 hover:text-primary pl-4"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4">
                            <Link
                                href="/sobre-nos/"
                                onClick={() => setIsOpen(false)}
                                className="flex w-full items-center justify-center rounded-md bg-primary py-3 text-sm font-bold text-white shadow hover:bg-primary/90"
                            >
                                Conheça a Podóloga
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}

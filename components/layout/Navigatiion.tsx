
"use client"
import { ModeToggle } from "@/components/layout/ToogleDarkLight"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"


export const Navigation = () => {
    const pathname = usePathname()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const links = [
        { href: "/", label: "Placements & Dons" },
        { href: "/depenses", label: "Dépenses & Placement initial" },
        { href: "/charges", label: "Calcul des charges approximatives" },
    ]
    return (
        <nav className="boder-b bg-card">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    <div>Simulateur EM</div>
                    <div className="flex items-center gap-4">
                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center gap-4">
                            {links.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative transition-colors hover:text-primary ${pathname === link.href ? "text-primary" : ""} after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        <ModeToggle />

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                {isMobileMenuOpen && (
                    <div className="md:hidden absolute top-16 left-0 w-full bg-card border-b p-4 flex flex-col gap-4 z-50 animate-in slide-in-from-top-5">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`text-lg py-2 transition-colors hover:text-primary ${pathname === link.href ? "text-primary font-bold" : ""}`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    )
}
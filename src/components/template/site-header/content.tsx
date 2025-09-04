"use client";
import { cn } from "@/lib/utils";
import { Poppins } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MainNav from "./main-nav";
import { Button } from "@/components/ui/button";
import { mainNav } from "./constants";
import MobileNav from "./mobile-nav";
import { useState } from "react";
import { MenuIcon } from "lucide-react";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["700"],
});

export default function SiteHeader() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    return (
        <nav className="h-20 flex border-b justify-between font-medium bg-white">
            <Link href="/" className="pl-6 flex items-center">
                <span className={cn(poppins.className, "text-5xl font-semibold")}>
                    Souq
                </span>
            </Link>
            <div className="items-center gap-4 hidden lg:flex ">
                {mainNav.map((item) => (
                    <MainNav
                        key={item.href}
                        href={item.href}
                        isActive={pathname === item.href}
                    >
                        {item.children}
                    </MainNav>
                ))}
            </div>
            <div className="hidden lg:flex">
                <Button
                    asChild
                    variant="secondary"
                    className="border-l border-t-o border-b-o border-r-o px-12 h-full rounded-none bg-white hover:bg-pink-400 transition-colors text-lg">

                    <Link href="/login">
                        Login
                    </Link>
                </Button>
                <Button
                    asChild
                    variant="outline"
                    className="border-l border-t-o border-b-o border-r-o px-12 h-full rounded-none bg-black text-white hover:bg-pink-400 hover:text-black transition-colors text-lg">
                    <Link href="/join">
                        Start Selling
                    </Link>
                </Button>
            </div>
            <div className="flex lg:hidden items-center justify-center">
                <Button
                    variant="ghost"
                    className="size-12 border-transparent bg-white"
                    size="icon"
                    onClick={() => setOpen(!open)}>
                    <MenuIcon />
                </Button>
            </div>
            <MobileNav items={mainNav} open={open} onOpenChange={setOpen} />
        </nav>
    )
}
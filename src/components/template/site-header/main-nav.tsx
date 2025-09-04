import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface NavProps {
   href: string;
   children: React.ReactNode;
   isActive?: boolean;
}

export default function MainNav({ href, children, isActive }: NavProps) {
    return (
        <Button variant="outline" className={cn("bg-transparent hover:bg-transparent rounded-full hover-border-primary border-transparent px-3.5 text-lg",
            isActive && "bg-black text-white hover:bg-black hover:text-white"
        )}>
            <Link href={href}>
            {children}
            </Link>
        </Button>
    )
}
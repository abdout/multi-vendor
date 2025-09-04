import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";

export default function Home() {
  return (
   <div className="flex flex-col gap-4 items-center justify-center h-screen">
    <Button variant="elevated">
      Click me
    </Button>
    <Input placeholder="Enter your name" />
    <Textarea placeholder="Enter your message" />

   </div>
  );
}

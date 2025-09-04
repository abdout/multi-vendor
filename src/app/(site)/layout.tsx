
import SiteHeader from "@/components/template/site-header/content";


export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen">
        <SiteHeader />
        {children}
      </div>
  );
}

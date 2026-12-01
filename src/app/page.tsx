import Sidebar from "@/components/Sidebar";
import PortfolioContent from "@/components/PortfolioContent";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative selection:bg-primary selection:text-primary-foreground">
      <Sidebar />
      <main className="pt-16 pb-12 w-full">
        <PortfolioContent />
        <WhatsAppButton />
      </main>
    </div>
  );
}

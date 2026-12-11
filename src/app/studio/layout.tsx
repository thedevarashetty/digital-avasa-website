import { StudioFooter } from "@/components/Footers";

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="main" data-mode="studio" className="bg-navy text-white">
        {children}
      </main>
      <StudioFooter />
    </>
  );
}

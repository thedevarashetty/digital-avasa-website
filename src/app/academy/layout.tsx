import { AcademyFooter } from "@/components/Footers";

export default function AcademyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="main" data-mode="academy" className="bg-white text-navy">
        {children}
      </main>
      <AcademyFooter />
    </>
  );
}

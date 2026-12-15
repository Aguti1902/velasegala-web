import { Header } from "@/components/layout/Header";
import { AutoReveal } from "@/components/layout/AutoReveal";
import { Footer } from "@/components/layout/Footer";
import { PagePhotoStrip } from "@/components/layout/PagePhotoStrip";
import { PhotoStrip } from "@/components/home/PhotoStrip";
import { Chatbot } from "@/components/Chatbot";
import { CookieConsent } from "@/components/CookieConsent";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <AutoReveal />
      <main className="relative min-h-screen pt-[120px] before:absolute before:inset-x-0 before:top-0 before:h-[120px] before:bg-neutral-950 before:content-['']">{children}</main>
      <PagePhotoStrip>
        <PhotoStrip className="bg-[#f5f2ec]" />
      </PagePhotoStrip>
      <Footer />
      <Chatbot />
      <CookieConsent />
    </>
  );
}


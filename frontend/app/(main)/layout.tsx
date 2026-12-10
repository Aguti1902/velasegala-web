import { Header } from "@/components/layout/Header";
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
      <main className="min-h-screen pt-[120px] lg:pt-0">{children}</main>
      <PagePhotoStrip>
        <PhotoStrip className="bg-[#f5f2ec]" />
      </PagePhotoStrip>
      <Footer />
      <Chatbot />
      <CookieConsent />
    </>
  );
}


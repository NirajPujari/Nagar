
import { NavBar } from "@components/NavBar";
import { Footer } from "@components/Footer";
import { MotionProvider } from "@components/motion/MotionProvider";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionProvider>
      <NavBar />
      <main className="flex-1">{children}</main>
      <Footer />
    </MotionProvider>
  );
}

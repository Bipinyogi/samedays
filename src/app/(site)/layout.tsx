import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// The site chrome lives here (not in the root layout) so route groups outside
// (site) — e.g. the /v2 design comp — can render without the header/footer.
// Route groups are path-transparent: these pages keep their original URLs.
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

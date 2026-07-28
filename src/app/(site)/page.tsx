import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import TransportServicesBento from "@/components/sections/TransportServicesBento";
import DeliveryJourney from "@/components/sections/DeliveryJourney";
import Industries from "@/components/sections/Industries";
import Testimonials from "@/components/sections/Testimonials";
import CoverageSection from "@/components/sections/CoverageSection";
import TradingAccountCTA from "@/components/sections/TradingAccountCTA";
import FAQ from "@/components/sections/FAQ";
import ReviewPill from "@/components/ReviewPill";
import { transportServices } from "@/lib/transportServices";
import { jsonLd, serviceItemListSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title:
    "Dedicated Transport & Delivery Solutions UK & EU | Same Day Courier",
  description:
    "Dedicated same day courier services across the UK and Europe. One vehicle, one job. Van collection is aimed within the hour, subject to availability, with direct delivery to destination. Temperature controlled, hazardous, HIAB and AOG transport, available 24/7. Rated 4.8/5 on Trustpilot.",
  alternates: {
    canonical: "https://samedayscourier.com/",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          serviceItemListSchema(transportServices),
        )}
      />
      <Hero />
      <div aria-hidden="true" className="h-1 w-full bg-orange" />
      <TrustBar />
      <TransportServicesBento />
      <DeliveryJourney />
      <Industries />
      <Testimonials />
      <CoverageSection />
      <TradingAccountCTA />
      <FAQ />
      <ReviewPill />
    </>
  );
}

import { Adoptions } from "@/components/Adoptions";
import { Hero } from "@/components/Hero";
import { HowToHelp } from "@/components/HowToHelp";
import { InstagramBanner } from "@/components/InstagramBanner";
import { Layout } from "@/components/Layout";
import { RescueReport } from "@/components/RescueReport";

export default function App() {
  return (
    <Layout>
      <Hero />
      <RescueReport />
      <Adoptions />
      <HowToHelp />
      <InstagramBanner />
    </Layout>
  );
}

import HeroSection from "@/components/herosection";
import ValueProps from "@/components/valueprop";
import ServicesGrid from "@/components/services";
import Services2 from "@/components/services2";
import Testimonials from "@/components/Testimonials";
import TrustedBy from "@/components/trusted_by";
import ThirdSection from "@/components/third_section";
import { getHomePage, getSiteSettings } from "@/sanity/content";

export default async function Home() {
  const [content, settings] = await Promise.all([
    getHomePage(),
    getSiteSettings(),
  ]);

  return (
    <>
      <HeroSection bookingUrl={settings.bookingUrl} content={content} />

      <section id="value-hub">
        <ValueProps content={content} />
      </section>
      <section>
        <TrustedBy
          heading={content.trustedByHeading}
          logos={content.logos}
        />
      </section>

      <section id="services">
        <Services2 content={content} />
      </section>
      <section id="process">
        <Testimonials content={content} />
      </section>

      <section id="about">
        <ThirdSection content={content} />
      </section>
    </>
  );
}

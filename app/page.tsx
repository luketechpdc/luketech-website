import AboutSection from "@/components/aboutsection";
import CTASection from "@/components/ctaSection";
import FAQSection from "@/components/faqSection";
import Footer from "@/components/footer";
import HeroSection from "@/components/herosection";
import ProjectsSection from "@/components/projectsSection";
import ServicesSection from "@/components/servicesSection";
import HomeStats from "@/components/ui/homestats";
import WhyChooseUs from "@/components/whychooseusSection";
import { getImageUrl, type SanityImageSource } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { HOME_PROJECTS_QUERY } from "@/sanity/lib/queries";

export default async function Home() {
  const { data } = await sanityFetch({ query: HOME_PROJECTS_QUERY });

  const projects = (Array.isArray(data) ? data : []).map(
    (project: any) => ({
      title: project.title as string,
      type: project.type as string,
      location: project.location as string,
      image: getImageUrl(project.image as SanityImageSource),
    })
  );

  return (
    <div>
      <HeroSection />
      <HomeStats />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <ProjectsSection projects={projects} />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  )
}

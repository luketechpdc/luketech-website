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

type HomeProject = {
  title?: string;
  type?: string;
  location?: string;
  image?: SanityImageSource | null;
};

export default async function Home() {
  const { data } = await sanityFetch({ query: HOME_PROJECTS_QUERY });

  const projects = (Array.isArray(data) ? data : []).map(
    (project: HomeProject) => {
      let imageUrl = '/images/imageOne.png';
      if (project.image) {
        const generated = getImageUrl(project.image as SanityImageSource);
        if (generated) imageUrl = generated;
      }
      
      return {
        title: project.title as string || 'Untitled Project',
        type: project.type as string || 'General',
        location: project.location as string || 'Unknown',
        image: imageUrl,
      };
    }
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

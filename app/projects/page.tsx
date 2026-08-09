import ProjectsPageClient from "@/components/projectsPageClient";
import { getImageUrl, type SanityImageSource } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { PROJECTS_QUERY } from "@/sanity/lib/queries";

export default async function ProjectsPage() {
  const { data } = await sanityFetch({ query: PROJECTS_QUERY });

  const projects = ((data ?? []) as Record<string, unknown>[]).map(
    (project: Record<string, unknown>) => ({
      slug: project.slug as string,
      title: project.title as string,
      type: project.type as string,
      location: project.location as string,
      description: project.description as string,
      image: getImageUrl(project.image as SanityImageSource),
    }),
  );

  return <ProjectsPageClient projects={projects} />;
}
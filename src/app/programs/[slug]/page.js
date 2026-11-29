import { notFound } from "next/navigation";
import ProgramDetailPage from "@/components/programs/ProgramDetailPage";
import {
  getProgramDetail,
  programSlugs,
} from "@/data/programDetails";

export function generateStaticParams() {
  return programSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const program = getProgramDetail(slug);
  if (!program) {
    return { title: "Program" };
  }

  return {
    title: program.name,
    description: program.lead,
    alternates: {
      canonical: `https://codingzen.in/programs/${slug}`,
    },
  };
}

export default async function ProgramSlugPage({ params }) {
  const { slug } = await params;
  const program = getProgramDetail(slug);
  if (!program) notFound();

  return <ProgramDetailPage program={program} />;
}

import AIExplorersPage from "@/components/programs/AIExplorersPage";

export const metadata = {
  title: "AI Explorers",
  description:
    "AI Explorers — a guided, hands-on introduction to AI for children aged 7–10. Art, stories, songs, and responsible AI habits with live teacher guidance. No coding experience needed.",
  alternates: {
    canonical: "https://codingzen.in/programs/ai-explorers",
  },
};

export default function AIExplorersRoute() {
  return <AIExplorersPage />;
}

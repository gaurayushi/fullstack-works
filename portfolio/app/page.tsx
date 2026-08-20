import HeroSection from "./components/sections/HeroSection";
import FloatingNav from "./components/ui/FloatingNav";
import Grid from "./components/Grid";
import RecentProjects from "./components/sections/RecentProjects";
import ExperienceSection from "./components/sections/ExperienceSection";
import Footer from "./components/ui/Footer";
import AskAyushiWidget from "./components/AskAyushiWidget";
import TechnologyTools from "./components/sections/TechnologyTools";
import AdditionalHighlights from "./components/sections/AdditionalHighlights";

export default function Home() {
  return (
    <main className="relative bg-black-100 bg-[radial-gradient(circle_at_top_left,rgba(192,132,252,0.18),transparent_34%),radial-gradient(circle_at_top_right,rgba(56,189,248,0.10),transparent_28%),radial-gradient(circle_at_bottom,rgba(245,158,11,0.07),transparent_30%),linear-gradient(180deg,#050708_0%,#09070D_48%,#050708_100%)] flex justify-center items-center flex-col mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full">
       <FloatingNav />
        <HeroSection />
        <section className="relative z-10 grid grid-cols-1 items-start gap-4 pb-0">
          <TechnologyTools />
        </section>
        <Grid/>
        <RecentProjects/>
        <ExperienceSection/>
        <AdditionalHighlights />
        <Footer/>
      </div>
      <AskAyushiWidget />
    </main>
  );
}

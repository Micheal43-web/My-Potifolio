
import Header from "./../Components/Header"
import HeroContent from "../Components/HeroContent";
import FeaturedProjects from "../Components/Projects";
import AboutContent from "../Components/AboutContent";
import SkillsContent from "../Components/SkillsContent";
import GetInTouch from "../Components/GetInTouch";
import Footer from "../Components/Footer";

export default function Home() {
  return (
    <>
      <Header/>

      <div className="flex flex-col px-5 md:px-10 lg:px-20 py-15">
        <HeroContent />
        <FeaturedProjects />
        <AboutContent />
        <SkillsContent />
        <GetInTouch />
        
      </div>
      <Footer />
    </>
  );
}

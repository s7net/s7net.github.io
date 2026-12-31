import { useRef } from "react";
import { useFold } from "@/hooks/use-fold";
import Floaters from "@/components/Floaters";
import InView from "@/components/InView";
import Nav from "@/components/Nav";
import Header from "@/components/Header";
import Activity from "@/components/Activity";
import About from "@/components/About";
import Experience from "@/components/Experience";
import SkillIcons from "@/components/SkillIcons";
import Services from "@/components/Services";
import Chaos from "@/components/Chaos";
import Projects from "@/components/Projects";
import Tools from "@/components/Tools";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

const sections = [Activity, About, Experience, SkillIcons, Services, Chaos, Projects, Tools, Timeline];

const Index = () => {
  const main = useRef<HTMLElement>(null);
  useFold(main);

  return (
    <div className="relative overflow-x-clip">
      <Nav />
      <InView><Header /></InView>
      <div className="relative">
        <Floaters />
        <main ref={main} className="frame">
          {sections.map((Section, i) => (
            <InView key={i} className="fold">
              <div aria-hidden className="hatch" />
              <Section />
            </InView>
          ))}
          <div aria-hidden className="hatch" />
        </main>
      </div>
      <Contact />
    </div>
  );
};

export default Index;

import Nav from "@/components/Nav";
import Header from "@/components/Header";
import Activity from "@/components/Activity";
import About from "@/components/About";
import SkillIcons from "@/components/SkillIcons";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Tools from "@/components/Tools";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

const sections = [Activity, About, SkillIcons, Services, Projects, Tools, Timeline];

const Index = () => (
  <div className="overflow-x-clip">
    <Nav />
    <Header />
    <main className="frame">
      {sections.map((Section, i) => (
        <div key={i}>
          <div aria-hidden className="hatch" />
          <Section />
        </div>
      ))}
      <div aria-hidden className="hatch" />
    </main>
    <Contact />
  </div>
);

export default Index;

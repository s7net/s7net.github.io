import BrandIcon from "@/components/BrandIcon";

const About = () => (
  <section id="about">
    <h2 className="section-title">About AmirHossein Soleimani</h2>
    <div className="space-y-4 p-4 leading-7 text-muted-foreground sm:p-5">
      <p className="text-foreground">
        I'm AmirHossein Soleimani (<a href="/fa/" lang="fa" hrefLang="fa" dir="rtl" className="text-link">امیرحسین سلیمانی</a>), a DevOps engineer
        known online as s7net. I run Linux servers, automate the work around them, and publish the
        tools I build along the way. I also make apps that teach people something.
      </p>
      <p>
        My work covers how cloud and dedicated servers are built, deployed, monitored, backed up and
        connected to each other. When I catch myself doing a job twice, I write a script for it,
        usually in plain Bash, because it runs on any server without installing anything first.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <a href="https://t.me/s7net" className="btn btn-main">
          <BrandIcon name="telegram" /> Message me on Telegram
        </a>
        <a href="#work" className="btn btn-quiet">See my work</a>
      </div>
    </div>
  </section>
);

export default About;

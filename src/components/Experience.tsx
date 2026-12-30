const jobs = [
  { when: "Now", name: "My own business", text: "Working for myself since I left IranServer." },
  { when: "1 year", name: "IranServer", text: "One full year at the Iranian hosting company." },
];

const Experience = () => (
  <section id="experience">
    <h2 className="section-title">Experience</h2>
    <ol className="divide-y">
      {jobs.map(({ when, name, text }) => (
        <li key={name} className="grid grid-cols-[5.5rem_1fr] sm:grid-cols-[6rem_1fr]">
          <span className="px-4 py-4 text-muted-foreground sm:px-5">{when}</span>
          <div className="px-4 py-4 sm:border-l sm:px-5">
            <h3 className="font-semibold">{name}</h3>
            <p className="mt-1 text-muted-foreground">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default Experience;

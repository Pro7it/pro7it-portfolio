import React from "react";
import "./index.css";
import profilePhoto from "./assets/image.png";

interface TimelineItemProps {
  year: string;
  title: string;
  subtitle: string;
  description?: string;
  url?: string;
}

interface SkillIconProps {
  label: string;
}

interface TagProps {
  label: string;
  variant?: "dark" | "light" | "outline";
}

interface ContactInfo {
  icon: React.ReactNode;
  text: string;
}

const SvgTelegram: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="0"
  >
    <path d="M21.944 2.507a1.5 1.5 0 0 0-1.533-.186L2.59 10.083a1.5 1.5 0 0 0 .125 2.803l4.917 1.704 1.875 5.65a1.5 1.5 0 0 0 2.418.68l3.093-2.8 4.293 3.136a1.5 1.5 0 0 0 2.374-.882l3-16a1.5 1.5 0 0 0-.741-1.267ZM8.68 12.72l8.032-4.8-5.573 6.01a.5.5 0 0 0-.128.232l-.758 2.908-1.573-4.35Z" />
  </svg>
);

const SvgLocation: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const SvgEmail: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const SvgStar: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="1"
    className="text-gray-700"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const SvgSparkle: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 0C12 0 10.5 7.5 10.5 12C10.5 16.5 12 24 12 24C12 24 13.5 16.5 13.5 12C13.5 7.5 12 0 12 0Z" />
    <path d="M0 12C0 12 7.5 10.5 12 10.5C16.5 10.5 24 12 24 12C24 12 16.5 13.5 12 13.5C7.5 13.5 0 12 0 12Z" />
  </svg>
);

const educationData: TimelineItemProps[] = [
  {
    year: "2024-present",
    title: "Lviv Polytechnic National University",
    subtitle: "Bachelor in Computer Science (AI department)",
  },
];

const experienceData: TimelineItemProps[] = [
  {
    year: "Present",
    title: "None :(",
    subtitle:
      "Currently studying toward a career in the MLOps or DevOps domain",
  },
];

const projectsData: TimelineItemProps[] = [
  {
    year: "Present",
    title: "Mayak app",
    subtitle:
      "Currently I am a part of team creating startup dating-like app, but insted of match people, we match events! My role for now is DevOps",
  },
  {
    year: "2024 - Present",
    title: "ICPC",
    subtitle:
      "I am an active participant in algorithm competitions and belong to one of the department's teams in international contests, including ICPC.",
    url: "https://algotester.com/en/Account/Display/599890",
  },

  {
    year: "April 2024",
    title: "Functional restaurant",
    subtitle:
      "Developed a fully functional restaurant application using Java, JavaScript, HTML and CSS, allowing the manager to create orders, assign deliveries to specific employees, and track the total balance.",
  },
];

const contactData: ContactInfo[] = [
  { icon: <SvgLocation />, text: "Ukraine, Lviv" },
  { icon: <SvgEmail />, text: "zahariy2007z@gmail.com" },
];

const softwareSkills: string[] = ["Docker", "Linux", "BurpSuite", "Git"];
const codingSkills: string[] = [
  "Python",
  "Java",
  "C/C++",
  "Scala",
  "TypeScript",
  "SQL",
  "NoSql",
];
const designSkills: string[] = [
  "Docker Compose",
  "Django framework",
  "Spring Boot framework",
  "Database Management",
  "Algorithms and Data Structures",
  "Basics of Cloud Computing",
  "Unit testing",
];

const TimelineItem: React.FC<
  TimelineItemProps & { color: "red" | "white" | "blue" | "purple" | "creamy" }
> = ({ year, title, subtitle, description, color, url }) => (
  <div className="timeline-item">
    <div className="timeline-marker-wrapper">
      <div className={`timeline-marker timeline-marker--${color}`}>◆</div>
      <div className={`timeline-line timeline-line--${color}`}></div>
    </div>
    <div className="timeline-content">
      <p className={`timeline-year timeline-marker--${color}`}>{year}</p>
      {/* <p className="timeline-title">{title}</p> */}
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="timeline-title timeline-title--link"
        >
          {title}
        </a>
      ) : (
        <p className="timeline-title">{title}</p>
      )}
      <p dangerouslySetInnerHTML={{ __html: subtitle }} />
      {description && <p className="text-description">{description}</p>}
    </div>
  </div>
);

const SkillIcon: React.FC<SkillIconProps> = ({ label }) => (
  <div className="skill-icon">
    <span className="skill-icon-label">{label}</span>
  </div>
);

const Tag: React.FC<TagProps> = ({ label, variant = "dark" }) => {
  return <span className={`tag tag--${variant}`}>{label}</span>;
};

const Hero: React.FC = () => (
  <section className="section relative">
    <SvgSparkle className="absolute -top-6 -right-6 w-16 h-16 text-[#FFD700] opacity-50" />
    <SvgSparkle className="absolute top-32 -left-4 w-12 h-12 text-[#E94E1B] opacity-40" />
    <SvgSparkle className="absolute bottom-8 right-16 w-10 h-10 text-[#2B1B42] opacity-30" />
    <h1 className="heading-display">
      Hello,
      <br />
      I'm Zakharii!
    </h1>
    <p className="text-body max-width-content mt-6">
      I'm a student who wants to become a skilled DevSecOps specialist. I
      already have a good foundation in the field, including cybersecurity and
      container management!
    </p>

    <a
      href="https://t.me/Pro7it"
      target="_blank"
      rel="noopener noreferrer"
      className="btn-primary btn-primary--orange mt-8"
    >
      <SvgTelegram />
      <span>t.me/Pro7it</span>
    </a>
  </section>
);

const Experience: React.FC = () => (
  <section className="section relative">
    <SvgSparkle className="absolute -top-6 -right-4 w-14 h-14 text-[#E94E1B] opacity-45" />
    <SvgSparkle className="absolute bottom-4 -left-3 w-10 h-10 text-[#FFD700] opacity-50" />
    <h2 className="heading-section mb-8">Experience</h2>
    <div className="timeline-container">
      {experienceData.map((item) => (
        <TimelineItem key={item.title} {...item} color="red" />
      ))}
    </div>
  </section>
);

const Education: React.FC = () => (
  <section className="section-card section-card--orange relative overflow-hidden">
    <SvgSparkle className="absolute -top-4 -right-4 w-16 h-16 text-white opacity-25" />
    <SvgSparkle className="absolute top-1/2 -left-5 w-12 h-12 text-[#FFD700] opacity-35" />
    <SvgSparkle className="absolute -bottom-6 right-12 w-14 h-14 text-white opacity-20" />
    <h2 className="heading-section mb-8">Education</h2>
    <div className="timeline-container">
      {educationData.map((item) => (
        <TimelineItem key={item.title} {...item} color="creamy" />
      ))}
    </div>
    {/* <div className="flex flex-wrap gap-2 mt-4">
      <Tag label="#Learning" variant="light" />
      <Tag label="#Growth" variant="light" />
    </div> */}
  </section>
);

const Projects: React.FC = () => (
  <section className="section-card section-card--accent section-spacing-large relative overflow-hidden">
    <SvgSparkle className="absolute -top-5 -left-5 w-16 h-16 text-[#FFD700] opacity-20" />
    <SvgSparkle className="absolute top-1/3 -right-6 w-14 h-14 text-white opacity-15" />
    <SvgSparkle className="absolute -bottom-7 left-1/4 w-12 h-12 text-[#E94E1B] opacity-25" />
    <h2 className="heading-section mb-8">Projects</h2>
    <div className="timeline-container">
      {projectsData.map((item) => (
        <TimelineItem key={item.title} {...item} color="purple" />
      ))}
    </div>
    <div className="flex flex-wrap gap-2 mt-4">
      <Tag label="#DevOps" variant="outline" />
      <Tag label="#Algorithms" variant="outline" />
      <Tag label="#Startup" variant="outline" />
    </div>
  </section>
);

const Profile: React.FC = () => (
  <div className="profile-container">
    <div className="profile-background"></div>

    <SvgSparkle className="absolute top-12 left-8 z-30 w-14 h-14 text-[#FFD700] opacity-60" />
    <SvgSparkle className="absolute top-1/3 right-4 z-30 w-10 h-10 text-white opacity-40" />

    <div className="profile-image-wrapper">
      <div className="profile-accent-rectangle"></div>

      <img
        src={profilePhoto}
        alt="cat screaming meow"
        className="profile-image"
      />
    </div>

    <div className="badge-info badge-info--gold profile-badge-birth">
      31 August 2007
    </div>
    <div className="badge-info badge-info--gold profile-badge-nationality">
      Ukrainian
    </div>

    <div className="contact-card">
      <h3 className="contact-heading">Contact</h3>
      <div className="contact-list">
        {contactData.map((item) => (
          <div key={item.text} className="contact-item">
            {item.icon}
            <span className="text-small">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const TechnicalSkills: React.FC = () => (
  <section className="skills-section">
    <div className="skills-watermark" aria-hidden="true">
      <div className="skills-watermark-text">PRO7IT</div>
      <div className="skills-watermark-text">PRO7IT</div>
    </div>

    <SvgSparkle className="absolute -top-8 -left-6 w-16 h-16 text-[#E94E1B] opacity-35 hidden lg:block" />
    <SvgSparkle className="absolute top-1/4 -right-8 w-14 h-14 text-[#FFD700] opacity-40 hidden lg:block" />
    <SvgSparkle className="absolute bottom-12 left-1/3 w-12 h-12 text-[#2B1B42] opacity-30" />

    <div className="skills-content">
      <h2 className="heading-section mb-10">Technical skills</h2>

      <div className="skills-grid">
        <div className="skills-column">
          <div>
            <h3 className="heading-subsection mb-4">Software Skills</h3>
            <div className="skill-list">
              {softwareSkills.map((skill) => (
                <SkillIcon key={skill} label={skill} />
              ))}
            </div>
          </div>
          <div>
            <h3 className="heading-subsection mb-4">Coding Skills</h3>
            <div className="skill-text-list">
              {codingSkills.map((skill) => (
                <span key={skill} className="skill-text-item">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1">
          <div className="design-skills-list">
            {designSkills.map((skill) => (
              <div key={skill} className="design-skill-item">
                <SvgStar />
                <span className="skill-text-item">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Language: React.FC = () => (
  <section className="language-section">
    <h2 className="heading-section">Language</h2>
    <div className="language-list">
      <p className="language-item">
        <span className="language-label">Ukrainian:</span> Native
      </p>
      <p className="language-item">
        <span className="language-label">English:</span> Advanced
      </p>
      <p className="language-item">
        <span className="language-label">Polish:</span> Pre-intermediate
      </p>
    </div>
  </section>
);

const App: React.FC = () => {
  return (
    <div className="page-container">
      <div className="content-wrapper">
        <div className="two-column-layout">
          <div className="column-left">
            <Hero />
            <Experience />
            <Education />
          </div>

          <div className="column-right">
            <Profile />
            <Projects />
            <TechnicalSkills />
            <Language />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;

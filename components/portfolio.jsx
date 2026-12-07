import {
  ArrowDown,
  ArrowUpRight,
  CodeXml,
  Download,
  Link2,
  Mail,
  MapPin,
} from "lucide-react";
import data from "../data/portfolio.json";
import ImageFrame from "./image-frame";
import Reveal from "./reveal";
import CaseStudy from "./case-study";

const {
  profile,
  about,
  experience,
  projects,
  leadership,
  capabilities,
  contact,
} = data;

function Section({ id, label, title, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <Reveal>
        <header className="section-head">
          <p className="meta accent">{label}</p>
          <h2 id={`${id}-title`}>{title}</h2>
        </header>
        {children}
      </Reveal>
    </section>
  );
}

function Gallery({ images }) {
  return (
    <div className="gallery">
      {images.map((image) => (
        <ImageFrame key={image.src || image.label} image={image} />
      ))}
    </div>
  );
}

function Badge({ status }) {
  return (
    <span className={`badge meta ${status}`}>
      {status === "ongoing" ? "Ongoing" : "Completed"}
    </span>
  );
}

function Pending({ children = "To be added" }) {
  return <span className="pending">{children}</span>;
}

function Facts({ items }) {
  return (
    <dl className="facts">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt className="meta">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Items({ items, className, label }) {
  return (
    <ul className={className} aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Hero() {
  const ending = "operational value.";
  return (
    <section className="hero" aria-labelledby="hero-title">
      <p className="meta accent positioning">
        {profile.positioning.map((text) => (
          <span key={text}>{text}</span>
        ))}
      </p>
      <h1 id="hero-title">
        {profile.headline.endsWith(ending) ? (
          <>
            {profile.headline.slice(0, -ending.length)}
            <em>{ending}</em>
          </>
        ) : (
          profile.headline
        )}
      </h1>
      <p className="lead">{profile.intro}</p>
      <div className="actions">
        <a className="button primary" href="#work">
          Explore Selected Work <ArrowDown size={16} />
        </a>
        <a className="button" href="#contact">
          Contact Me
        </a>
      </div>
      <div className="portrait">
        <ImageFrame image={profile.portrait} portrait />
        <p className="portrait-location meta">
          <MapPin size={13} aria-hidden="true" />
          Based in {profile.location}
        </p>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" label="Profile" title={about.headline}>
      <div className="split">
        <Facts
          items={[
            ["Programme", about.education.degree],
            ["Institution", about.education.school],
            ["Stage", about.education.stage],
          ]}
        />
        <div className="prose">
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
      <Items
        className="tags"
        label="Professional interests"
        items={about.interests}
      />
    </Section>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      label="Experience"
      title="Practice, projects, and leadership."
    >
      <ol className="timeline">
        {experience.map((entry) => (
          <li key={entry.organisation + entry.role}>
            <div className="when">
              <p className="meta">{entry.period}</p>
              <Badge status={entry.status} />
            </div>
            <div>
              <h3>{entry.organisation}</h3>
              <p className="role">{entry.role}</p>
              <p className="muted">{entry.description}</p>
              {entry.achievements.length > 0 && (
                <Items className="list" items={entry.achievements} />
              )}
              {entry.images && <Gallery images={entry.images} />}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Project({ project, index }) {
  const summary = (
    <>
      <p className="meta accent">
        Project {String(index + 1).padStart(2, "0")} · {project.category}
      </p>
      <h3>{project.title}</h3>
      <p className="muted">{project.description}</p>
      <Facts
        items={[
          ["My role", project.role || <Pending />],
          [
            "Period",
            <>
              {project.period || <Pending />}{" "}
              {project.status && <Badge status={project.status} />}
            </>,
          ],
          ["Approach", project.approach.join(" · ") || <Pending />],
        ]}
      />
    </>
  );
  return (
    <CaseStudy
      id={`case-${index}`}
      summary={summary}
      gallery={<Gallery images={project.images} />}
    >
      {project.sections.map((section) => (
        <div className="case-row" key={section.heading}>
          <h4>{section.heading}</h4>
          <p>{section.body || <Pending />}</p>
        </div>
      ))}
      <div className="case-row">
        <h4>Results and impact</h4>
        {project.results.length ? (
          <Items className="list" items={project.results} />
        ) : (
          <p>
            <Pending />
          </p>
        )}
      </div>
      <div className="case-row">
        <h4>Documentation</h4>
        {project.links.length ? (
          <ul className="list">
            {project.links.map((link) => (
              <li key={link.url}>
                <a href={link.url} target="_blank" rel="noreferrer">
                  {link.label} <ArrowUpRight size={14} />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p>
            <Pending>Links to be added</Pending>
          </p>
        )}
      </div>
    </CaseStudy>
  );
}

export function Work() {
  return (
    <Section id="work" label="Selected work" title="Engineering projects.">
      {projects.map((project, index) => (
        <Project key={project.title} project={project} index={index} />
      ))}
    </Section>
  );
}

export function Leadership() {
  return (
    <Section
      id="leadership"
      label="Leadership & organization"
      title={leadership.headline}
    >
      <p className="muted">{leadership.position}</p>
      <dl className="metrics">
        {leadership.metrics.map((metric) => (
          <div key={metric.label}>
            <dt className="meta">{metric.label}</dt>
            <dd>{metric.value}</dd>
          </div>
        ))}
      </dl>
      <blockquote lang="id">{leadership.philosophy}</blockquote>
      <div className="leader-body">
        <Items className="rows" items={leadership.highlights} />
        <Gallery images={leadership.images} />
      </div>
    </Section>
  );
}

export function Capabilities() {
  return (
    <Section
      id="capabilities"
      label="Capabilities"
      title="Technical and management focus."
    >
      <div className="columns">
        {capabilities.map((group) => (
          <div key={group.group}>
            <h3>{group.group}</h3>
            <Items className="rows" items={group.items} />
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  const methods = [
    {
      label: "Professional email",
      value: contact.email,
      href: `mailto:${contact.email}`,
      Icon: Mail,
    },
    {
      label: "LinkedIn",
      value: contact.linkedin,
      href: contact.linkedin,
      Icon: Link2,
    },
    {
      label: "GitHub",
      value: contact.github,
      href: contact.github,
      Icon: CodeXml,
    },
    {
      label: "Download CV",
      value: contact.cv,
      href: contact.cv,
      Icon: Download,
      download: true,
    },
  ];
  return (
    <Section id="contact" label="Contact" title={contact.headline}>
      <ul className="contacts">
        {methods.map(({ label, value, href, Icon, download }) => {
          const row = (
            <>
              <Icon size={18} aria-hidden="true" />
              <span>{label}</span>
              {value ? (
                <ArrowUpRight size={18} aria-hidden="true" />
              ) : (
                <Pending />
              )}
            </>
          );
          return (
            <li key={label}>
              {value ? (
                <a
                  href={href}
                  download={download}
                  target={
                    !download && href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    !download && href.startsWith("http")
                      ? "noreferrer"
                      : undefined
                  }
                >
                  {row}
                </a>
              ) : (
                <div>{row}</div>
              )}
              {Icon === Mail && value && <p className="meta">{value}</p>}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

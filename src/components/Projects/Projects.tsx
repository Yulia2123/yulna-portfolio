"use client";

import css from "./Projects.module.css";
import { useState } from "react";

import { useLanguage } from "@/context/LanguageContext";

import en from "@/locales/en.json";
import ua from "@/locales/ua.json";

const projects = [
  {
    key: "natureWonders",
    image: "/images/projects/tandem.png",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Zustand",
      "TanStack Query",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    link: "https://tandem-front-git-dev-hw-2.vercel.app/",
  },
  {
    key: "nmt",
    image: "/images/projects/nmt.png",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "MySQL",
      "REST API",
    ],
    link: "https://nmt.in.ua/",
  },
  {
    key: "pawHut",
    image: "/images/projects/pawhut.png",
    technologies: [
      "JavaScript",
      "HTML",
      "CSS",
      "Vite",
      "Axios",
      "Swiper",
      "Accordion.js",
    ],
    link: "https://yulia2123.github.io/prime-force/",
  },
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const { language } = useLanguage();

  const t = language === "ua" ? ua.projects : en.projects;

  const translatedProjects = projects.map((project) => ({
    ...project,
    ...t.items[project.key as keyof typeof t.items],
  }));

  return (
    <section
      className={`${css.projects} section`}
      id="projects"
      onClick={(event) => {
        const target = event.target as HTMLElement;

        if (
          !target.closest(`.${css.projectCard}`) &&
          !target.closest("a, button")
        ) {
          setActiveProject(null);
        }
      }}
    >
      <div className={`${css.container} container`}>
        <div className={css.projectsLayout}>
          <div className={css.projectsGallery}>
            {translatedProjects.map((project, index) => {
              const isActive = activeProject === index;

              return (
                <article
                  key={project.key}
                  className={`${css.projectCard} ${isActive ? css.active : ""}`}
                >
                  <button
                    type="button"
                    className={css.cardTrigger}
                    onClick={() => setActiveProject(isActive ? null : index)}
                    aria-expanded={isActive}
                    aria-label={`${t.showDetails} ${project.title}`}
                  >
                    <div className={css.projectImage}>
                      <img src={project.image} alt={project.title} />
                    </div>

                    <span className={css.cardShade} />
                    <span className={css.cardHeading}>{project.title}</span>
                  </button>

                  {isActive && (
                    <div className={css.cardDetails}>
                      <h3 className={css.cardDetailsTitle}>{project.title}</h3>

                      <p>{project.description}</p>

                      <p>{project.contribution}</p>

                      <div className={css.projectTechnologies}>
                        {project.technologies.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={css.githubLink}
                      >
                        {t.visitWebsite} ↗
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className={css.projectsVisual}>
            <div className={css.projectsIntro}>
              <h2>
                {t.title}
                <span>{t.titleAccent}</span>
              </h2>

              <p>{t.description}</p>

              <a
                href="https://github.com/Yulia2123"
                target="_blank"
                rel="noopener noreferrer"
                className={css.githubLink}
              >
                {t.exploreGitHub} ↗
              </a>
            </div>

            <div className={css.visualImage}>
              <img
                src="/images/projects/projects-visual.png"
                alt="Creative portfolio visual"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

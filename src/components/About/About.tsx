
"use client";

import css from "./About.module.css";

import { useLanguage } from "@/context/LanguageContext";
import en from "@/locales/en.json";
import ua from "@/locales/ua.json";

export default function About() {
  const { language } = useLanguage();
  const t = language === "ua" ? ua.about : en.about;

  return (
    <section className={`${css.about} section`} id="about">
      <div className={`${css.container} container`}>
        <div className={css.aboutContent}>
          <h2>
            {t.title}
            <span>{t.titleAccent}</span>
          </h2>

          <p>{t.description[0]}</p>
          <p>{t.description[1]}</p>
        </div>

        <div className={css.process}>
          <div className={css.processHeader}>
            <div>
              <h3>
                {t.processTitle}
                <span>{t.processTitleAccent}</span>
              </h3>
            </div>
          </div>

          <div className={css.timeline}>
            {t.workSteps.map((step) => (
              <article className={css.workItem} key={step.number}>
                <div className={css.stepNumber}>{step.number}</div>

                <div className={css.stepContent}>
                  <span className={css.stepLabel}>{step.label}</span>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

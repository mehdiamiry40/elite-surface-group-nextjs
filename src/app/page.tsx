import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import FeatureIcon, { type FeatureIconName } from "@/components/FeatureIcon";
import Hero from "@/components/Hero";
import { FAQPageSchema } from "@/components/JsonLd";
import QuoteButton from "@/components/QuoteButton";
import ScrollStrip from "@/components/ScrollStrip";
import { ArrowRightIcon } from "@/components/icons";
import RichText from "@/components/RichText";
import { FaqAccordion, ServiceCards } from "@/components/sections";
import { consultation, process, trustPoints, welcome } from "@/content/home";
import { getLocation } from "@/content/locations";
import {
  enquiryChecklist,
  projectPlanningPage,
} from "@/content/project-planning";
import { projectCards } from "@/content/projects";
import { featuredResourceGuides } from "@/content/resources";
import { homeServiceDecisions } from "@/content/service-comparison";
import { services, type ServiceFaq } from "@/content/services";
import { blurProps } from "@/lib/lcp-blur";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  description:
    "Cladding, render, Hebel and walling for homes and commercial projects across Adelaide and South Australia. Request an obligation-free quote.",
  path: "/",
});

// One question from each service page, the most common planning one, and the
// coverage question from the Adelaide page. Each is the published question and
// answer, unchanged. The same array feeds the accordion and the FAQPage
// schema, so the markup always matches what is on the page.
const adelaideCoverageFaq = getLocation("adelaide")?.faqs[0];
const homeFaqs: readonly ServiceFaq[] = [
  ...services.map((service) => service.faqs[0]),
  projectPlanningPage.faqs[0],
  ...(adelaideCoverageFaq ? [adelaideCoverageFaq] : []),
];

const aboutImage = projectCards.find(
  (p) => p.slug === "two-storey-exterior-render",
);

/** One icon per pre-quote detail, in the order of `enquiryChecklist`. */
const enquiryIcons: readonly FeatureIconName[] = [
  "pin",
  "hardhat",
  "clipboard",
  "camera",
  "layers",
  "clock",
];

export default function HomePage() {
  return (
    <>
      <FAQPageSchema faqs={homeFaqs} />
      <Hero />

      <section className="trust-row" aria-label="At a glance">
        <ul className="shell">
          {trustPoints.map((point) => (
            <li key={point.title}>
              <FeatureIcon name={point.icon} small />
              <div>
                <strong>{point.title}</strong>
                <span>{point.body}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <ServiceCards withCta />

      <section className="section home-projects" aria-labelledby="featured-title">
        <div className="shell">
          <div className="stack-head">
            <h2 id="featured-title" className="stack-title">
              Our projects
            </h2>
            <Link className="btn btn--pill" href="/projects/">
              All projects
            </Link>
          </div>
        </div>
        <ScrollStrip label="Project case studies">
          {projectCards.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}/`}>
                <span className="project-strip__media">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={project.width}
                    height={project.height}
                    sizes="(max-width: 767px) 72vw, 300px"
                    {...blurProps(project.image)}
                  />
                </span>
                <span className="project-strip__title">{project.title}</span>
              </Link>
            </li>
          ))}
        </ScrollStrip>
      </section>

      <section className="blue-band" aria-labelledby="consult-title">
        <div className="shell blue-band__grid">
          <div className="blue-band__media">
            <Image
              src={consultation.image}
              alt=""
              width={1600}
              height={1067}
              sizes="(max-width: 767px) 100vw, 260px"
              {...blurProps(consultation.image)}
            />
          </div>
          <div>
            <h2 id="consult-title">Ready to start your project?</h2>
            <p>{consultation.body}</p>
            <QuoteButton>Get in touch</QuoteButton>
          </div>
        </div>
      </section>

      <section className="section home-about" aria-labelledby="about-title">
        <div className="shell about-split">
          <div>
            <h2 id="about-title" className="stack-title">
              One team for the whole wall
            </h2>
            <p className="about-split__lead">{welcome.body[0]}</p>
            <ol className="icon-tiles">
              {process.steps.map((step) => (
                <li key={step.title}>
                  <FeatureIcon name={step.icon} small />
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="home-about__links">
              <Link className="mono-link" href="/about/">
                About us
                <ArrowRightIcon />
              </Link>
              <Link className="mono-link" href="/locations/adelaide/">
                Adelaide service area
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
          {aboutImage ? (
            <Image
              className="about-split__image"
              src={aboutImage.image}
              alt={aboutImage.alt}
              width={aboutImage.width}
              height={aboutImage.height}
              sizes="(max-width: 899px) 100vw, 45vw"
              {...blurProps(aboutImage.image)}
            />
          ) : null}
        </div>
      </section>

      <section
        className="section section--tint"
        aria-labelledby="compare-title"
      >
        <div className="shell">
          <div className="stack-head">
            <h2 id="compare-title" className="stack-title">
              Which service fits your wall?
            </h2>
            <Link className="btn btn--pill" href="/services/">
              Compare in detail
            </Link>
          </div>
          <ul className="fit-cards">
            {homeServiceDecisions.map((row) => (
              <li key={row.situation}>
                <h3>{row.situation}</h3>
                <p>
                  <ArrowRightIcon />
                  <span>
                    <RichText text={row.preference} />
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="prequote-title">
        <div className="shell">
          <div className="stack-head">
            <h2 id="prequote-title" className="stack-title">
              Before you ask for a quote
            </h2>
            <Link className="btn btn--pill" href="/project-planning/">
              Full planning checklist
            </Link>
          </div>
          <ul className="prep-chips">
            {enquiryChecklist.map((item, index) => (
              <li key={typeof item === "string" ? item : item.label}>
                <FeatureIcon name={enquiryIcons[index] ?? "check"} small />
                <span>{typeof item === "string" ? item : item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section section--tint home-guides"
        aria-labelledby="home-resources-title"
      >
        <div className="shell">
          <div className="stack-head">
            <h2 id="home-resources-title" className="stack-title">
              Project guides
            </h2>
            <Link className="btn btn--pill" href="/resources/" prefetch={false}>
              All guides
            </Link>
          </div>
          <ul className="people-cards">
            {featuredResourceGuides.map((guide) => (
              <li key={guide.slug}>
                <Image
                  src={guide.image}
                  alt={guide.imageAlt}
                  width={guide.imageWidth}
                  height={guide.imageHeight}
                  sizes="(max-width: 767px) 100vw, 33vw"
                  {...blurProps(guide.image)}
                />
                <h3>
                  <Link href={`/resources/${guide.slug}/`} prefetch={false}>
                    {guide.metaTitle}
                  </Link>
                </h3>
                <p>{guide.category}</p>
                <Link
                  className="mono-link"
                  href={`/resources/${guide.slug}/`}
                  prefetch={false}
                >
                  Read the guide
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section home-faq" aria-labelledby="faq-title">
        <div className="shell">
          <h2 id="faq-title" className="stack-title stack-title--center">
            Common questions
          </h2>
          <FaqAccordion faqs={homeFaqs} />
        </div>
      </section>

      <ContactSection withDetails />
    </>
  );
}

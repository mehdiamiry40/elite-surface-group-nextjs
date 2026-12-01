import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import FeatureIcon from "@/components/FeatureIcon";
import Hero from "@/components/Hero";
import { FAQPageSchema } from "@/components/JsonLd";
import { PhotoGrid, ProjectMosaic } from "@/components/photos";
import { ArrowRightIcon } from "@/components/icons";
import { FaqAccordion, ServiceCards } from "@/components/sections";
import { aboutTeaser, process, welcome } from "@/content/home";
import { getLocation } from "@/content/locations";
import { finishGallery } from "@/content/photo-sets";
import { projectPlanningPage } from "@/content/project-planning";
import { projectCards } from "@/content/projects";
import { featuredResourceGuides } from "@/content/resources";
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

export default function HomePage() {
  return (
    <>
      <FAQPageSchema faqs={homeFaqs} />
      <Hero />

      <ServiceCards withCta />

      <section
        className="section section--tint"
        aria-labelledby="featured-title"
      >
        <div className="shell">
          <div className="stack-head">
            <h2 id="featured-title" className="stack-title">
              Our projects
            </h2>
            <Link className="btn btn--pill" href="/projects/">
              All projects
            </Link>
          </div>
          <ProjectMosaic projects={projectCards} />
        </div>
      </section>

      <section className="section" aria-labelledby="finishes-title">
        <div className="shell">
          <div className="stack-head">
            <h2 id="finishes-title" className="stack-title">
              Finishes up close
            </h2>
            <Link className="btn btn--pill" href="/services/">
              Compare services
            </Link>
          </div>
          <PhotoGrid tiles={finishGallery} />
        </div>
      </section>

      <section className="about-band" aria-labelledby="about-title">
        <div className="about-band__media">
          <Image
            src={aboutTeaser.image}
            alt={aboutTeaser.imageAlt}
            width={1600}
            height={1200}
            sizes="(max-width: 899px) 100vw, 50vw"
            {...blurProps(aboutTeaser.image)}
          />
        </div>
        <div className="about-band__copy">
          <h2 id="about-title">One team for the whole wall</h2>
          <p>{welcome.body[0]}</p>
          <ul className="fact-list">
            {aboutTeaser.facts.map((fact) => (
              <li key={fact.label}>
                <FeatureIcon name={fact.icon} small />
                {"href" in fact ? (
                  <a href={fact.href}>{fact.label}</a>
                ) : (
                  <span>{fact.label}</span>
                )}
              </li>
            ))}
          </ul>
          <div className="about-band__links">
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
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="shell">
          <div className="stack-head">
            <h2 id="process-title" className="stack-title">
              How a job runs
            </h2>
            <Link className="btn btn--pill" href="/project-planning/">
              Planning checklist
            </Link>
          </div>
          <ol className="process-row">
            {process.steps.map((step) => (
              <li key={step.title}>
                <FeatureIcon name={step.icon} />
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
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

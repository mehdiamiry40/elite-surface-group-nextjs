import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactSection from "@/components/ContactSection";
import OpenTargetDetails from "@/components/OpenTargetDetails";
import PageBanner from "@/components/PageBanner";
import { PhotoGrid } from "@/components/photos";
import QuoteButton from "@/components/QuoteButton";
import { CtaBand } from "@/components/CtaBand";
import ServiceSections from "@/components/ServiceSections";
import {
  FaqAccordion,
  ProjectLinks,
  ServiceCards,
} from "@/components/sections";
import { bannerImages } from "@/content/pages";
import { serviceGallery } from "@/content/photo-sets";
import { projects } from "@/content/projects";
import { samePhotograph } from "@/lib/photographs";
import { services, type Service } from "@/content/services";
import {
  BreadcrumbSchema,
  FAQPageSchema,
  ServiceSchema,
} from "@/components/JsonLd";
import { business } from "@/content/business";
import { ogCard, pageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ service: string }>;
};

/** Only the four service slugs resolve here; everything else 404s. */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ service: service.slug }));
}

function findService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { service: slug } = await params;
  const service = findService(slug);
  if (!service) {
    return {};
  }

  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/${service.slug}`,
    image: ogCard(service.slug, `${service.bannerTitle} — ${business.name}`),
  });
}

export default async function ServicePage({ params }: PageProps) {
  const { service: slug } = await params;
  const service = findService(slug);

  if (!service) {
    notFound();
  }

  const serviceLabel =
    service.slug === "hebel" ? service.name : service.name.toLowerCase();
  const relatedProjects = projects
    .filter((project) => project.service === service.slug)
    .slice(0, 3);
  const banner = bannerImages[`/${service.slug}`];
  // The service photograph and the banner file are the same shot, so the
  // banner carries its alt text and the introduction shows other photographs.
  const bannerIsServicePhoto = samePhotograph(service.image, banner);
  const gallery = serviceGallery[service.slug].filter(
    (tile) => !samePhotograph(tile.image, banner),
  );
  const sections = service.sections ?? [];
  const faqsHeading = service.headings?.faqs ?? `${service.name} FAQs`;

  return (
    <>
      <ServiceSchema service={service} />
      <FAQPageSchema faqs={service.faqs} />
      <BreadcrumbSchema
        trail={[
          { label: "Services", href: "/services" },
          { label: service.name, href: `/${service.slug}` },
        ]}
      />
      <PageBanner
        title={service.bannerTitle}
        image={banner}
        imageAlt={bannerIsServicePhoto ? service.imageAlt : undefined}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
      />

      <OpenTargetDetails />

      <section className="section" aria-labelledby="service-intro">
        <div className="shell service-lead">
          <div className="service-lead__copy">
            <h2 id="service-intro">
              {service.headings?.intro ?? (
                <>{service.name} services across Adelaide</>
              )}
            </h2>
            {service.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="service-intro__actions">
              <QuoteButton>Request a {serviceLabel} quote</QuoteButton>
            </div>
            <ul className="related-links">
              {service.relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <PhotoGrid
            tiles={gallery}
            layout="trio"
            sizes="(max-width: 899px) 100vw, 50vw"
          />
        </div>
      </section>

      <section
        className="section section--tint service-approach"
        aria-labelledby="service-detail"
      >
        <div className="shell">
          <h2 id="service-detail" className="stack-title">
            How we approach {serviceLabel}
          </h2>
          <p className="benefit-lead">{service.benefitsLead}</p>
          <ul className="benefit-tiles">
            {service.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
          <details className="read-more">
            <summary>More on our approach</summary>
            <div className="prose">
              {service.detail.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>{service.closing}</p>
            </div>
          </details>
        </div>
      </section>

      <ProjectLinks
        items={relatedProjects}
        title={`${service.name} project details`}
        intro={`Review the visible finish and construction details recorded in the public ${serviceLabel} project portfolio.`}
        id={`${service.slug}-project-details`}
      />

      {sections.length ? (
        <div className="topic-stack">
          <div className="shell">
            <p className="topic-stack__lead">
              {service.name} in detail. Open a topic to read it.
            </p>
          </div>
          <ServiceSections sections={sections} collapsible />
        </div>
      ) : null}

      <section className="section service-faqs" aria-labelledby="service-faqs">
        <div className="shell">
          <h2 id="service-faqs" className="stack-title stack-title--center">
            {faqsHeading}
          </h2>
          <FaqAccordion faqs={service.faqs} />
        </div>
      </section>

      {service.guides ? (
        <section
          className="section section--tint"
          aria-labelledby="service-guides"
        >
          <div className="shell prose">
            <h2 id="service-guides">{service.guides.heading}</h2>
            <p>{service.guides.intro}</p>
            <nav className="guide-links" aria-label={service.guides.heading}>
              {service.guides.links.map((link) => (
                <Link href={link.href} key={link.href} prefetch={false}>
                  {link.label}
                </Link>
              ))}
              <Link className="guide-links__all" href="/resources/">
                View all resources
              </Link>
            </nav>
          </div>
        </section>
      ) : null}

      <ServiceCards title="Other services" currentSlug={service.slug} />

      <ContactSection
        defaultService={service.name}
        intro={`Tell us about your ${serviceLabel} project, and we’ll review the details for an obligation-free quote.`}
      />

      <CtaBand />
    </>
  );
}

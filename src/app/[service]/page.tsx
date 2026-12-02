import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactSection from "@/components/ContactSection";
import FeatureIcon, { type FeatureIconName } from "@/components/FeatureIcon";
import OpenTargetDetails from "@/components/OpenTargetDetails";
import PageBanner from "@/components/PageBanner";
import QuoteButton from "@/components/QuoteButton";
import { CtaBand } from "@/components/CtaBand";
import ServiceSections from "@/components/ServiceSections";
import {
  FaqAccordion,
  ProjectLinks,
  ServiceCards,
} from "@/components/sections";
import { bannerImages } from "@/content/pages";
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
import { blurProps } from "@/lib/lcp-blur";

type PageProps = {
  params: Promise<{ service: string }>;
};

/**
 * One icon per benefit, in the order `services.ts` lists them. Decorative:
 * the benefit's own words carry the meaning.
 */
const benefitIcons: Record<Service["slug"], readonly FeatureIconName[]> = {
  cladding: ["home", "shield", "layers", "clock"],
  render: ["search", "check", "layers", "ruler"],
  hebel: ["layers", "home", "shield", "clock"],
  walling: ["building", "hardhat", "ruler", "phone"],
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
  // The service photograph and the banner file are the same shot. The banner
  // keeps it; the intro underneath does not show it again.
  const introRepeatsBanner = samePhotograph(service.image, banner);
  const sections = service.sections ?? [];
  const faqsHeading = service.headings?.faqs ?? `${service.name} FAQs`;

  const intro = (
    <>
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
    </>
  );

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
      <OpenTargetDetails />
      <PageBanner
        title={service.bannerTitle}
        image={banner}
        imageAlt={introRepeatsBanner ? service.imageAlt : undefined}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
      />

      <section className="section" aria-labelledby="service-intro">
        {introRepeatsBanner ? (
          <div className="shell service-intro">{intro}</div>
        ) : (
          <div className="shell split">
            <div className="split__media">
              <Image
                src={service.image}
                alt={service.imageAlt}
                width={service.imageWidth}
                height={service.imageHeight}
                sizes="(max-width: 767px) 100vw, 560px"
                {...blurProps(service.image)}
              />
            </div>
            <div className="split__body">{intro}</div>
          </div>
        )}
      </section>

      <section
        className="section section--tint"
        aria-labelledby="service-detail"
      >
        <div className="shell">
          <h2 id="service-detail" className="stack-title">
            How we approach {serviceLabel}
          </h2>
          <p className="benefit-lead">{service.benefitsLead}</p>
          <ul className="benefit-tiles">
            {service.benefits.map((benefit, index) => (
              <li key={benefit}>
                <FeatureIcon
                  name={benefitIcons[service.slug][index] ?? "check"}
                  small
                />
                <span>{benefit}</span>
              </li>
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
        <section className="topic-stack" aria-labelledby="service-topics">
          <div className="shell">
            <h2 id="service-topics" className="stack-title">
              {service.name} in detail
            </h2>
            <div className="topic-grid">
              <ServiceSections sections={sections} collapsible />
            </div>
          </div>
        </section>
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

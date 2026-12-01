import Image from "next/image";
import Link from "next/link";
import type { PhotoTile } from "@/content/photo-sets";
import type { ProjectCard } from "@/content/projects";
import { services } from "@/content/services";
import { blurProps } from "@/lib/lcp-blur";

function serviceName(slug: ProjectCard["service"]) {
  return services.find((service) => service.slug === slug)?.name ?? slug;
}

/**
 * Project photographs as a mosaic: the first is the large feature tile and
 * the rest fill the grid beside it. Each tile is one link to its case study.
 */
export function ProjectMosaic({
  projects,
}: {
  projects: readonly ProjectCard[];
}) {
  return (
    <ul className="mosaic">
      {projects.map((project, index) => (
        <li key={project.slug} className="mosaic__item">
          <Link href={`/projects/${project.slug}/`} className="mosaic__link">
            <Image
              src={project.image}
              alt={project.alt}
              width={project.width}
              height={project.height}
              sizes={
                index === 0
                  ? "(max-width: 767px) 100vw, 50vw"
                  : "(max-width: 767px) 50vw, 25vw"
              }
              {...blurProps(project.image)}
            />
            <span className="mosaic__caption">
              <span className="mosaic__kicker">
                {serviceName(project.service)}
              </span>
              <span className="mosaic__title">{project.title}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** A grid of labelled photographs; a tile with an `href` is a link. */
export function PhotoGrid({
  tiles,
  layout = "grid",
  sizes = "(max-width: 767px) 50vw, 33vw",
}: {
  tiles: readonly PhotoTile[];
  /** `trio` sets one large photograph beside two stacked ones. */
  layout?: "grid" | "trio";
  sizes?: string;
}) {
  return (
    <ul className={`photo-grid photo-grid--${layout}`}>
      {tiles.map((tile) => {
        const image = (
          <Image
            src={tile.image}
            alt={tile.alt}
            width={tile.width}
            height={tile.height}
            sizes={sizes}
            {...blurProps(tile.image)}
          />
        );
        return (
          <li key={`${tile.image}-${tile.label}`} className="photo-grid__item">
            {tile.href ? (
              <Link href={tile.href} prefetch={false}>
                {image}
                <span className="photo-grid__label">{tile.label}</span>
              </Link>
            ) : (
              <figure>
                {image}
                <figcaption className="photo-grid__label">
                  {tile.label}
                </figcaption>
              </figure>
            )}
          </li>
        );
      })}
    </ul>
  );
}

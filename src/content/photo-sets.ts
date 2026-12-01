/**
 * Photo sets for the photo-led layout.
 *
 * The `finish-*` photographs are illustrative close-ups of the materials and
 * finishes the four services work with. None is presented as a completed
 * Elite Surface Group project: published work lives in `projects.ts`, and a
 * tile only links to a case study when it shows that case study's photograph.
 */
import type { Service } from "./services.ts";

export type PhotoTile = {
  image: string;
  alt: string;
  /** Short visible label under or over the photograph. */
  label: string;
  width: number;
  height: number;
  /** Where the tile leads, when it is a link. */
  href?: string;
};

const finish = {
  texturedRender: {
    image: "/images/v2/finish-textured-render.webp",
    alt: "Close view of a light textured render finish on the corner of a house wall",
    label: "Textured render",
    width: 1024,
    height: 768,
  },
  verticalCladding: {
    image: "/images/v2/finish-vertical-cladding.webp",
    alt: "Charcoal vertical cladding boards with a metal corner trim under a eucalypt",
    label: "Vertical cladding",
    width: 1024,
    height: 768,
  },
  hebelPanels: {
    image: "/images/v2/finish-hebel-panels.webp",
    alt: "Uncoated wall panels fixed to a steel frame on a building site",
    label: "Wall panels",
    width: 1024,
    height: 768,
  },
  steelStudWalling: {
    image: "/images/v2/finish-steel-stud-walling.webp",
    alt: "Steel stud wall framing inside a building, partly lined with sheets",
    label: "Steel stud walling",
    width: 1024,
    height: 768,
  },
  facade: {
    image: "/images/v2/finish-render-cladding-facade.webp",
    alt: "Two-storey house front with white rendered walls, dark upper cladding and timber-look battens",
    label: "Render with cladding",
    width: 1024,
    height: 768,
  },
  junction: {
    image: "/images/v2/finish-cladding-render-junction.webp",
    alt: "Dark horizontal cladding boards meeting a white rendered wall at a straight corner trim",
    label: "Cladding to render junction",
    width: 1024,
    height: 768,
  },
} as const satisfies Record<string, PhotoTile>;

/** Homepage strip: one tile per finish, each leading to its service page. */
export const finishGallery: readonly PhotoTile[] = [
  { ...finish.verticalCladding, href: "/cladding/" },
  { ...finish.texturedRender, href: "/render/" },
  { ...finish.hebelPanels, href: "/hebel/" },
  { ...finish.steelStudWalling, href: "/walling/" },
  { ...finish.junction, href: "/cladding/" },
  { ...finish.facade, href: "/render/" },
];

/**
 * Three photographs beside each service introduction. A set never includes
 * that service's own banner photograph, which the page already shows.
 */
export const serviceGallery: Record<Service["slug"], readonly PhotoTile[]> = {
  cladding: [finish.verticalCladding, finish.junction, finish.facade],
  render: [finish.texturedRender, finish.facade, finish.junction],
  hebel: [
    finish.hebelPanels,
    {
      image: "/images/v2/resource-hebel-boundary-walls-adelaide.webp",
      alt: "Boundary wall panels beside a house under construction, with plans on a trestle",
      label: "Boundary walls",
      width: 1536,
      height: 1024,
    },
    { ...finish.texturedRender, label: "Render coating" },
  ],
  walling: [
    finish.steelStudWalling,
    finish.hebelPanels,
    {
      image: "/images/v2/builders-plan-review.webp",
      alt: "Two people in site clothing reading elevation drawings in front of a house frame",
      label: "Drawings checked on site",
      width: 1600,
      height: 900,
    },
  ],
};

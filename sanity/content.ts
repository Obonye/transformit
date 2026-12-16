import { client } from "./client";
import defaults from "./defaults.json";

type Defaults = typeof defaults;
type WithImage<T> = T & { imageUrl?: string };
export type Logo = { src: string; alt: string };

export type SiteSettings = Defaults["siteSettings"] & {
  logoUrl?: string;
  contactModalImageUrl?: string;
};
export type PortfolioPage = Defaults["portfolioPage"] & {
  introImageUrl?: string;
  commsImageUrl?: string;
};
export type ValueHubPage = Defaults["valueHubPage"];
export type HomePage = Omit<Defaults["homePage"], "values" | "services"> & {
  heroImageUrl?: string;
  aboutImageUrl?: string;
  logos?: Logo[];
  values: WithImage<Defaults["homePage"]["values"][number]>[];
  services: WithImage<Defaults["homePage"]["services"][number]>[];
};

// Ask Sanity's image CDN for a resized, compressed copy of an image field.
const url = (field: string, width: number) =>
  `${field}.asset->url + "?auto=format&fit=max&w=${width}"`;

const SETTINGS_PROJECTION = `{
  ...,
  "logoUrl": ${url("logo", 256)},
  "contactModalImageUrl": ${url("contactModalImage", 800)}
}`;

const HOME_PROJECTION = `{
  ...,
  "heroImageUrl": ${url("heroImage", 2000)},
  "aboutImageUrl": ${url("aboutImage", 1400)},
  "logos": trustedLogos[defined(image.asset)]{
    "src": ${url("image", 400)},
    "alt": coalesce(name, "")
  },
  values[]{..., "imageUrl": ${url("image", 600)}},
  services[]{..., "imageUrl": ${url("image", 1100)}}
}`;

const PORTFOLIO_PROJECTION = `{
  ...,
  "introImageUrl": ${url("introImage", 900)},
  "commsImageUrl": ${url("commsImage", 1200)}
}`;

// Any field that is missing or empty in Sanity keeps the copy in defaults.json,
// so the site never renders blank if a document has not been published yet.
async function getDocument<T extends object>(
  id: keyof Defaults,
  projection = "",
): Promise<T> {
  const doc = await client.fetch<Record<string, unknown> | null>(
    `*[_id == $id][0]${projection}`,
    { id },
    { next: { revalidate: 3600 } },
  );
  const filled = Object.entries(doc ?? {}).filter(
    ([, value]) =>
      value !== null &&
      value !== "" &&
      !(Array.isArray(value) && value.length === 0),
  );

  return { ...defaults[id], ...Object.fromEntries(filled) } as T;
}

export const getSiteSettings = () =>
  getDocument<SiteSettings>("siteSettings", SETTINGS_PROJECTION);
export const getHomePage = () =>
  getDocument<HomePage>("homePage", HOME_PROJECTION);
export const getPortfolioPage = () =>
  getDocument<PortfolioPage>("portfolioPage", PORTFOLIO_PROJECTION);
export const getValueHubPage = () => getDocument<ValueHubPage>("valueHubPage");

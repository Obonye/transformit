import ValueCard from "./value_card";

import type { HomePage } from "@/sanity/content";

// Used when no image has been uploaded in Sanity.
const images: Record<string, string> = {
  target: "/Professional Woman at Work.jpeg",
  goal: "/Abstract Dynamic Silhouette.jpeg",
  success: "/Abstract Human Figures.jpeg",
};

function ValueProps({ content }: { content: HomePage }) {
  return (
    <section className="px-4 md:px-6 py-12" id="process">
      <div className="container mx-auto">
        <h1 className="text-4xl font-medium text-center mb-8 md:mb-12 text-custom-light-blue">
          {content.valuesHeading}
          <span className="text-custom-reddish-pink">.</span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {content.values.map((prop) => (
            <ValueCard
              key={prop._key}
              backgroundImage={prop.imageUrl ?? images[prop._key]}
              description={prop.description}
              title={prop.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ValueProps;

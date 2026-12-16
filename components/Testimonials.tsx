import React from "react";

import TestimonialCard from "../components/testimonial-card";
import type { HomePage } from "@/sanity/content";

function Testimonials({ content }: { content: HomePage }) {
  return (
    <section className="px-4 md:px-6 py-12 flex flex-col items-center">
      <div className="container mx-auto">
        <h2 className="text-4xl font-medium text-center mb-6 text-custom-light-blue">
          {content.testimonialsHeading}<span className="text-custom-reddish-pink">.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 place-content-center">
        {content.testimonials.map((testimonial) => (
          <div key={testimonial._key} className="w-full max-w-md">
            <TestimonialCard
              avatarUrl=""
              name={testimonial.name}
              role={testimonial.role}
              testimonial={testimonial.quote}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;

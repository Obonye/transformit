"use client";
import React, { useState } from "react";
import { Image } from "@heroui/image";
import { ChevronDown } from "lucide-react";
import type { HomePage } from "@/sanity/content";

// Used when no image has been uploaded in Sanity.
const images: Record<string, string> = {
  analytics: "/BA.png",
  infrastructure: "/infra.png",
  marketing: "/dm.png",
  governance: "/gov.png",
  skills: "/softk.png",
  records: "/records managment.png",
};

const Services2 = ({ content }: { content: HomePage }) => {
  const [selectedService, setSelectedService] = useState(0);
  const [expandedItem, setExpandedItem] = useState(0);

  const { services } = content;
  const selected = services[selectedService] ?? services[0];

  const handleAccordionClick = (index: number) => {
    setExpandedItem(expandedItem === index ? -1 : index);
    setSelectedService(index);
  };

  return (
    <section className="w-full py-16 px-8 " id="services2">
      <h2 className="text-4xl font-medium text-center mb-12 text-custom-light-blue">
        {content.servicesHeading}<span className="text-custom-reddish-pink">.</span>
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Image Section - UPDATED */}
        <div className="lg:col-span-6 w-full">
          <div className="relative">
            <Image
              alt={selected.title}
              className="w-[525px] h-[525px] object-cover rounded-lg shadow-lg transition-all duration-500 ease-in-out"
              src={selected.imageUrl ?? images[selected._key]}
              radius="lg"
            />
          </div>
        </div>

        {/* Accordion Section - UPDATED */}
        <div className="lg:col-span-6 w-full">
          {services.map((service, index) => (
            <div
              key={service._key}
              className="overflow-hidden border-b border-gray-600 last:border-b-0"
            >
              <button
                onClick={() => handleAccordionClick(index)}
                className="w-full px-6 py-4 text-left hover:bg-default transition-colors duration-200 flex items-center justify-between"
              >
                <div>
                  <h3 className="font-semibold text-lg">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {service.description}
                  </p>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${expandedItem === index ? "transform rotate-180" : ""
                    }`}
                />
              </button>
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${expandedItem === index ? "max-h-96" : "max-h-0"
                  }`}
              >
                <div className="px-6 py-4 border-t border-gray-200">
                  <p className="leading-relaxed text-gray-500">
                    {service.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services2;
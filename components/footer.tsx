"use client";
import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Linkedin,
  Instagram,
  ArrowUpCircle,
  FileText,
} from "lucide-react";

import type { SiteSettings } from "@/sanity/content";

const Footer = ({ settings }: { settings: SiteSettings }) => {
  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-custom-light-blue">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="font-bold">{settings.name}</h3>
            <p>{settings.description}</p>
            <div className="flex space-x-4">
              {settings.facebook && (
                <a
                  aria-label="Facebook"
                  className="hover:text-custom-dark-blue"
                  href={settings.facebook}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              )}
              {settings.linkedin && (
                <a
                  aria-label="LinkedIn"
                  className="hover:text-custom-dark-blue"
                  href={settings.linkedin}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {settings.instagram && (
                <a
                  aria-label="Instagram"
                  className="hover:text-custom-dark-blue"
                  href={settings.instagram}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">{settings.quickLinksHeading}</h4>
            <ul className="space-y-2">
              {settings.navItems.map((item, index) => (
                <li key={index}>
                  <a className="hover:text-custom-dark-blue" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold">{settings.resourcesHeading}</h4>
            <ul className="space-y-2">
              {settings.resourceLinks.map((item) => (
                <li key={item.label}>
                  <a
                    className="hover:text-custom-dark-blue flex items-center space-x-2"
                    href={item.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <FileText className="w-4 h-4" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold">{settings.contactHeading}</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>{settings.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>{settings.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>{settings.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center">
          <p>
            &copy; {new Date().getFullYear()} {settings.name}. All rights
            reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a className="hover:text-custom-dark-blue" href="/privacy">
              Privacy Policy
            </a>
            <a className="hover:text-custom-dark-blue" href="/terms">
              Terms of Service
            </a>
            <button
              aria-label="Scroll to top"
              className="hover:text-custom-dark-blue flex items-center space-x-1"
              onClick={scrollToTop}
            >
              <ArrowUpCircle className="w-4 h-4" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

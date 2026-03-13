import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com', ariaLabel: 'Visit Aarner on Twitter' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com', ariaLabel: 'Visit Aarner on LinkedIn' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com', ariaLabel: 'Visit Aarner on Instagram' },
    { name: 'Email', icon: Mail, url: 'mailto:contact@aarner.com', ariaLabel: 'Send email to Aarner' }
  ];

  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand and Copyright */}
          <div className="text-center md:text-left">
            <span className="text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Aarner
            </span>
            <p className="text-sm text-primary-foreground/80 mt-2">
              © {currentYear} Aarner. All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all duration-200 hover:scale-110 active:scale-[0.98]"
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-6 text-sm">
            <Link
              to="/privacy"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200 underline hover:no-underline"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200 underline hover:no-underline"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
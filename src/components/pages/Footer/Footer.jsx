import React from "react";
import {
  FaMailBulk,
  FaPhoneAlt,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
  FaMapMarkerAlt,
} from "react-icons/fa";

import Container from "../../Layouts/Container/Container.jsx";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Lawyee Apparel
            </h2>

            <p className="text-gray-400 leading-relaxed">
              Leading apparel manufacturer and exporter from Bangladesh,
              delivering premium-quality knitwear, woven garments, and custom
              clothing solutions to global brands with a commitment to quality,
              compliance, and sustainability.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-700 rounded-full flex items-center justify-center hover:bg-indigo-600 transition"
              >
                <FaFacebookF className="text-white" />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-700 rounded-full flex items-center justify-center hover:bg-indigo-600 transition"
              >
                <FaTwitter className="text-white" />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-700 rounded-full flex items-center justify-center hover:bg-indigo-600 transition"
              >
                <FaLinkedinIn className="text-white" />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-700 rounded-full flex items-center justify-center hover:bg-indigo-600 transition"
              >
                <FaInstagram className="text-white" />
              </a>

              <a
                href="https://wa.me/8801715113004"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-700 rounded-full flex items-center justify-center hover:bg-green-600 transition"
              >
                <FaWhatsapp className="text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <a href="/" className="hover:text-white transition">
                  Home
                </a>
              </li>

              <li>
                <a href="/about" className="hover:text-white transition">
                  About Us
                </a>
              </li>

              <li>
                <a href="/products" className="hover:text-white transition">
                  Products
                </a>
              </li>

              <li>
                <a href="/manufacturing" className="hover:text-white transition">
                  Manufacturing
                </a>
              </li>

              <li>
                <a href="/quality-control" className="hover:text-white transition">
                  Quality Control
                </a>
              </li>

              <li>
                <a href="/contact" className="hover:text-white transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Product Categories
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>T-Shirts</li>
              <li>Polo Shirts</li>
              <li>Hoodies & Sweatshirts</li>
              <li>Casual Shirts</li>
              <li>Jackets</li>
              <li>Sportswear</li>
              <li>Kids Wear</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Contact Information
            </h3>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt
                  className="text-indigo-500 mt-1"
                  size={18}
                />
                <span>
                  House #42, Road #3/A, Dhanmondi R/A,
                  Dhaka-1209, Bangladesh
                </span>
              </li>

              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-indigo-500" size={14} />
                <a
                  href="tel:+8801715113004"
                  className="hover:text-white transition"
                >
                  +880 1715 113004
                </a>
              </li>

              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-green-500" size={18} />
                <a
                  href="https://wa.me/8801715113004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  WhatsApp Us +880 1715 113004
                </a>
              </li>

              <li className="flex items-center gap-3">
                <FaMailBulk className="text-indigo-500" size={16} />
                <a
                  href="mailto:info@lawyeeapparel.com"
                  className="hover:text-white transition"
                >
                  info@lawyeeapparel.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="border-t border-gray-700 mt-10 pt-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-white mb-3">
              Compliance & Certifications
            </h3>

            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              <span>BSCI</span>
              <span>SEDEX</span>
              <span>OEKO-TEX</span>
              <span>ISO Certified</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} Lawyee Apparel. All Rights Reserved.
          </p>

          <p className="mt-2">
            Manufacturer & Exporter of Quality Garments from Bangladesh.
          </p>

          <a
            href="https://lawyeeapparel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 hover:text-white transition"
          >
            www.lawyeeapparel.com
          </a>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
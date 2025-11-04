import { Link } from "react-router-dom";
import {
  Leaf,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-emerald-900 via-green-900 to-teal-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, white 2%, transparent 0%), radial-gradient(circle at 75px 75px, white 2%, transparent 0%)`,
          backgroundSize: '100px 100px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 backdrop-blur-sm border border-emerald-500/20">
                <img
                  className="h-10 w-10 object-contain filter brightness-0 invert"
                  src="logo.png"
                  alt="Byooteas Life"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent">
                  Byooteas Life
                </span>
                <span className="text-xs text-emerald-300/80">(OPC) Pvt. Ltd</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></div>
                <p className="text-emerald-200 font-medium text-sm">
                  Jharkhand's 1st Direct Selling Company
                </p>
              </div>
              <p className="text-emerald-100/80 text-sm leading-relaxed">
                Committed to providing world-class Ayurvedic wellness products and 
                an unmatched compensation plan that empowers entrepreneurs.
              </p>
            </div>

            {/* Trust Badge */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm">
              <Leaf className="h-5 w-5 text-emerald-400" />
              <span className="text-xs text-emerald-200">Certified Ayurvedic Products</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-emerald-300 relative inline-block">
              Quick Links
              <div className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"></div>
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Our Services", path: "/services" },
                { name: "Products", path: "/products" },
                { name: "Join Now", path: "/join" },
                { name: "DS Search", path: "/ds-search" },
                { name: "DE List", path: "/de-list" },
                { name: "Legal Certificates", path: "/legals" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 text-sm text-emerald-100/80 hover:text-emerald-50 transition-all duration-300 hover:translate-x-1"
                  >
                    <ArrowRight className="h-3 w-3 text-emerald-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0" />
                    <span className="border-b border-transparent group-hover:border-emerald-400 transition-all duration-300">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-emerald-300 relative inline-block">
              Contact Us
              <div className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"></div>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 group-hover:bg-emerald-500/30 transition-all duration-300">
                  <MapPin className="h-4 w-4 text-emerald-400" />
                </div>
                <span className="text-sm text-emerald-100/80 pt-1.5">Jharkhand, India</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 group-hover:bg-emerald-500/30 transition-all duration-300">
                  <Phone className="h-4 w-4 text-emerald-400" />
                </div>
                <a 
                  href="tel:+911234567890" 
                  className="text-sm text-emerald-100/80 hover:text-emerald-50 transition-colors duration-300 pt-1.5"
                >
                  +91 123 456 7890
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 group-hover:bg-emerald-500/30 transition-all duration-300">
                  <Mail className="h-4 w-4 text-emerald-400" />
                </div>
                <a 
                  href="mailto:info@byooteaslife.com" 
                  className="text-sm text-emerald-100/80 hover:text-emerald-50 transition-colors duration-300 pt-1.5"
                >
                  info@byooteaslife.com
                </a>
              </li>
            </ul>

            {/* Business Hours */}
            <div className="mt-6 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
              <h4 className="text-sm font-semibold text-emerald-300 mb-2">Business Hours</h4>
              <p className="text-xs text-emerald-100/70">Mon - Sat: 9:00 AM - 6:00 PM</p>
              <p className="text-xs text-emerald-100/70">Sunday: Closed</p>
            </div>
          </div>

          {/* Social Media & Newsletter */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-6 text-emerald-300 relative inline-block">
                Follow Us
                <div className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"></div>
              </h3>
              <div className="flex gap-3">
                {[
                  { icon: Facebook, label: "Facebook" },
                  { icon: Twitter, label: "Twitter" },
                  { icon: Instagram, label: "Instagram" },
                  { icon: Linkedin, label: "LinkedIn" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    className="group flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 backdrop-blur-sm border border-emerald-500/20 hover:bg-gradient-to-br hover:from-emerald-500 hover:to-teal-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/20"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5 text-emerald-400 group-hover:text-white transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 backdrop-blur-sm">
              <h4 className="text-sm font-semibold text-emerald-300 mb-3">Newsletter</h4>
              <p className="text-xs text-emerald-100/70 mb-3">
                Subscribe to get updates on new products and offers.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 text-sm rounded-lg bg-white/10 border border-emerald-500/20 text-white placeholder-emerald-200/50 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
                />
                <button className="px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-medium hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-emerald-500/25">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-emerald-500/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-emerald-200/80 text-sm">
              <Leaf className="h-4 w-4 text-emerald-400" />
              <p>
                © {currentYear} Byooteas Life (OPC) Pvt. Ltd. All rights reserved.
              </p>
            </div>
            
            <div className="flex gap-6 text-sm">
              <Link
                to="/privacy"
                className="text-emerald-200/70 hover:text-emerald-50 transition-colors duration-300 relative group"
              >
                Privacy Policy
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                to="/terms"
                className="text-emerald-200/70 hover:text-emerald-50 transition-colors duration-300 relative group"
              >
                Terms & Conditions
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import logo from "../assets/logo4.png";
import { FaInstagram, FaLinkedin, FaFacebook, FaGithub, } from "react-icons/fa";
import { motion } from "framer-motion";

export const Navbar = () => {
  return (
    <nav className="relative z-20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex-shrink-0">
          <img
            src={logo}
            alt="logo"
            className="w-28 h-16 object-cover rounded-md hover:scale-105 transition duration-300 ease-in-out"
          />
        </div>

        <div className="hidden md:flex gap-8 ml-auto mr-10 font-inter text-neutral-800">
          {["Projects", "Experience", "Education", "Contact"].map((name) => (
            <a key={name} href={`#${name.toLowerCase()}`} className="py-3 hover:text-blue-600 transition">{name}</a>
          ))}
        </div>

        {/* Socials */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 text-lg">
          {/* Social Buttons */}
          {[
            {
              label: "Facebook",
              icon: <FaFacebook />,
              link: "https://www.facebook.com/sachin.karki.3344",
            },
            {
              label: "GitHub",
              icon: <FaGithub />,
              link: "https://github.com/Sachin455",
            },
            {
              label: "Instagram",
              icon: <FaInstagram />,
              link: "https://www.instagram.com/sachinkarki_19/",
            },
            {
              label: "LinkedIn",
              icon: <FaLinkedin />,
              link: "https://www.linkedin.com/in/sachin-karki-772369159/",
            },
          ].map(({ icon, link, label }, idx) => (
            <motion.a
              key={idx}
              href={link}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-md bg-white/30 hover:bg-white/40 shadow-sm text-neutral-700 hover:text-blue-600 transition"
            >
              {icon}
            </motion.a>
          ))}

        </div>
      </div>
    </nav>
  );
};

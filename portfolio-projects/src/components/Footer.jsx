import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#111827] border-t border-[#1f1641] text-white py-8 mt-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Logo */}
          <div>
            <h2 className="text-2xl font-bold">
              Monali <span className="text-cyan-400">Maindad</span>
            </h2>
            <p className="text-gray-400 text-sm">
              Python Full Stack Developer
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5">
            <a
              href="https://www.linkedin.com/in/monali-maindad-859744222/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaLinkedin/>
            </a>

            <a
              href="https://github.com/Monali-19"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="mailto:monalimaindad0@gmail.com"
              className="hover:text-cyan-400 transition"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 pt-4 text-center text-gray-400 text-sm">
          © 2026 Monali Maindad. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
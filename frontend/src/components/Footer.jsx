import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#000] border-t border-[#424245]/30">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <Link to="/" className="text-[#86868b] hover:text-[#f5f5f7] transition-colors">
              Home
            </Link>
            <Link to="/projects" className="text-[#86868b] hover:text-[#f5f5f7] transition-colors">
              Projects
            </Link>
            <Link to="/blog" className="text-[#86868b] hover:text-[#f5f5f7] transition-colors">
              Blog
            </Link>
            <Link to="/contact" className="text-[#86868b] hover:text-[#f5f5f7] transition-colors">
              Contact
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-sm text-[#86868b]">
            {currentYear} Portfolio
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

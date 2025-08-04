import { useState } from "react";

const WenzoLogo = ({ className = "", onClick }: { className?: string; onClick?: () => void }) => {
  return (
    <img 
      src="https://cdn.prod.website-files.com/64f726804adf9e5a7ea7a617/688d336ca98c3b9e33132017_logowenzo.png" 
      alt="Wenzo Technologies"
      className={className}
      onClick={onClick}
      onError={(e) => {
        // Fallback if the image fails to load
        const target = e.currentTarget;
        target.style.display = 'none';
        const fallback = document.createElement('span');
        fallback.textContent = 'WENZO';
        fallback.className = 'text-white font-bold text-xl';
        target.parentElement?.appendChild(fallback);
      }}
    />
  );
};

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLinkClick = (href: string) => {
    closeMobileMenu();
    if (href.startsWith('#')) {
      // Small delay to allow mobile menu to close first
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center" onClick={closeMobileMenu}>
              <WenzoLogo className="h-12 sm:h-14 w-auto object-contain" onClick={closeMobileMenu} />
            </a>
          </div>
          
          {/* Desktop Navigation */}
          <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center space-x-6 lg:space-x-8">
            <a 
              href="#studio" 
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#studio');
              }}
              className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base"
            >
              Studio Model
            </a>
            <a href="/careers" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">Careers</a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-3 sm:space-x-4">
            <a 
              href="https://tally.so/r/wbQ1Y1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base"
            >
              Message us
            </a>
            <a 
              href="https://tally.so/r/wbQ1Y1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              <span className="text-white text-xs sm:text-sm">→</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden flex flex-col space-y-1 p-2"
            aria-label="Toggle mobile menu"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10">
            <div className="flex flex-col space-y-4 pt-4">
              <a 
                href="#studio" 
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#studio');
                }}
                className="text-gray-300 hover:text-white transition-colors text-base py-2"
              >
                Studio Model
              </a>
              <a 
                href="/careers" 
                onClick={closeMobileMenu}
                className="text-gray-300 hover:text-white transition-colors text-base py-2"
              >
                Careers
              </a>
              <a 
                href="https://tally.so/r/wbQ1Y1" 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                className="text-gray-300 hover:text-white transition-colors text-base py-2"
              >
                Message us
              </a>
              <a 
                href="https://tally.so/r/wbQ1Y1" 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-lg text-center font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                Get Started
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Moon, Sun, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for dynamic header styling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initialize theme
  useEffect(() => {
    // Default to dark theme unless explicitly saved as light
    if (localStorage.theme === 'light') {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDarkMode(true);
    }
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Work', path: '/work' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
  ];

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 dark:bg-[#050505]/90 backdrop-blur-2xl border-b border-gray-200 dark:border-white/5 py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-[90rem] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <Link to="/" className="flex-shrink-0 flex items-center cursor-pointer group">
            <span className="text-3xl md:text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-rose-500 transition-all duration-300">
              OmniStack
            </span>
            <span className="text-orange-500 text-3xl md:text-4xl font-black ml-1 group-hover:animate-pulse">.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10 bg-white/50 dark:bg-white/5 px-8 py-3.5 rounded-full border border-gray-200 dark:border-white/10 backdrop-blur-md">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path}
                className="text-gray-700 hover:text-orange-500 dark:text-gray-300 dark:hover:text-white transition-colors duration-300 text-base font-bold tracking-wide"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions: Theme Toggle & CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <button 
              onClick={toggleTheme} 
              className="p-3 rounded-full bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10 hover:text-orange-500 transition-all"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
            </button>
            <Link 
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-base hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]"
            >
              Start a Project
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
            <button 
              onClick={toggleTheme} 
              className="p-2.5 rounded-full bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:text-orange-500 transition-colors"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-full bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white focus:outline-none hover:text-orange-500 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white dark:bg-[#050505] border-b border-gray-200 dark:border-white/10 shadow-2xl py-6 px-6">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-black text-gray-900 dark:text-white hover:text-orange-500 dark:hover:text-orange-500 transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-6 mt-4 border-t border-gray-200 dark:border-white/10">
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex justify-center w-full px-8 py-4 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-lg shadow-[0_0_20px_rgba(249,115,22,0.3)]"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
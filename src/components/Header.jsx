import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search, Menu, X, ChevronDown, Moon, Sun, ArrowRight,
  ExternalLink, Sparkles, Layers, Briefcase, Box, Phone, Mail, MessageSquare
} from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { projectsData } from '../data/projectsData';
import { productsData } from '../data/productsData';

const Header = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const searchContainerRef = useRef(null);
  const dropdownRef = useRef(null);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Default to Dark Theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  }, []);

  // Theme toggle
  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  // Close dropdowns & drawer on route change
  useEffect(() => {
    setIsDrawerOpen(false);
    setActiveDropdown(null);
    setIsSearchOpen(false);
    setSearchQuery('');
  }, [location.pathname]);

  // Click outside listener for search & dropdowns
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Live search filtering across Services, Projects, Products
  const searchResults = searchQuery.trim().length > 1 ? [
    ...servicesData
      .filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()) || s.shortDesc?.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, 3)
      .map(s => ({ type: 'Service', title: s.title, path: `/services/${s.id}`, desc: s.shortDesc })),
    ...projectsData
      .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.shortDescription?.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, 3)
      .map(p => ({ type: 'Case Study', title: p.name, path: `/work/${p.id}`, desc: p.shortDescription })),
    ...productsData
      .filter(pr => pr.name.toLowerCase().includes(searchQuery.toLowerCase()) || pr.shortDescription?.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, 2)
      .map(pr => ({ type: 'Product', title: pr.name, path: `/products/${pr.id}`, desc: pr.shortDescription })),
  ] : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      navigate(searchResults[0].path);
      setIsSearchOpen(false);
      setSearchQuery('');
    } else if (searchQuery.trim()) {
      navigate(`/services`);
      setIsSearchOpen(false);
    }
  };

  return (
    <>
      {/* ========================================================= */}
      {/* SEGMENTED FLOATING CAPSULE NAVBAR MATCHING REFERENCE */}
      {/* ========================================================= */}
      <header className="fixed top-0 left-0 right-0 z-50 pt-2.5 sm:pt-4 pointer-events-none transition-all duration-300">
        <div className="max-w-[90rem] mx-auto px-3 sm:px-6 lg:px-8 xl:px-12">
          <div className="pointer-events-auto flex items-center justify-between gap-2 sm:gap-3">

            {/* ========================================================= */}
            {/* SEGMENT 1: LOGO CAPSULE (With Right Emerald Glowing Arc) */}
            {/* ========================================================= */}
            <div className="relative shrink-0 flex items-center h-12 sm:h-16 px-3.5 sm:px-7 rounded-full bg-[#0A1628]/95 dark:bg-[#070D18]/95 backdrop-blur-xl border border-slate-700/60 dark:border-slate-800 shadow-xl shadow-slate-950/20 group select-none">

              {/* Luminous Emerald Glowing Arc on the Right Rounded Cap matching reference */}
              <div className="absolute top-0 right-0 bottom-0 w-7 pointer-events-none rounded-r-full border-r-2 border-t-2 border-b-2 border-[#10B981] shadow-[3px_0_14px_rgba(16,185,129,0.7)]" />

              <Link
                to="/"
                className="flex items-center gap-2 cursor-pointer"
                aria-label="Hiritech Home"
              >
                {/* Hiritech Geometric H Icon */}
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-tr from-[#009B72] to-[#10B981] flex items-center justify-center text-white shadow-sm shadow-emerald-500/30 group-hover:scale-105 transition-transform shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none">
                    <rect x="4" y="4" width="3.5" height="16" rx="1.75" fill="currentColor" />
                    <rect x="16.5" y="4" width="3.5" height="16" rx="1.75" fill="currentColor" />
                    <path d="M7.5 11.25L16.5 9.25V13.25L7.5 15.25V11.25Z" fill="currentColor" />
                  </svg>
                </div>

                {/* Brand Name */}
                <span className="text-lg sm:text-2xl font-extrabold tracking-tight text-white transition-colors duration-200">
                  Hiri<span className="text-[#10B981]">tech.</span>
                </span>
              </Link>
            </div>

            {/* ========================================================= */}
            {/* SEGMENT 2: NAV + SEARCH + CIRCULAR MENU CAPSULE */}
            {/* ========================================================= */}
            <div
              ref={dropdownRef}
              className="relative flex-1 flex items-center justify-between h-12 sm:h-16 pl-4 sm:pl-8 pr-2 sm:pr-2.5 rounded-full bg-[#0A1628]/95 dark:bg-[#070D18]/95 backdrop-blur-xl border border-slate-700/60 dark:border-slate-800 shadow-xl shadow-slate-950/20"
            >
              {/* Luminous Emerald Glowing Arc on the Left Rounded Cap matching reference */}
              <div className="absolute top-0 left-0 bottom-0 w-7 pointer-events-none rounded-l-full border-l-2 border-t-2 border-b-2 border-[#10B981] shadow-[-3px_0_14px_rgba(16,185,129,0.7)]" />

              {/* DESKTOP NAVIGATION LINKS WITH CARET (▾) DROPDOWNS */}
              <nav className="hidden lg:flex items-center gap-1 xl:gap-2.5" aria-label="Main Navigation">

                {/* Home */}
                <Link
                  to="/"
                  className={`px-3 py-1.5 text-sm font-semibold rounded-full transition-colors ${location.pathname === '/' ? 'text-[#10B981] font-bold' : 'text-slate-200 hover:text-white'
                    }`}
                >
                  Home
                </Link>

                {/* Service ▾ Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setActiveDropdown('services')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === 'services' ? null : 'services')}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 text-sm font-semibold rounded-full transition-colors cursor-pointer ${location.pathname.startsWith('/services') ? 'text-[#10B981] font-bold' : 'text-slate-200 hover:text-white'
                      }`}
                  >
                    <span>Services</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'services' ? 'rotate-180 text-[#10B981]' : 'text-slate-400'}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {activeDropdown === 'services' && (
                    <div className="absolute top-full left-0 mt-3 w-80 rounded-2xl bg-[#0B1528] border border-slate-700/80 shadow-2xl p-3 z-50">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1.5 mb-1 border-b border-slate-800">
                        Engineering Services
                      </div>
                      <div className="space-y-1">
                        {servicesData.slice(0, 5).map((svc) => (
                          <Link
                            key={svc.id}
                            to={`/services/${svc.id}`}
                            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 hover:text-white hover:bg-slate-800/80 transition-colors group"
                          >
                            <span className="group-hover:text-[#10B981] transition-colors">{svc.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-[#10B981]" />
                          </Link>
                        ))}
                      </div>
                      <div className="pt-2 mt-2 border-t border-slate-800">
                        <Link
                          to="/services"
                          className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#10B981] hover:text-emerald-300 py-1"
                        >
                          <span>Explore All 8 Capabilities</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Work ▾ Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setActiveDropdown('work')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === 'work' ? null : 'work')}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 text-sm font-semibold rounded-full transition-colors cursor-pointer ${location.pathname.startsWith('/work') ? 'text-[#10B981] font-bold' : 'text-slate-200 hover:text-white'
                      }`}
                  >
                    <span>Work</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'work' ? 'rotate-180 text-[#10B981]' : 'text-slate-400'}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {activeDropdown === 'work' && (
                    <div className="absolute top-full left-0 mt-3 w-80 rounded-2xl bg-[#0B1528] border border-slate-700/80 shadow-2xl p-3 z-50">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1.5 mb-1 border-b border-slate-800">
                        Selected Case Studies
                      </div>
                      <div className="space-y-1">
                        {projectsData.slice(0, 4).map((proj) => (
                          <Link
                            key={proj.id}
                            to={`/work/${proj.id}`}
                            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 hover:text-white hover:bg-slate-800/80 transition-colors group"
                          >
                            <div>
                              <div className="group-hover:text-[#10B981] transition-colors">{proj.name}</div>
                              <div className="text-[10px] text-slate-500 font-normal">{proj.category}</div>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-[#10B981]" />
                          </Link>
                        ))}
                      </div>
                      <div className="pt-2 mt-2 border-t border-slate-800">
                        <Link
                          to="/work"
                          className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#10B981] hover:text-emerald-300 py-1"
                        >
                          <span>View Complete Portfolio</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Products ▾ Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setActiveDropdown('products')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === 'products' ? null : 'products')}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 text-sm font-semibold rounded-full transition-colors cursor-pointer ${location.pathname.startsWith('/products') ? 'text-[#10B981] font-bold' : 'text-slate-200 hover:text-white'
                      }`}
                  >
                    <span>Products</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'products' ? 'rotate-180 text-[#10B981]' : 'text-slate-400'}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {activeDropdown === 'products' && (
                    <div className="absolute top-full left-0 mt-3 w-80 rounded-2xl bg-[#0B1528] border border-slate-700/80 shadow-2xl p-3 z-50">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1.5 mb-1 border-b border-slate-800">
                        Proprietary SaaS
                      </div>
                      <div className="space-y-1">
                        {productsData.map((prod) => (
                          <Link
                            key={prod.id}
                            to={`/products/${prod.id}`}
                            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 hover:text-white hover:bg-slate-800/80 transition-colors group"
                          >
                            <div>
                              <div className="group-hover:text-[#10B981] transition-colors">{prod.name}</div>
                              <div className="text-[10px] text-slate-500 font-normal">{prod.tagline}</div>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-[#10B981]" />
                          </Link>
                        ))}
                      </div>
                      <div className="pt-2 mt-2 border-t border-slate-800">
                        <Link
                          to="/products"
                          className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#10B981] hover:text-emerald-300 py-1"
                        >
                          <span>Explore All Software Products</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* About */}
                <Link
                  to="/about"
                  className={`px-3 py-1.5 text-sm font-semibold rounded-full transition-colors ${location.pathname === '/about' ? 'text-[#10B981] font-bold' : 'text-slate-200 hover:text-white'
                    }`}
                >
                  About
                </Link>

                {/* Contact Us */}
                <Link
                  to="/contact"
                  className={`px-3 py-1.5 text-sm font-semibold rounded-full transition-colors ${location.pathname === '/contact' ? 'text-[#10B981] font-bold' : 'text-slate-200 hover:text-white'
                    }`}
                >
                  Contact Us
                </Link>

              </nav>

              {/* RIGHT ACTIONS: WHITE PILL SEARCH BAR (HIDDEN ON MOBILE) + CIRCULAR MENU BUTTON */}
              <div className="flex items-center gap-2 sm:gap-3 ml-auto lg:ml-0">

                {/* ========================================================= */}
                {/* WHITE PILL SEARCH BAR (HIDDEN ON MOBILE SCREENS) */}
                {/* ========================================================= */}
                <div ref={searchContainerRef} className="relative hidden md:block">
                  <form
                    onSubmit={handleSearchSubmit}
                    className="flex items-center bg-white rounded-full pl-3.5 sm:pl-4 pr-1 sm:pr-1.5 py-1 sm:py-1.5 shadow-md shadow-black/10 w-36 sm:w-44 md:w-52 lg:w-56 xl:w-64 transition-all focus-within:ring-2 focus-within:ring-[#10B981]"
                  >
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setIsSearchOpen(true);
                      }}
                      onFocus={() => setIsSearchOpen(true)}
                      placeholder="Search Here..."
                      aria-label="Search Hiritech platforms and services"
                      className="w-full text-xs sm:text-[13px] font-medium text-slate-800 placeholder-slate-400 bg-transparent outline-none border-none"
                    />

                    {/* Clear Button */}
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setIsSearchOpen(false);
                        }}
                        className="p-1 text-slate-400 hover:text-slate-600 mr-1"
                        aria-label="Clear search"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {/* Circular Emerald Search Button matching reference */}
                    <button
                      type="submit"
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] hover:from-[#058562] hover:to-[#059669] text-white flex items-center justify-center shrink-0 cursor-pointer shadow-xs hover:scale-105 transition-transform"
                      aria-label="Execute search"
                    >
                      <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                    </button>
                  </form>

                  {/* Live Search Results Dropdown */}
                  {isSearchOpen && searchQuery.trim().length > 1 && (
                    <div className="absolute top-full right-0 mt-3 w-72 sm:w-80 rounded-2xl bg-[#0B1528] border border-slate-700 shadow-2xl p-3 z-50">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1 mb-1 border-b border-slate-800">
                        Search Results ({searchResults.length})
                      </div>

                      {searchResults.length > 0 ? (
                        <div className="space-y-1 max-h-64 overflow-y-auto">
                          {searchResults.map((item, idx) => (
                            <Link
                              key={idx}
                              to={item.path}
                              onClick={() => {
                                setIsSearchOpen(false);
                                setSearchQuery('');
                              }}
                              className="block px-3 py-2 rounded-xl text-left hover:bg-slate-800/80 transition-colors group"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#10B981] transition-colors truncate">
                                  {item.title}
                                </span>
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 ml-2 shrink-0">
                                  {item.type}
                                </span>
                              </div>
                              {item.desc && (
                                <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                                  {item.desc}
                                </p>
                              )}
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <div className="py-4 text-center text-xs text-slate-400">
                          No matching services or case studies found.
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* ========================================================= */}
                {/* CIRCULAR EMERALD MENU BUTTON MATCHING REFERENCE */}
                {/* ========================================================= */}
                <button
                  onClick={() => setIsDrawerOpen(true)}
                  className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] hover:from-[#058562] hover:to-[#059669] flex items-center justify-center text-white shadow-md shadow-emerald-500/30 cursor-pointer hover:scale-105 active:scale-95 transition-all shrink-0"
                  aria-label="Open Navigation Drawer"
                  title="Menu & Controls"
                >
                  <Menu className="w-4 h-4 sm:w-5.5 sm:h-5.5 stroke-[2.5]" />
                </button>

              </div>

            </div>

          </div>
        </div>
      </header>

      {/* ========================================================= */}
      {/* SLIDE-OVER DRAWER MENU TRIGGERED BY CIRCULAR MENU BUTTON */}
      {/* ========================================================= */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsDrawerOpen(false)}
          />

          {/* Drawer container */}
          <div className="relative w-full max-w-sm sm:max-w-md h-full bg-[#070B12] border-l border-slate-800 shadow-2xl p-6 sm:p-8 flex flex-col justify-between overflow-y-auto z-10">

            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <Link to="/" onClick={() => setIsDrawerOpen(false)} className="flex items-center gap-2 select-none">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#009B72] to-[#10B981] flex items-center justify-center text-white shadow-sm">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                  </div>
                  <span className="text-xl font-extrabold text-white">
                    Omni<span className="text-[#10B981]">Stack.</span>
                  </span>
                </Link>

                <div className="flex items-center gap-2">
                  {/* Theme Switcher Toggle */}
                  <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700/80 cursor-pointer"
                    aria-label="Toggle Theme"
                    title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  >
                    {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                  </button>

                  {/* Close Drawer Button */}
                  <button
                    onClick={() => setIsDrawerOpen(false)}
                    className="p-2 rounded-full bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700/80 cursor-pointer"
                    aria-label="Close Drawer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Navigation Items */}
              <div className="py-6 space-y-2">
                {[
                  { name: 'Home', path: '/', icon: <Sparkles className="w-4 h-4 text-[#10B981]" /> },
                  { name: 'Services & Capabilities', path: '/services', icon: <Layers className="w-4 h-4 text-[#10B981]" /> },
                  { name: 'Work & Case Studies', path: '/work', icon: <Briefcase className="w-4 h-4 text-[#10B981]" /> },
                  { name: 'Proprietary Products', path: '/products', icon: <Box className="w-4 h-4 text-[#10B981]" /> },
                  { name: 'About Hiritech', path: '/about', icon: <Sparkles className="w-4 h-4 text-[#10B981]" /> },
                  { name: 'Contact & Consultation', path: '/contact', icon: <MessageSquare className="w-4 h-4 text-[#10B981]" /> },
                ].map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsDrawerOpen(false)}
                    className={`flex items-center justify-between p-3.5 rounded-2xl transition-all ${location.pathname === item.path
                      ? 'bg-emerald-950/50 text-[#10B981] font-bold border border-emerald-800/60'
                      : 'text-slate-300 hover:text-white hover:bg-slate-850'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span className="text-sm font-semibold">{item.name}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 opacity-50" />
                  </Link>
                ))}
              </div>

              {/* Direct Support & Contacts */}
              <div className="pt-4 pb-2 border-t border-slate-800 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Direct Engineering Connect
                </div>

                <a
                  href="mailto:contact@hiritech.dev"
                  className="flex items-center gap-3 text-xs text-slate-300 hover:text-[#10B981] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#10B981]" />
                  <span>contact@hiritech.dev</span>
                </a>

                <a
                  href="https://wa.me/916262633304"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-xs text-slate-300 hover:text-[#10B981] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#10B981]" />
                  <span>+91 62626 33304 (WhatsApp Support)</span>
                </a>
              </div>
            </div>

            {/* Drawer Bottom CTA */}
            <div className="pt-6 border-t border-slate-800">
              <Link
                to="/contact"
                onClick={() => setIsDrawerOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] hover:from-[#058562] hover:to-[#059669] text-white font-bold text-sm shadow-[0_10px_25px_-5px_rgba(0,155,114,0.4)] transition-all"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Header;
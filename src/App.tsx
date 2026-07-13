import { useState, useEffect, useRef, FormEvent } from "react";
import {
  Code2,
  Palette,
  Smartphone,
  Github,
  Linkedin,
  Instagram,
  Twitter,
  Download,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
  ChevronRight,
  Send,
  CheckCircle,
} from "lucide-react";
import { navLinks, services, testimonials } from "./data";
import { Service } from "./types";
import TypingEffect from "./components/TypingEffect";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedAbout, setExpandedAbout] = useState(false);
  const [activeServiceModal, setActiveServiceModal] = useState<Service | null>(null);

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Setup scroll listener for active section highlighting
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // Trigger when section occupies the main viewing zone
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    const sections = ["home", "about", "services", "testimonial", "contact"];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  // Handle contact form submission
  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;

    // Simulate form submission
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  // Helper to map icon name to Lucide Component
  const renderServiceIcon = (iconName: string) => {
    const props = { className: "w-8 h-8 text-teal-400" };
    switch (iconName) {
      case "Code2":
        return <Code2 {...props} />;
      case "Palette":
        return <Palette {...props} />;
      case "Smartphone":
        return <Smartphone {...props} />;
      default:
        return <Code2 {...props} />;
    }
  };

  return (
    <div className="min-h-screen selection:bg-teal-500/30 selection:text-teal-200">
      {/* 1. Header & Navigation */}
      <header
        id="navbar-header"
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#0b1120]/85 backdrop-blur-md border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            id="nav-logo"
            className="font-display font-bold text-2xl tracking-tight text-white hover:text-[#2dd4bf] transition-colors"
          >
            Akshata<span className="text-[#2dd4bf]">Shiratthi</span>
          </a>

          {/* Desktop Nav Links */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                id={`nav-link-${link.id}`}
                href={`#${link.id}`}
                className={`font-sans text-sm font-medium tracking-wide transition-colors duration-200 py-2 ${
                  activeSection === link.id
                    ? "text-[#2dd4bf] border-b-2 border-[#2dd4bf]"
                    : "text-slate-300 hover:text-[#2dd4bf]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-300 hover:text-white p-2 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            className="md:hidden bg-[#0b1120] border-b border-white/10 px-4 py-4 space-y-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                id={`mobile-link-${link.id}`}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  activeSection === link.id
                    ? "bg-[#2dd4bf]/10 text-[#2dd4bf]"
                    : "text-slate-300 hover:bg-slate-900 hover:text-[#2dd4bf]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* 2. Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-24 pb-16 bg-[#0b1120] text-white"
      >
        {/* Subtle grid background accent */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Left Content Column */}
            <div className="md:col-span-7 flex flex-col justify-center text-center md:text-left space-y-6">
              <div>
                <span className="inline-block px-4 py-1.5 bg-[#2dd4bf]/10 text-[#2dd4bf] text-xs font-semibold tracking-[0.2em] uppercase rounded-full border border-[#2dd4bf]/20 mb-3">
                  Hello, Myself
                </span>
                <h1
                  id="hero-title"
                  className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-none"
                >
                  Akshata Shiratthi
                </h1>
                <div className="h-10 mt-4 text-lg sm:text-xl md:text-2xl text-slate-300 font-medium">
                  <span>And I'm a </span>
                  <TypingEffect
                    words={[
                      "Frontend Developer",
                      "Backend Developer",
                    ]}
                  />
                </div>
              </div>

              <p className="text-slate-400 max-w-xl mx-auto md:mx-0 leading-relaxed text-sm sm:text-base">
                Highly motivated developer specialized in creating high-performance, beautiful user interfaces. I turn complex problems into simple, elegant designs.
              </p>

              {/* Social Icons */}
              <div id="hero-socials" className="flex items-center justify-center md:justify-start space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full border border-[#2dd4bf]/40 flex items-center justify-center text-slate-300 hover:bg-[#2dd4bf]/10 hover:border-[#2dd4bf] hover:text-[#2dd4bf] transition-all duration-300 transform hover:-translate-y-1"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full border border-[#2dd4bf]/40 flex items-center justify-center text-slate-300 hover:bg-[#2dd4bf]/10 hover:border-[#2dd4bf] hover:text-[#2dd4bf] transition-all duration-300 transform hover:-translate-y-1"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full border border-[#2dd4bf]/40 flex items-center justify-center text-slate-300 hover:bg-[#2dd4bf]/10 hover:border-[#2dd4bf] hover:text-[#2dd4bf] transition-all duration-300 transform hover:-translate-y-1"
                  aria-label="Instagram Profile"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full border border-[#2dd4bf]/40 flex items-center justify-center text-slate-300 hover:bg-[#2dd4bf]/10 hover:border-[#2dd4bf] hover:text-[#2dd4bf] transition-all duration-300 transform hover:-translate-y-1"
                  aria-label="Twitter Profile"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-center md:justify-start">
                <a
                  href="/assets/resume.pdf"
                  download="Akshata_Shiratthi_Resume.pdf"
                  className="inline-flex items-center px-8 py-3.5 bg-[#2dd4bf] text-[#0b1120] font-bold rounded-full hover:bg-transparent hover:text-[#2dd4bf] hover:ring-2 hover:ring-[#2dd4bf] active:scale-95 transition-all duration-300 shadow-lg shadow-[#2dd4bf]/25 tracking-wide group"
                >
                  <Download className="w-4 h-4 mr-2 group-hover:translate-y-0.5 transition-transform" />
                  Download CV
                </a>
              </div>
            </div>

            {/* Right Photo Column */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
                {/* Visual backdrop decorations */}
                <div className="absolute inset-0 bg-[#2dd4bf]/20 rounded-full blur-3xl" />
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#2dd4bf] to-emerald-400 rounded-full opacity-60 blur animate-[pulse_3s_infinite]" />

                {/* Profile Image Frame */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-slate-900 bg-slate-800">
                  <img
                    src="/assets/aa.jpeg"
                    alt="Akshata Shiratthi Portrait"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Me Section */}
      <section id="about" className="py-24 bg-[#0b1120]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white text-slate-950 rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-12 md:p-16 shadow-2xl border border-slate-100 relative overflow-hidden">
            {/* Ambient accent background block inside card */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#2dd4bf]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
              {/* Left Column: Image */}
              <div className="md:col-span-5 order-2 md:order-1 flex justify-center">
                <div className="relative max-w-sm w-full">
                  <div className="absolute -inset-4 bg-[#2dd4bf]/10 rounded-3xl -rotate-2" />
                  <div className="relative bg-slate-50 border border-slate-200 p-3 rounded-3xl shadow-xl">
                    <img
                      src="/assets/aa.jpeg"
                      alt="Akshata working in workspace"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto rounded-2xl object-cover aspect-[4/5]"
                    />
                    {/* Overlay badge */}
                    <div className="absolute bottom-6 right-6 bg-[#0b1120] text-white p-4 rounded-2xl border border-slate-800 shadow-2xl max-w-[200px]">
                      <p className="font-display font-extrabold text-3xl text-[#2dd4bf]">5+</p>
                      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-1">Years of Web Engineering</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Content */}
              <div className="md:col-span-7 order-1 md:order-2 space-y-6">
                <div>
                  <span className="text-[#2dd4bf] font-bold tracking-[0.2em] text-xs uppercase block mb-2">
                    Discover My Story
                  </span>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                    About Me
                  </h2>
                  <div className="h-1.5 w-16 bg-[#2dd4bf] mt-2 rounded" />
                </div>

                <h3 className="font-display font-semibold text-xl text-slate-800">
                  I'm a Frontend and Backend Developer based in Vijayapura, Karnataka, India.
                </h3>

                <div className="text-slate-600 space-y-4 leading-relaxed text-sm sm:text-base">
                  <p>
                    I design and code beautifully simple things, and I love what I do. Based in Karnataka, working worldwide. I specialize in creating beautiful, highly performant UI components and digital products.
                  </p>
                  <p>
                    My core development process centers heavily on clean abstraction, modern CSS methodologies, and type safety. I believe code should be as neat, structured, and readable as the user-facing layouts themselves.
                  </p>

                  {/* Expanded Biography */}
                  {expandedAbout && (
                    <div className="pt-4 space-y-4 border-t border-slate-100 animate-[fadeIn_0.3s_ease-out]">
                      <p>
                        Beyond building user interfaces, I work closely with design leads to establish consistent and highly reusable design systems. I bridge the technical gap between design templates and production-ready components.
                      </p>
                      <p>
                        My technical stack includes deep competence in modern frameworks (React 19, Next.js), reactive state management (Zustand, Redux), advanced web layouts with CSS/Tailwind, bundling optimization with Vite, and responsive mobile architecture.
                      </p>
                    </div>
                  )}
                </div>

                {/* Action */}
                <div>
                  <button
                    onClick={() => setExpandedAbout(!expandedAbout)}
                    className="inline-flex items-center text-[#2dd4bf] hover:text-[#2dd4bf]/85 font-bold uppercase tracking-wider text-sm transition-all group"
                  >
                    {expandedAbout ? "Read Less" : "Read More →"}
                    {!expandedAbout && (
                      <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. My Services Section */}
      <section id="services" className="py-24 bg-[#0b1120] text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center space-y-4 mb-16">
            <div>
              <span className="text-[#2dd4bf] font-bold tracking-[0.2em] text-xs uppercase block mb-2">
                What I Deliver
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
                My Services
              </h2>
              <div className="h-1.5 w-16 bg-[#2dd4bf] mx-auto mt-2 rounded" />
            </div>
            <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
              Providing modern, robust, and highly optimized frontend engineering services suited for modern products.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-slate-900/50 border border-white/5 rounded-3xl p-8 hover:border-[#2dd4bf]/40 hover:bg-slate-900/80 transition-all duration-300 group hover:-translate-y-2 flex flex-col justify-between border-l-4 border-l-[#2dd4bf] shadow-xl relative overflow-hidden"
              >
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#2dd4bf]/5 rounded-bl-full pointer-events-none group-hover:bg-[#2dd4bf]/10 transition-colors" />

                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-[#2dd4bf]/10 flex items-center justify-center border border-[#2dd4bf]/20 group-hover:bg-[#2dd4bf] group-hover:text-[#0b1120] transition-colors duration-300">
                    {renderServiceIcon(service.iconName)}
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-white group-hover:text-[#2dd4bf] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800/60">
                  <button
                    onClick={() => setActiveServiceModal(service)}
                    className="inline-flex items-center text-[#2dd4bf] hover:text-[#2dd4bf]/80 font-bold uppercase tracking-wider text-xs transition-colors cursor-pointer"
                  >
                    Read More
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Service Dialog/Modal */}
        {activeServiceModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]">
            <div className="relative w-full max-w-lg bg-slate-900 border border-white/5 rounded-[2rem] shadow-2xl p-6 sm:p-8 overflow-hidden">
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#2dd4bf]/10 rounded-bl-full pointer-events-none" />

              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-lg bg-[#2dd4bf]/15 flex items-center justify-center text-[#2dd4bf]">
                    {renderServiceIcon(activeServiceModal.iconName)}
                  </div>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                    {activeServiceModal.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveServiceModal(null)}
                  className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  aria-label="Close details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <p className="text-[#2dd4bf] font-semibold text-sm italic">
                  {activeServiceModal.description}
                </p>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  {activeServiceModal.longDescription}
                </p>
              </div>

              {/* Footer CTA */}
              <div className="mt-8 pt-4 border-t border-slate-800 flex justify-end">
                <button
                  onClick={() => setActiveServiceModal(null)}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold rounded-xl transition-colors text-sm"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 5. Testimonials Section */}
      <section id="testimonial" className="py-24 bg-[#0b1120] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <div>
              <span className="text-[#2dd4bf] font-bold tracking-[0.2em] text-xs uppercase block mb-2">
                Client Trust
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
                Testimonials
              </h2>
              <div className="h-1.5 w-16 bg-[#2dd4bf] mx-auto mt-2 rounded" />
            </div>
            <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
              See what forward-thinking partners have to say about collaborating with me.
            </p>
          </div>

          {/* Testimonial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-slate-900/50 border border-white/5 rounded-3xl p-8 hover:border-[#2dd4bf]/40 transition-all duration-300 relative flex flex-col justify-between shadow-2xl overflow-hidden group"
              >
                {/* Visual quote accent */}
                <span className="absolute top-4 right-6 text-7xl text-slate-800/30 font-serif leading-none select-none pointer-events-none group-hover:text-[#2dd4bf]/10 transition-colors">
                  “
                </span>

                <div className="space-y-4 relative z-10">
                  <p className="text-slate-300 text-sm leading-relaxed italic relative">
                    "{t.quote}"
                  </p>
                </div>

                <div className="flex items-center space-x-4 mt-8 pt-6 border-t border-slate-800/60">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#2dd4bf]/30 bg-slate-800 shrink-0">
                    <img
                      src={t.avatarUrl}
                      alt={t.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-white text-sm">
                      {t.name}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {t.role}, <span className="text-[#2dd4bf] font-semibold">{t.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact Me Section */}
      <section id="contact" className="py-24 bg-[#0b1120] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <div>
              <span className="text-[#2dd4bf] font-bold tracking-[0.2em] text-xs uppercase block mb-2">
                Let's Connect
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
                Contact Me
              </h2>
              <div className="h-1.5 w-16 bg-[#2dd4bf] mx-auto mt-2 rounded" />
            </div>
            <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
              Have a proposal, project, or just want to say hi? Send a message below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Information Cards (Left) */}
            <div className="lg:col-span-4 space-y-6">
              {/* Email Card */}
              <div className="bg-slate-900/50 border border-white/5 p-6 rounded-3xl flex items-start space-x-4 shadow-xl hover:border-[#2dd4bf]/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-[#2dd4bf]/10 flex items-center justify-center border border-[#2dd4bf]/20 text-[#2dd4bf] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-slate-200 text-sm">Email Me</h4>
                  <a
                    href="mailto:akshata466@gmail.com"
                    className="text-slate-400 hover:text-[#2dd4bf] text-sm transition-colors break-all block mt-1"
                  >
                    akshata466@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="bg-slate-900/50 border border-white/5 p-6 rounded-3xl flex items-start space-x-4 shadow-xl hover:border-[#2dd4bf]/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-[#2dd4bf]/10 flex items-center justify-center border border-[#2dd4bf]/20 text-[#2dd4bf] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-slate-200 text-sm">Call Me</h4>
                  <a
                    href="tel:+916363160577"
                    className="text-slate-400 hover:text-[#2dd4bf] text-sm transition-colors block mt-1"
                  >
                    +91-6363160577
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="bg-slate-900/50 border border-white/5 p-6 rounded-3xl flex items-start space-x-4 shadow-xl hover:border-[#2dd4bf]/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-[#2dd4bf]/10 flex items-center justify-center border border-[#2dd4bf]/20 text-[#2dd4bf] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-slate-200 text-sm">Location</h4>
                  <p className="text-slate-400 text-sm mt-1">Vijayapura (Bijapur), Karnataka, India</p>
                </div>
              </div>
            </div>

            {/* Contact Form (Right) */}
            <div className="lg:col-span-8 bg-slate-900/40 border border-white/5 p-6 sm:p-8 rounded-[2rem] relative shadow-2xl overflow-hidden">
              {/* Success Feedback Overlay */}
              {formSubmitted && (
                <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm rounded-[2rem] flex flex-col items-center justify-center text-center p-6 z-10 animate-[fadeIn_0.2s_ease-out]">
                  <div className="w-16 h-16 bg-[#2dd4bf]/15 border border-[#2dd4bf]/30 rounded-full flex items-center justify-center text-[#2dd4bf] mb-4 animate-[bounce_1s_infinite]">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white">Message Sent!</h3>
                  <p className="text-slate-400 text-sm mt-2 max-w-sm">
                    Thank you for reaching out, Akshata. We received your request and will get back to
                    you within 24 hours.
                  </p>
                </div>
              )}

              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="form-name" className="text-slate-300 text-xs font-semibold uppercase tracking-wider block">
                      Your Name <span className="text-[#2dd4bf]">*</span>
                    </label>
                    <input
                      type="text"
                      id="form-name"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g. Marilyn Stone"
                      className="w-full bg-slate-950/60 border border-slate-800/80 hover:border-slate-700/80 focus:border-[#2dd4bf] focus:ring-1 focus:ring-[#2dd4bf] rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-all duration-200"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label htmlFor="form-email" className="text-slate-300 text-xs font-semibold uppercase tracking-wider block">
                      Email Address <span className="text-[#2dd4bf]">*</span>
                    </label>
                    <input
                      type="type"
                      id="form-email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="e.g. marilyn@vortex.com"
                      className="w-full bg-slate-950/60 border border-slate-800/80 hover:border-slate-700/80 focus:border-[#2dd4bf] focus:ring-1 focus:ring-[#2dd4bf] rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-2">
                  <label htmlFor="form-subject" className="text-slate-300 text-xs font-semibold uppercase tracking-wider block">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="form-subject"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    placeholder="e.g. Frontend Development Consultation"
                    className="w-full bg-slate-950/60 border border-slate-800/80 hover:border-slate-700/80 focus:border-[#2dd4bf] focus:ring-1 focus:ring-[#2dd4bf] rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-all duration-200"
                  />
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <label htmlFor="form-message" className="text-slate-300 text-xs font-semibold uppercase tracking-wider block">
                    Your Message <span className="text-[#2dd4bf]">*</span>
                  </label>
                  <textarea
                    id="form-message"
                    required
                    rows={5}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Describe your project, ideas, or questions here..."
                    className="w-full bg-slate-950/60 border border-slate-800/80 hover:border-slate-700/80 focus:border-[#2dd4bf] focus:ring-1 focus:ring-[#2dd4bf] rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-all duration-200 resize-none"
                  />
                </div>

                {/* Submit Action */}
                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center px-8 py-3 bg-[#2dd4bf] hover:bg-transparent hover:text-[#2dd4bf] hover:ring-2 hover:ring-[#2dd4bf] active:scale-95 text-[#0b1120] font-bold rounded-full transition-all duration-300 shadow-lg shadow-[#2dd4bf]/25 cursor-pointer text-sm group"
                  >
                    <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300" />
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="bg-[#0b1120] py-12 text-center border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-500 text-sm tracking-wide">
            &copy; {new Date().getFullYear()} Akshata Shiratthi - All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

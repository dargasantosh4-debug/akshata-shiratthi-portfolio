import { NavLink, Service, Testimonial } from "./types";

export const navLinks: NavLink[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "testimonial", label: "Testimonial" },
  { id: "contact", label: "Contact" },
];

export const services: Service[] = [
  {
    id: "web-dev",
    title: "Web Development",
    iconName: "Code2",
    description: "Building fast, high-performance web applications with cutting-edge technologies.",
    longDescription: "I build responsive, clean, and interactive single-page and server-side web applications using React, TypeScript, and Tailwind CSS. I prioritize web standards, robust state architecture, fast loading speed, SEO optimization, and clean source code that is ready to scale."
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    iconName: "Palette",
    description: "Designing modern, aesthetic, and user-centric interfaces with seamless UX.",
    longDescription: "I design digital products with user-centric strategies, high-fidelity prototypes, and thorough research. By defining detailed design languages, color guidelines, typographic hierarchies, and fluid interaction patterns, I convert abstract ideas into accessible layouts."
  },
  {
    id: "app-dev",
    title: "App Development",
    iconName: "Smartphone",
    description: "Creating smooth, highly responsive, and robust cross-platform mobile experiences.",
    longDescription: "I design and build cross-platform mobile applications that feel native, run fluidly, and provide excellent UX. From seamless native feature integrations to real-time sync, local caching, and custom animations, I deliver reliable, robust mobile products."
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Marilyn Stone",
    role: "Product Director",
    company: "Vortex Labs",
    quote: "Akshata is an outstanding engineer! She took our complex dashboard wireframes and turned them into a fast, beautiful React application in record time. Her attention to detail in animations and responsive layouts is top-notch.",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "t2",
    name: "Julia Vance",
    role: "Founder",
    company: "Aura Creative",
    quote: "Working with Akshata was a breeze. She has a rare combination of exceptional design sense and robust technical execution. Our website conversion rate went up by 40% after she re-coded our main marketing funnel.",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "t3",
    name: "Aleksa Novak",
    role: "Engineering Lead",
    company: "Apex Tech",
    quote: "Akshata delivered our client portal project ahead of schedule with spotless code quality. She writes incredibly clean TypeScript and has a stellar communication style. I highly recommend her to any team looking for high-quality work.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  }
];

import { 
  SkillItem, 
  StatItem, 
  PortfolioProject, 
  ExperienceItem, 
  EducationItem, 
  ServiceItem,
  Testimonial,
  FAQItem,
  BlogPost
} from '../types';

import fintechImage from '../assets/images/fintech_dashboard_v2_1784737097913.jpg';
import choirImage from '../assets/images/choir_luxury_v2_1784737117972.jpg';
import portfolioImage from '../assets/images/portfolio_hero_v2_1784737141288.jpg';
import wehitServicesImage from '../assets/images/wehit-services.jpg';
import arjanRevealDateImage from '../assets/images/Arjan-dugal-reveling-date.jpg';
import arjanRevealSoonImage from '../assets/images/Arjan-dugal-reveling-soon.jpg';
import kohinoorServicesImage from '../assets/images/Kohinoor-Services.jpg';
import soundbytechDdjImage from '../assets/images/Soundbytech-ddj.jpg';
import photoArtisanHands from '../assets/images/photography-artisan-hands.png';
import photoMountainLandscape from '../assets/images/photography-mountain-landscape.png';
import photoFashionPortrait from '../assets/images/photography-fashion-portrait.png';
import photoMonumentNight from '../assets/images/photography-monument-night.png';
import arjanHyderabadImage from '../assets/images/arjandugal-hyderabad.png';
import shoeSaleImage from '../assets/images/shoe-sale.png';
import soundbytechCinemaImage from '../assets/images/soundbytech-cinema.png';
import soundbytechSoundboxImage from '../assets/images/soundbytech-soundbox.png';
import narutoAnimationImage from '../assets/images/naruto_animation_1784742951338.jpg';
import deadpoolAnimationImage from '../assets/images/deadpool_animation_1784742967325.jpg';

export const PERSONAL_INFO = {
  name: "Deepak Sharma",
  title: "UI/UX Designer | Interaction Designer | Visual Designer | Vibe Coder",
  typingTitles: [
    "UI/UX Designer",
    "Interaction Designer",
    "Visual Designer",
    "Vibe Coder"
  ],
  email: "deepaksharmad9868@gmail.com",
  phone: "+91 62603 57443",
  birthday: "12 November 2004",
  website: "www.deepaksharma.design",
  city: "Noida, India",
  age: 21,
  degree: "B.Sc. in Animation and Multimedia",
  freelance: "Available",
  bioShort: "Product Designer specializing in UI/UX and interaction design, with a strong foundation in visual design and AI-assisted product development.",
  bioLong: "Product Designer specializing in UI/UX and interaction design, with a strong foundation in visual design and AI-assisted product development. Experienced in designing responsive web and mobile experiences in Figma and Adobe XD, with hands-on practice in wireframing, prototyping, information architecture, and design systems. Uses AI-assisted rapid-prototyping tools – Cursor, Lovable, Bolt, v0, and Framer – to transform ideas into functional product experiences."
};

export const SOCIAL_LINKS = [
  { name: "Twitter", icon: "Twitter", url: "https://x.com/Deepak986823" },
  { name: "Instagram", icon: "Instagram", url: "https://www.instagram.com/12_deepak_sharma_/?hl=en" },
  { name: "LinkedIn", icon: "Linkedin", url: "https://www.linkedin.com/in/deepak-sharma-865925282/?skipRedirect=true" },
  { name: "GitHub", icon: "Github", url: "https://github.com/Deepaksharma9868" },
  { name: "Behance", icon: "Behance", url: "https://www.behance.net/deepaksharma9868" }
];

export const STATS: StatItem[] = [
  {
    label: "Happy Clients",
    value: 148,
    suffix: "+",
    iconName: "Smile",
    description: "Satisfied global clients from US, Europe & India"
  },
  {
    label: "Projects Completed",
    value: 215,
    suffix: "+",
    iconName: "FolderCheck",
    description: "Successfully delivered web & mobile solutions"
  },
  {
    label: "Hours Of Support",
    value: 1450,
    suffix: "+",
    iconName: "Headphones",
    description: "Dedicated client technical support and assistance"
  },
  {
    label: "Hard Workers",
    value: 18,
    suffix: "+",
    iconName: "Award",
    description: "Engineering excellence & hackathon recognitions"
  }
];

export const SKILLS: SkillItem[] = [
  { name: "UI/UX Design & Figma", level: 95, category: "Design" },
  { name: "Visual Design (Photoshop & Illustrator)", level: 92, category: "Design" },
  { name: "Vibe Coding & Prompt-to-UI (Cursor, Lovable, v0)", level: 95, category: "Vibe Coding" },
  { name: "Motion Graphics & Video Editing (After Effects & Premiere)", level: 88, category: "Motion" },
  { name: "Wireframing & Interactive Prototyping", level: 90, category: "Design" },
  { name: "Design Systems & Responsive Layouts", level: 92, category: "Design" },
  { name: "AI & Generative Tools (Midjourney, Firefly, DALL·E)", level: 90, category: "AI Tools" },
  { name: "Usability, User Flows & Accessibility", level: 86, category: "Research" }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "Project-Based",
    role: "Video Editor & Graphic Designer",
    company: "Vansh Industries — Project-Based",
    location: "Noida, India",
    description: [
      "Designed digital and print marketing materials while maintaining consistent visual systems and brand guidelines.",
      "Edited promotional and product videos in Premiere Pro and After Effects, and developed social media creatives, banners, brochures, and product catalogues in collaboration with the marketing team."
    ]
  },
  {
    period: "Jan 2026 – Mar 2026",
    role: "Graphic Designer & Creative Designer",
    company: "Arjan Dugal — Internship",
    location: "Greater Noida, India",
    description: [
      "Created motion graphics and video content for digital media campaigns using Photoshop and Illustrator, maintaining brand consistency.",
      "Captured event photography and videography, contributing to end-to-end content production."
    ]
  },
  {
    period: "Project-Based",
    role: "Motion Graphics & Visual Designer",
    company: "SoundBytech — Project-Based",
    location: "Delhi, India",
    description: [
      "Designed interactive screen layouts and high-fidelity prototypes in Figma to support digital campaign requirements.",
      "Created motion graphics and animated sequences for Cafe Delhi Heights and SoundBytech's Private Cinema reel, aligning deliverables with stakeholder objectives."
    ]
  },
  {
    period: "Project-Based",
    role: "Graphic & Visual Designer",
    company: "Kohinoor Event — Project-Based",
    location: "Greater Noida, India",
    description: [
      "Designed digital creatives and social media assets with clear visual hierarchy and brand consistency within tight event deadlines."
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    period: "2025",
    degree: "B.Sc. in Animation and Multimedia",
    institution: "Maharishi University of Information Technology, Noida",
    description: "Specialized in visual storytelling, interaction design, motion graphics, and digital media production."
  },
  {
    period: "2022",
    degree: "Intermediate (12th Grade)",
    institution: "Kendriya Vidyalaya Baikunthpur, Chhattisgarh",
    description: "Senior secondary education."
  },
  {
    period: "2020",
    degree: "Matriculation (10th Grade)",
    institution: "Kendriya Vidyalaya Baikunthpur, Chhattisgarh",
    description: "Secondary school education."
  }
];

export const SELECTED_PROJECTS_RESUME = [
  {
    title: "Modern SaaS FinTech Dashboard",
    description: "Designed a SaaS fintech dashboard to simplify complex financial data through structured information architecture and analytics-focused user flows. Created wireframes, high-fidelity UI screens, and reusable components for a card-based, responsive dashboard layout. Used AI-assisted prototyping to iterate on interface concepts and move rapidly from concept to functional prototype."
  },
  {
    title: "CHOIR — Luxury Automotive Website Design",
    description: "Designed a premium automotive web experience focused on brand storytelling, product discovery, and enquiry conversion. Developed a monochromatic visual system with cinematic imagery and strong visual hierarchy. Designed an interactive enquiry flow to guide users from vehicle exploration to customer action."
  },
  {
    title: "Personal Portfolio Website",
    description: "Designed and developed a responsive portfolio experience showcasing product, UI/UX, visual, and AI-assisted design work. Defined the information architecture, layouts, and visual design system, then built the experience in Framer. Focused on intuitive navigation, accessibility, and project storytelling."
  }
];

export const TOOLS_AND_TECHNOLOGIES = [
  { category: "Design & Development Tools", items: "Figma, Framer, Adobe XD, Cursor, v0, Lovable, Bolt, Webflow, Replit" },
  { category: "Visual & Motion Tools", items: "Photoshop, Illustrator, After Effects, Premiere Pro, Midjourney, Adobe Firefly" }
];

export const LANGUAGES = [
  "Hindi (Proficient)",
  "English (Fluent)"
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: "proj-1",
    title: "Real-Time Financial Intelligence Dashboard",
    category: "UI/UX",
    image: fintechImage,
    description: "Crafted a B2B SaaS finance dashboard with real-time data visualisation components, glassmorphic analytics cards, circular goal progress indicators, and total sales distribution breakdown.",
    technologies: ["Figma", "UI/UX Design", "Glassmorphism", "Data Visualization", "Prototyping"],
    liveUrl: "https://www.figma.com/proto/ReO0WfPRtUvCZsO2aJZ8vj/Untitled?node-id=186-73&starting-point-node-id=186%3A73&t=huCGjxVWRHDqcBdO-1",
    githubUrl: "https://github.com/deepaksharma/fintech-dashboard"
  },
  {
    id: "proj-2",
    title: "CHOIR — Luxury Automotive Website Design",
    category: "UI/UX",
    image: choirImage,
    description: "Designed a luxury automotive website concept for CHOIR, featuring cinematic visuals, monochromatic branding, premium UI/UX, vehicle showcase pages (Mercedes-Benz X-Class), and an interactive enquiry experience.",
    technologies: ["Figma", "UI/UX Design", "Automotive UI", "Brand Identity", "Interactive Prototyping"],
    liveUrl: "https://www.figma.com/proto/ReO0WfPRtUvCZsO2aJZ8vj/Untitled?node-id=373-333&t=EIBo07vWpI9YmIup-1",
    githubUrl: "https://github.com/deepaksharma/choir-luxury"
  },
  {
    id: "proj-3",
    title: "Personal Portfolio & Brand Identity",
    category: "UI/UX",
    image: portfolioImage,
    description: "Designed a dark-themed, mobile-responsive personal portfolio for Deepak Sharma using Figma, emphasizing clean layout, strong personal branding, vector artwork, and intuitive navigation.",
    technologies: ["Figma", "UI/UX Design", "Personal Branding", "Visual Storytelling", "Prototyping"],
    liveUrl: "https://www.figma.com/proto/ReO0WfPRtUvCZsO2aJZ8vj/Untitled?node-id=77-10&starting-point-node-id=77%3A10&t=gZ6pJuHNJSLHV7cT-1",
    githubUrl: "https://github.com/deepaksharma/portfolio-design"
  },
  {
    id: "proj-4",
    title: "Cafe Delhi Heights — Seamless AV Integration Reel",
    category: "Video Editing",
    image: soundbytechSoundboxImage,
    description: "Promotional commercial video reel produced for Cafe Delhi Heights in collaboration with SoundBytech System Integrators, highlighting seamless audio and visual integration that elevates the overall guest dining experience.",
    technologies: ["Adobe Premiere Pro", "After Effects", "Color Grading", "Sound Design", "Vertical Video"],
    liveUrl: "https://drive.google.com/file/d/1wC7agQ7Mz3xn8OYzaTXdifPGdVuqBNki/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/cdh-reel"
  },
  {
    id: "proj-video-2",
    title: "Arjan Dugal — Hyderabad Flagship Store Launch Teaser Reel",
    category: "Video Editing",
    image: arjanHyderabadImage,
    description: "Cinematic vertical video teaser reel created for Arjan Dugal's new flagship store reveal in Banjara Hills, Hyderabad, blending heritage Charminar architectural artwork with motion transitions.",
    technologies: ["After Effects", "Premiere Pro", "Motion Graphics", "Color Grading", "Reel Editing"],
    liveUrl: "https://drive.google.com/file/d/1anZ1O1ZfHhzMhZ_RTo_cuMh7eX5wjFAt/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/arjan-hyderabad-reel"
  },
  {
    id: "proj-video-3",
    title: "SoundBytech — Ultimate Private Cinema Experience Commercial Reel",
    category: "Video Editing",
    image: soundbytechCinemaImage,
    description: "Commercial video reel documenting behind-the-scenes acoustics, acoustic lighting sync, and luxury room transformation for SoundBytech high-end private cinema integrations.",
    technologies: ["Premiere Pro", "After Effects", "Sound Design", "Audio Synchronization", "Commercial Reel"],
    liveUrl: "https://drive.google.com/file/d/15EhUzTTXseqtVylConSKCZj8dPqCd39z/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/soundbytech-cinema-reel"
  },
  {
    id: "proj-video-4",
    title: "Urban Footwear — Black Friday 50% Off Motion Promo Reel",
    category: "Video Editing",
    image: shoeSaleImage,
    description: "High-energy commercial promotional reel and motion graphic created for Black Friday urban footwear sale campaign, featuring floating sneaker transitions, dynamic lighting, and kinetic typography.",
    technologies: ["After Effects", "Motion Graphics", "Premiere Pro", "Typography Animation", "Ad Promo Reel"],
    liveUrl: "https://drive.google.com/file/d/1-VGFH1GWufa3NZcvQWcSgRkg6WTUyT2E/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/shoe-sale-reel"
  },
  {
    id: "proj-5",
    title: "WeHit — Digital Marketing Expert Creative",
    category: "Graphic Design",
    image: wehitServicesImage,
    description: "Social media marketing poster and visual branding graphic designed for WeHit digital agency, highlighting service offerings, typography hierarchy, and vibrant orange branding.",
    technologies: ["Photoshop", "Illustrator", "Social Media Design", "Brand Marketing"],
    liveUrl: "https://drive.google.com/file/d/1C1U5tS013RRT5YPf_mEyi0R9d0zuSMHv/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/wehit-graphic"
  },
  {
    id: "proj-5b",
    title: "Arjan Dugal — SS'26 Campaign Reveal Poster",
    category: "Graphic Design",
    image: arjanRevealDateImage,
    description: "Luxury fashion editorial promotional poster featuring textured glass overlay effects, elegant typography, and brand identity layout for Spring/Summer '26.",
    technologies: ["Photoshop", "Typography", "Fashion Branding", "Editorial Layout"],
    liveUrl: "https://drive.google.com/file/d/1ODHrpAOZZry9eribllQTDHtNABlPlZhu/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/arjan-dugal"
  },
  {
    id: "proj-5c",
    title: "Arjan Dugal — Fashion Campaign Teaser Graphic",
    category: "Graphic Design",
    image: arjanRevealSoonImage,
    description: "Sleek reeded-glass distortion style campaign teaser poster designed for Arjan Dugal's upcoming Ready-to-Wear collection.",
    technologies: ["Photoshop", "Visual Effects", "Fashion Design", "Poster Art"],
    liveUrl: "https://drive.google.com/file/d/1tXQnyFY2-bjfg19fF6malNx0Wa1QcM4h/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/arjan-dugal-teaser"
  },
  {
    id: "proj-5d",
    title: "Kohinoor Events — Exclusive Artist Management Flyer",
    category: "Graphic Design",
    image: kohinoorServicesImage,
    description: "Premium gold-accented dark luxury promotional flyer designed for Kohinoor Events, featuring custom ornamental borders and service catalog typography.",
    technologies: ["Photoshop", "Illustrator", "Event Graphics", "Print & Digital Flyer"],
    liveUrl: "https://drive.google.com/file/d/15LSNyd0VWvOsBhc03Oh-Bj2--pTrPzTD/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/kohinoor-events"
  },
  {
    id: "proj-5e",
    title: "SoundBytech — Pioneer DJ Product Showcase Banner",
    category: "Graphic Design",
    image: soundbytechDdjImage,
    description: "High-impact product marketing graphic for Pioneer DJ DDJ-FLX2 compact DJ controller, featuring 3D product highlights, headphones visual compositing, and dark orange background design.",
    technologies: ["Photoshop", "Product Compositing", "3D Rendering Graphics", "Brand Advertising"],
    liveUrl: "https://drive.google.com/file/d/19qJNv050sES4zO8_mcTkjAjwsTS3mkmu/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/soundbytech-ddj"
  },
  {
    id: "proj-anim-1",
    title: "Naruto Rooftop Crouching Sequence — 3D Character Posing",
    category: "Animation",
    image: narutoAnimationImage,
    description: "3D keyframe character animation sequence of Naruto crouching on a traditional rooftop chimney structure, focusing on character weight, balance, and anime styling.",
    technologies: ["Blender", "Maya", "3D Keyframing", "Rigging & Posing", "Stylized Rendering"],
    liveUrl: "https://drive.google.com/file/d/1blhXkpKDYkwfDoIDJF8_1AB1m-1qjvNG/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/naruto-3d-animation"
  },
  {
    id: "proj-anim-2",
    title: "Deadpool Stage Performance — 3D Dance Motion Sequence",
    category: "Animation",
    image: deadpoolAnimationImage,
    description: "Vibrant 3D character animation featuring Deadpool in an expressive arms-folded dance pose on a high-octane stage set with neon pink truss lighting.",
    technologies: ["3D Animation", "Character Rigging", "Performance Posing", "Blender", "Stage Lighting"],
    liveUrl: "https://drive.google.com/file/d/1xOrOYauVIvyj8yD-6J0wmnRhUXXkDu84/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/deadpool-3d-animation"
  },
  {
    id: "proj-7a",
    title: "Artisan Craftsmanship & Handwork macro Shot",
    category: "Photography",
    image: photoArtisanHands,
    description: "Close-up macro photography capturing intricate handwork, artisan detail, texture focus, and ambient warm lighting.",
    technologies: ["Macro Photography", "Lightroom", "Color Grading", "Texture Focus"],
    liveUrl: "https://drive.google.com/file/d/1anRQurodCAeXN9M2IPOWkGubcxgoXcVJ/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/photography-artisan"
  },
  {
    id: "proj-7b",
    title: "Black Pole Cafe & Mountain Landscape",
    category: "Photography",
    image: photoMountainLandscape,
    description: "Vibrant outdoor landscape photography capturing pine-covered mountain vistas, blue skies, and autumn foliage composition.",
    technologies: ["Landscape Photography", "Lightroom", "HDR Color", "Outdoor Composition"],
    liveUrl: "https://drive.google.com/file/d/1j18PRgSVdpcOALj6A9a99JqAibKZ-rfS/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/photography-landscape"
  },
  {
    id: "proj-7c",
    title: "Editorial Fashion Portraiture",
    category: "Photography",
    image: photoFashionPortrait,
    description: "Minimalist fashion portraiture featuring natural side-lighting, subtle texture grading, and contemporary model styling.",
    technologies: ["Portrait Photography", "Studio Lighting", "Lightroom Preset", "Fashion Editorial"],
    liveUrl: "https://drive.google.com/file/d/1NGUJvMvvxN3LPSjFujOMsiOhzr3epvpZ/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/photography-fashion"
  },
  {
    id: "proj-7d",
    title: "Heritage Monument Night Architectural Lighting",
    category: "Photography",
    image: photoMonumentNight,
    description: "Low-light night architectural photography featuring dramatic ground uplighting on historic sandstone monument walls.",
    technologies: ["Night Photography", "Long Exposure", "Architecture Photography", "Contrast Control"],
    liveUrl: "https://drive.google.com/file/d/155K6dstxnNIecNJ_TSs4FWxaNH1C9WVW/view?usp=drive_link",
    githubUrl: "https://github.com/deepaksharma/photography-monument"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    iconName: "Layout",
    title: "UI/UX & Interaction Design",
    description: "End-to-end user interface and interaction design for web & mobile apps using Figma, Adobe XD, and modern design systems.",
    features: ["Figma Wireframing & Interactive Prototypes", "Design Systems & Component Libraries", "User Experience Research & User Flows", "Responsive Web & Mobile App Interfaces"]
  },
  {
    iconName: "Sparkles",
    title: "Vibe Coding & AI-Driven UI",
    description: "Rapid, prompt-driven UI development using Cursor, Lovable, v0, Bolt, and Framer to bridge the gap between design and production code.",
    features: ["Prompt-to-UI Rapid Prototyping", "Interactive React & Tailwind Components", "AI-Assisted Frontend Development", "Instant Idea-to-Code Execution"]
  },
  {
    iconName: "Video",
    title: "Motion Graphics & Video Editing",
    description: "High-energy promotional reels, commercial video editing, motion transitions, and social media reels using After Effects & Premiere Pro.",
    features: ["Adobe Premiere Pro & After Effects", "Cinematic Vertical Reel Editing", "Kinetic Typography & Motion Graphics", "Audio Synchronization & Sound Design"]
  },
  {
    iconName: "Palette",
    title: "Visual & Graphic Design",
    description: "High-impact visual branding, marketing graphics, social media banners, promotional flyers, and brand identity creatives.",
    features: ["Photoshop & Illustrator Creatives", "Brand Marketing & Identity Systems", "Social Media Banners & Posters", "Print & Digital Graphic Assets"]
  },
  {
    iconName: "Bot",
    title: "Generative AI & Visual Content",
    description: "Custom AI media creation, generative prompt engineering, and visual asset synthesis for innovative brand campaigns.",
    features: ["Midjourney, Firefly & DALL·E Generation", "Custom AI Prompt Engineering", "AI Image Compositing & Retouching", "Generative Concept Art & Layouts"]
  },
  {
    iconName: "Camera",
    title: "Photography & Media Production",
    description: "Professional photography, event coverage, fashion portraiture, and architectural lighting capture with expert Lightroom color grading.",
    features: ["Editorial & Fashion Portraiture", "Macro & Craftsmanship Photography", "Lightroom Color Grading & Retouching", "Architectural & Night Shoots"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Alexander Wright",
    role: "Product Director",
    company: "Vanguard Tech US",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    content: "Deepak is an exceptional developer who delivered our SaaS dashboard 2 weeks ahead of schedule. His attention to design detail and code cleanliness is remarkable.",
    rating: 5
  },
  {
    name: "Priya Sundaram",
    role: "Co-Founder & CEO",
    company: "Kira Health Labs",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    content: "Working with Deepak was a seamless experience. He transformed our complex medical workflow requirements into an intuitive, elegant web application.",
    rating: 5
  },
  {
    name: "Marcus Vance",
    role: "Lead Designer",
    company: "Aura Creative Studio",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    content: "Deepak possesses that rare combination of engineering rigor and keen aesthetic eye. Every component he coded matched our Figma designs pixel for pixel.",
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "What is your typical project timeline?",
    answer: "Project timelines vary depending on scope. Standard landing pages or simple web apps take 1-2 weeks, while full-stack web platforms or complex SaaS dashboards take 4-8 weeks."
  },
  {
    question: "How do you handle project communication and updates?",
    answer: "I maintain transparent communication through regular Slack / WhatsApp updates, weekly video calls, and interactive preview deployments so you can test features as they are built."
  },
  {
    question: "Are you available for full-time roles or contract projects?",
    answer: "Yes! I am open to freelance contracts, consulting engagements, as well as select full-time Senior Developer opportunities."
  },
  {
    question: "Do you offer post-launch support and maintenance?",
    answer: "Absolutely. I provide 30 days of complimentary post-launch support with every project, along with optional ongoing maintenance packages for server monitoring and feature updates."
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    title: "Building High-Performance React Applications in 2026",
    date: "July 10, 2026",
    category: "React / Engineering",
    readTime: "5 min read",
    summary: "Key optimization patterns, state stabilization techniques, and bundle optimization tricks for ultra-fast web apps.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Mastering Tailwind CSS v4 & Modern Layout Math",
    date: "June 28, 2026",
    category: "UI/UX & CSS",
    readTime: "4 min read",
    summary: "How to leverage modern CSS containers, fluid typography scales, and seamless dark mode themes.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80"
  }
];

export const CORE_SKILLS = [
  "Product Design",
  "UI/UX Design",
  "Interaction Design",
  "User Research",
  "Design Thinking",
  "Information Architecture",
  "User Flows",
  "Wireframing",
  "Prototyping",
  "Usability Testing",
  "Accessibility",
  "Design Systems",
  "Visual Hierarchy & Layout",
  "Typography",
  "Responsive Design",
  "Brand Identity",
  "Motion Graphics",
  "AI-Assisted Design",
  "AI-Powered Prototyping",
  "Prompt Engineering",
  "Prompt-Driven UI Development",
  "Rapid Prototyping",
  "Vibe Coding"
];

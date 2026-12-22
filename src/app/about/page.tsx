// Page component for the About page
"use client";
import { Courier_Prime } from "next/font/google";
import { getAssetUrl } from "@/utils/basePath";
import { LuCornerDownLeft } from "react-icons/lu";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { motion } from "framer-motion";
import Link from "next/link";
import TargetCursor from "@/components/TargetCursor";

const courier = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"] });


const aboutSections = [
  {
    id: "Who-I-Am",
    heading: "Who I Am",
    body: "I'm Medhansh Garg, a Computer Engineering student at UIUC. I'm mostly interested in cybersecurity and embedded systems: building things that work, and understanding them well enough to know where they break.",
  },
  {
    id: "The-Spark",
    heading: "How I Got Started",
    body: "I got into computers young, mostly because I wanted to know how a screen could do so much. Figuring out how things worked eventually turned into noticing that most systems have flaws if you look closely enough.",
  },
  {
    id: "The-Hackers-Path",
    heading: "Why Security",
    body: "The systems we keep our data and our lives in aren't perfect, and they're only as good as the people building them and the people trying to break them. That's what pulled me toward security. Building something is half of it; I also want to know how someone would attack it and what it would take to stop them.",
  },
  {
    id: "Engineering-Curiosity",
    heading: "How I Learn",
    body: "Breaking something well means understanding it better than the people who built it, which is how I ended up spending my time on CTFs, embedded devices, low-level programming and systems security. I learn best by building things, usually things I need myself.",
  },
  {
    id: "Learning-Through-Creation",
    heading: "Where My Projects Come From",
    body: "When I lost the remote for my LED strip, I built a replacement, first on a Raspberry Pi and later on an ESP32 over MQTT. When my laptop's webcam and mic stopped working, I turned my iPhone into a replacement with WebRTC and learned real-time media, PWAs and Linux desktop apps along the way. Most of my projects start like that. Lately that's meant a jailbroken Echo Show, a Raspberry Pi that runs my home, and a notes system my AI assistants share.",
  },
  {
    id: "Pushing-the-Perimeter",
    heading: "Security Outside Class",
    body: "I have a cybersecurity certification from NYU and I'm working toward the OSCP. I also went to CypherCon in Milwaukee, a hacker conference with CTFs and talks, and it was good to be around so many people working on the same problems I am.",
  },
  {
    id: "Beyond-the-Code",
    heading: "Outside of Code",
    body: "Outside of code, I go to the gym and get out for adventure sports when I can.",
  },
  {
    id: "What-Comes-Next",
    heading: "What I'm Doing Now",
    body: "Finishing my degree, building things I need, and getting better at security research.",
  },
];

const sectionVariants = {
  hidden: { opacity: 0, x: -28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function AboutPage() {
  const contactLinks = [
    { href: "mailto:medhansh2005@gmail.com", icon: <MdEmail className="w-5 h-5" />, label: "Email" },
    { href: "tel:+12179042064", icon: <IoCall className="w-5 h-5" />, label: "Phone" },
    { href: "https://linkedin.com/in/medhansh-garg/", icon: <FaLinkedin className="w-5 h-5" />, label: "LinkedIn", external: true },
    { href: "https://github.com/HackOverflow404", icon: <FaGithub className="w-5 h-5" />, label: "GitHub", external: true },
  ];

  return (
    <main className="px-6 py-20 max-w-5xl mx-auto relative cursor-none">
      <TargetCursor
        spinDuration={5}
        hideDefaultCursor={true}
        parallaxOn={true}
      />

      {/* Back button to navigate to home */}
      <Link
        href="/"
        className="cursor-target cursor-none absolute mt-5 top-4 left-4 flex items-center text-cyan-300 hover:text-cyan-600"
        aria-label="Go back"
      >
        <LuCornerDownLeft className="w-5 h-5 mr-1" />
        Home
      </Link>

      {/* Header Start */}
      <h2
        className={`text-3xl md:text-5xl text-cyan-300 mb-12 text-center ${courier.className}`}
        id="About-Me"
      >
        About Me
      </h2>

      {/* Photo - scale-in reveal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.93 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex justify-center my-12"
      >
        <picture>
          <source srcSet={getAssetUrl("images/Medhansh_Garg.avif")} type="image/avif" />
          <source srcSet={getAssetUrl("images/Medhansh_Garg.webp")} type="image/webp" />
          <img
            src={getAssetUrl("images/Medhansh_Garg.png")}
            alt="Medhansh Garg"
            width="400"
            height="400"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </motion.div>
      {/* Header End */}

      {/* Contact Info - staggered pop-up */}
      <motion.section
        id="Contact-Info"
        className="flex flex-wrap justify-center gap-6 text-cyan-300 my-12"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.65 } } }}
      >
        {contactLinks.map(({ href, icon, label, external }) => (
          <motion.div
            key={label}
            variants={{
              hidden: { opacity: 0, y: 14, scale: 0.95 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
            }}
          >
            <Link
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="cursor-target cursor-none flex items-center gap-2 hover:text-cyan-500 transition-colors duration-200 border border-transparent hover:border-cyan-700 px-4 py-2 rounded-md"
            >
              {icon}
              {label}
            </Link>
          </motion.div>
        ))}
      </motion.section>
      {/* Contact Info End */}

      {/* About Me - per-section horizontal drift on scroll */}
      <div className="space-y-6 text-gray-300 text-lg my-6">
        {aboutSections.map((section) => (
          <motion.section
            key={section.id}
            id={section.id}
            variants={sectionVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
          >
            <h3 className={`text-2xl font-semibold text-cyan-300 mb-2 ${courier.className}`}>
              {section.heading}
            </h3>
            <p>{section.body}</p>
          </motion.section>
        ))}
      </div>
      {/* About Me End */}
    </main>
  );
}

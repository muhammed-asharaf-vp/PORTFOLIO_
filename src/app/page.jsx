import HomeIntro from "@/components/HomeIntro";
import Marquee from "@/components/Marquee";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import About from "@/components/About";
import CustomCursor from "@/components/CustomCursor";
import LazyGame from "@/components/LazyGame";
import ScrollProgress from "@/components/scroll/ScrollProgress";
import ScrollTilt from "@/components/scroll/ScrollTilt";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// Tells search engines who this site is about and which profiles belong to the same
// person. alternateName lists spellings actually used on those profiles.
const PROFILE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: SITE_URL,
  mainEntity: {
    "@type": "Person",
    name: SITE_NAME,
    alternateName: [
      "Mohamed Asharaf",
      "Asharaf VP",
      "Mohamed Ashraf VP",
      "Muhammed Asharaf VP",
    ],
    url: SITE_URL,
    jobTitle: "Full Stack Developer",
    worksFor: { "@type": "Organization", name: "TORUSS" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Palakkad",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    knowsAbout: ["Web development", "Shopify", "React", "Next.js", "Node.js"],
    sameAs: [
      "https://www.linkedin.com/in/mohamedasharafvp/",
      "https://github.com/muhammed-asharaf-vp",
      "https://www.instagram.com/ashrrff._",
    ],
  },
};

// Server component: only the interactive sections ship client JS
export default function Home() {
  return (
    <main className="bg-[var(--background)] selection:bg-[var(--accent)] selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFILE_JSON_LD) }}
      />
      <CustomCursor />
      <ScrollProgress />

      {/* Preloader + Navbar + Hero (Hero waits for the preloader) */}
      <HomeIntro />

      <ScrollTilt>
        <Marquee />
      </ScrollTilt>
      <About />
      <Experience />
      <Projects />
      <LazyGame />
      <Footer />
    </main>
  );
}

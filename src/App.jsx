import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Background3D from "./components/Background3D";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Loading from "./components/Loading";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Education = lazy(() => import("./pages/Education"));
const Experience = lazy(() => import("./pages/Experience"));
const Skills = lazy(() => import("./pages/Skills"));
const Projects = lazy(() => import("./pages/Projects"));
const Certificates = lazy(() => import("./pages/Certificates"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Per-page SEO metadata
const pageMeta = {
  "/": {
      title: "Muzammil Rahman - Full Stack MERN Developer",
      description:
        "Muzammil Rahman — Full Stack MERN Developer building modern web apps, AI-powered tools, and responsive interfaces.",
  },
  "/about": {
      title: "About - Muzammil Rahman | Full Stack MERN Developer",
      description:
        "Learn about Muzammil Rahman — a Computer Science graduate focused on MERN stack development and practical product building.",
  },
  "/projects": {
      title: "Projects - Muzammil Rahman | Full Stack Developer Portfolio",
      description:
        "Explore full-stack projects built by Muzammil Rahman including AI SaaS apps, interview prep tools, dashboards, and e-commerce interfaces.",
  },
  "/skills": {
      title: "Skills - Muzammil Rahman | React, Node.js, MERN Stack",
      description:
        "Technical skills of Muzammil Rahman — HTML, CSS, JavaScript, React, Bootstrap, Tailwind, Node.js, Express and MongoDB.",
  },
  "/experience": {
      title: "Experience - Muzammil Rahman | Full Stack Developer",
      description:
        "Hands-on development experience of Muzammil Rahman building real-world web applications and product interfaces.",
  },
  "/education": {
      title: "Education - Muzammil Rahman | Computer Science",
      description:
        "Educational background of Muzammil Rahman — Computer Science graduate with a strong practical focus on web development.",
  },
  "/certificates": {
      title: "Certificates - Muzammil Rahman | Developer Certifications",
      description:
        "Certificates and learning milestones for Muzammil Rahman in modern web development and supporting technologies.",
  },
  "/contact": {
      title: "Contact - Muzammil Rahman | Hire a Full Stack Developer",
      description:
        "Get in touch with Muzammil Rahman for freelance projects, collaboration, or hiring opportunities.",
  },
};

// Hook to update document title + meta description on route change
function SEOUpdater() {
  const location = useLocation();

  useEffect(() => {
    const meta = pageMeta[location.pathname] || {
        title: "Muzammil Rahman - Full Stack Developer",
        description:
          "Portfolio of Muzammil Rahman — Full Stack Developer specializing in MERN stack and modern web technologies.",
    };

    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute("content", meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", meta.description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl)
      ogUrl.setAttribute(
        "content",
        `${window.location.origin}${location.pathname}`,
      );

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical)
      canonical.setAttribute(
        "href",
        `${window.location.origin}${location.pathname}`,
      );
  }, [location]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <SEOUpdater />
      <div className="min-h-screen flex flex-col">
        <Background3D />
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/education" element={<Education />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/certificates" element={<Certificates />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

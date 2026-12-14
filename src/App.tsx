import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import type { RouteRecord } from "vite-react-ssg";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { ThemeProvider } from "./context/ThemeContext";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import FarmhouseArchitecture from "./pages/FarmhouseArchitecture";
import CorporateOfficeDesign from "./pages/CorporateOfficeDesign";
import ShowroomDesign from "./pages/ShowroomDesign";
import RestaurantCafeDesign from "./pages/RestaurantCafeDesign";
import CommercialArchitecture from "./pages/CommercialArchitecture";
import TurnkeyProjects from "./pages/TurnkeyProjects";
import InteriorDesign from "./pages/InteriorDesign";
import ArchitecturalDesign from "./pages/ArchitecturalDesign";
import Renovation from "./pages/Renovation";
import Visualization3D from "./pages/Visualization3d";

// import your data arrays (adjust names/paths to match your constants.ts)
import { PROJECTS, BLOG_POSTS } from "./constants";
import Seo from "./components/SEO";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function Layout() {
  return (
    <ThemeProvider>
      <ScrollToTop />
      <Seo />
      <div className="min-h-screen flex flex-col bg-background selection:bg-gold selection:text-primary">
        <Navbar />
        <main className="flex-grow">
          <Outlet />
        </main>
        <FloatingWhatsApp />
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "services", element: <Services /> },
      { path: "farmhouse-architecture", element: <FarmhouseArchitecture /> },
      { path: "corporate-office-design", element: <CorporateOfficeDesign /> },
      { path: "showroom-design", element: <ShowroomDesign /> },
      { path: "restaurant-cafe-design", element: <RestaurantCafeDesign /> },
      { path: "commercial-architecture", element: <CommercialArchitecture /> },
      { path: "turnkey-projects", element: <TurnkeyProjects /> },
      { path: "interior-design", element: <InteriorDesign /> },
      { path: "architectural-design", element: <ArchitecturalDesign /> },
      { path: "renovation", element: <Renovation /> },
      { path: "3d-visualization", element: <Visualization3D /> },
      { path: "projects", element: <Projects /> },
      {
        path: "projects/:slug",
        element: <ProjectDetail />,
        getStaticPaths: () => PROJECTS.map((p) => `projects/${p.slug}`),
      },
      { path: "contact", element: <Contact /> },
      { path: "blog", element: <Blog /> },
      {
        path: "blog/:slug",
        element: <BlogPost />,
        getStaticPaths: () => BLOG_POSTS.map((p) => `blog/${p.slug}`),
      },
      { path: "privacy-policy", element: <PrivacyPolicy /> },
      { path: "terms-of-service", element: <TermsOfService /> },
    ],
  },
];
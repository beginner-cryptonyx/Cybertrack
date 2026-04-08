import { Link, useLocation, useNavigate } from "react-router-dom";
import ResponsiveView from "./ResponsiveView";
import { ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { services } from "../data/services";

function DesktopNav() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const isActive = (path: string) => location.pathname.startsWith(path);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [showService, setShowService] = useState<boolean>(false);
  const activeClass = "text-white";
  const inactiveClass = "text-white/70 hover:text-white";
  

  return (
    <div
      className={`fixed top-0 z-50 w-full flex flex-row p-4 items-center justify-between ${scrolled ? "bg-cyber-navy/70 backdrop-blur-3xl" : ""}`}
    >
      <Link to={"/"} className="h-10">
        <img src="CyberTrackLogo.webp" alt="" className="h-10 ml-4" />
      </Link>
      <ul className="flex flex-row gap-6">
        <li
          className="nav-item flex flex-row items-center relative cursor-pointer hover:text-white text-white/70"
          onMouseEnter={() => setShowService(true)}
          onMouseLeave={() => setShowService(false)}
        >
          <a href="" className="z-50 group flex flex-row items-center relative cursor-pointer">
            <ChevronDown
              className={`text-sm w-4 mr-1 ${showService ? "rotate-180" : "rotate-0"} transition duration-300 ease-in-out`}
            ></ChevronDown>
            <span className="">Services</span>
          </a>
          <div
            className={`absolute top-0 z-10 pt-10 transiton duration-300 rounded-md ${showService ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          >
            <ul className="flex flex-col gap-3 bg-cyber-navy">
              {services.map((service) => (
                <Link
                to={`/services/${service.slug}`}
                  key={service.slug}
                  className="hover:bg-cyber-navy-2 p-3 px-10 rounded-lg"
                >
                  {service.name}
                </Link>
              ))}
            </ul>
          </div>
        </li>
        <li className="nav-item">
          <Link to={"/about"} className={`${isActive("/about") ? activeClass : inactiveClass}`}>
            About us
          </Link>
        </li>
        <li className="nav-item">
          <Link to={"/reach-us"} className={` ${isActive("/reach-us") ? activeClass : inactiveClass}`} >
            Reach Us
          </Link>
        </li>
      </ul>

      <button className="group bg-cyber-blue hover:bg-blue-600 px-3 py-2 rounded-lg font-semibold shadow-xl shadow-blue-500/20 cursor-pointer hover:scale-[101%] transition-all duration-300 hover:-translate-y-0.5">
        Get a Quote{" "}
        <span className="group-hover:translate-x-1 inline-block transition-all duration-300">
          →
        </span>
      </button>
    </div>
  );
}


export function MobileNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector("#hero");
      const heroHeight = hero?.getBoundingClientRect().height ?? 600;
      setScrolled(window.scrollY > heroHeight * 0.9);
    };
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <nav className={`fixed top-0 flex flex-row items-center justify-between left-0 right-0 z-50 px-4 py-3 transition-all duration-300
        ${isHome && !scrolled
          ? "bg-transparent"
          : "bg-[#1a2436]/90 backdrop-blur-md border-b border-white/10 shadow-sm"
        }`}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src="/CyberTrackLogo.webp" alt="CyberTrack" width={100} className="drop-shadow-[0_0_8px_rgba(45,212,191,0.8)]" />
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2 opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2 opacity-0" : ""}`} />
        </button>
      </nav>

      {/* Backdrop when user opens the menu*/}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300
          ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      {/* Drawer */}
      <div className={`fixed top-0 left-0 h-full w-72 bg-[#213c6e] z-50
        transition-transform duration-300 ease-in-out
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          {/* <span className="text-white font-bold text-lg"></span> */}
          <img src="/CyberTrackLogo.webp" alt="CyberTrack" width={100} />
          <button onClick={() => setMenuOpen(false)} className="text-white/60 hover:text-white text-2xl leading-none">✕</button>
        </div>

        {/* Links */}
        <nav className="overflow-y-auto h-full pb-24 px-6 py-4 flex flex-col">

          {[
            { label: "Home", href: "/" },
            { label: "About", href: "/about-us" },
            { label: "Contact", href: "/reach-us" },
          ].map(link => (
            <Link
              key={link.label}
              to={link.href}
              className="text-white font-medium py-3 border-b border-white/10 hover:text-teal-400 transition-colors"
            >
              {link.label}
            </Link>
          ))}

          <p className="text-white/40 text-xs uppercase tracking-widest mt-6 mb-3">Services</p>
          {services.map(s => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}}`}
              className="text-white/70 hover:text-teal-400 py-2 text-sm transition-colors border-b border-white/5"
            >
              {s.name}
            </Link>
          ))}

          <Link
            to="/contact"
            className="mt-8 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl text-center transition-colors"
          >
            Get a free quote
          </Link>

        </nav>
      </div>
    </>
  );
}


export default function Nav() {
  return <ResponsiveView mobile={<MobileNav/>} desktop={<DesktopNav />} />;
}

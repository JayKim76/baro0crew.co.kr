import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-background dark:bg-background flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 sticky top-0 z-50 border-b border-outline-variant">
      <div className="flex items-center gap-md">
        <Link className="flex items-center gap-2" to="/">
          <img
            alt="Baro Crew Academy Logo"
            className="h-8 w-auto object-contain"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_Hi4kQHbCDUXV3Sok62kw55f11ZdCAo9JkaB0HbjxKpiL8XLyvMsL9ZnqY1VwZDdlS7af1KFQTllAS1IoNqJSUIS0Xnkg_Dz1cbDGfKgZmSKq83Xnkv4dQC5P5f_fG1sOsC9dQgN3rEk-1PxGQDWg4YCSeCRGQSMEwo2VARsNNvcKpg6my5h-gKIeHywVpW2-v1HJ5wQjUjEG0U6nnytC9ivsFnzqnyhXZ0rwywfwRErjhZFqlUxEZMyT5JPQPK3-k2wXtJ8VcQ"
          />
          <span className="font-display-hero text-headline-sm uppercase tracking-tighter text-on-primary-container dark:text-on-primary-container">
            Baro Crew Academy
          </span>
        </Link>
      </div>
      <div className="hidden md:flex gap-md items-center">
        <Link className={`transition-colors duration-300 ${isActive("/about") ? "text-primary font-bold border-b-2 border-primary pb-1" : "text-on-surface-variant dark:text-on-surface-variant hover:text-secondary hover:text-primary"}`} to="/about">About</Link>
        <Link className={`transition-colors duration-300 ${isActive("/vision") ? "text-primary font-bold border-b-2 border-primary pb-1" : "text-on-surface-variant dark:text-on-surface-variant hover:text-secondary hover:text-primary"}`} to="/vision">Vision</Link>
        <Link className={`transition-colors duration-300 ${isActive("/curriculum") ? "text-primary font-bold border-b-2 border-primary pb-1" : "text-on-surface-variant dark:text-on-surface-variant hover:text-secondary hover:text-primary"}`} to="/curriculum">Curriculum</Link>
        <Link className="text-on-surface-variant dark:text-on-surface-variant hover:text-secondary hover:text-primary transition-colors duration-300" to="/">Admission</Link>
        <Link className="text-on-surface-variant dark:text-on-surface-variant hover:text-secondary hover:text-primary transition-colors duration-300" to="/">News</Link>
        <Link className="text-on-surface-variant dark:text-on-surface-variant hover:text-secondary hover:text-primary transition-colors duration-300" to="/">Contact</Link>
      </div>
      <div className="flex items-center">
        <button className="bg-primary-container text-on-primary-container px-4 py-2 rounded-lg font-headline-sm hover:opacity-80 transition-all duration-200">
          Join Academy
        </button>
      </div>
    </nav>
  );
}

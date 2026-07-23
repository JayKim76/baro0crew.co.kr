export default function Footer() {
  return (
    <footer className="bg-graphite-base dark:bg-graphite-base w-full px-margin-desktop py-xl flex flex-col md:flex-row justify-between items-start gap-lg border-t border-outline-variant">
      <div className="flex flex-col gap-4">
        <span className="font-display-hero text-headline-md text-primary">Baro Crew Academy</span>
        <p className="font-body-sm text-body-sm text-silver-mist">© 2024 Baro Crew Academy. All rights reserved. Master the flow.</p>
      </div>
      <div className="flex flex-col md:flex-row gap-lg">
        <div className="flex flex-col gap-2">
          <a className="font-body-sm text-body-sm text-silver-mist hover:text-secondary transition-colors duration-300" href="#">Privacy Policy</a>
          <a className="font-body-sm text-body-sm text-silver-mist hover:text-secondary transition-colors duration-300" href="#">Terms of Service</a>
          <a className="font-body-sm text-body-sm text-silver-mist hover:text-secondary transition-colors duration-300" href="#">FAQ</a>
          <a className="font-body-sm text-body-sm text-silver-mist hover:text-secondary transition-colors duration-300" href="#">Alumni Portal</a>
        </div>
      </div>
    </footer>
  );
}

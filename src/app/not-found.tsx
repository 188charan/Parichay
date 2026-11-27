import Link from "next/link";
import { Footer } from "@/components/chrome/Footer";

export const metadata = { title: "Off the map" };

export default function NotFound() {
  return (
    <>
      <main id="main" data-theme="ink" className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
        <svg aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.12]" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor">
          {Array.from({ length: 22 }, (_, i) => (
            <ellipse key={i} cx="560" cy="300" rx={30 + i * 26} ry={20 + i * 17} transform={`rotate(${i * 5} 560 300)`} />
          ))}
        </svg>
        <div className="wrap py-32">
          <p className="eyebrow"><b>404</b> Off the map</p>
          <h1 className="display mt-6 text-[clamp(4rem,15vw,15rem)]">
            Lost <span className="ital text-accent">the trail.</span>
          </h1>
          <p className="lede mt-8 max-w-md">
            This page isn’t on any of my maps. Head back to base camp and try another route.
          </p>
          <Link href="/" className="btn btn-solid mt-10">
            <span className="roll"><span>Return to base camp</span><span aria-hidden>Return to base camp</span></span>
            <span className="arrow">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M4 12 12 4M5.5 4H12v6.5" />
              </svg>
            </span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

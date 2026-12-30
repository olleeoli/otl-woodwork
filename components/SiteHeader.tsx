import Link from "next/link";
import AskWidget from "@/components/AskWidget";

/**
 * Three parts: capsules at the top of the page (logo and Start a Project), a
 * glass dock fixed to the bottom of the screen that holds the nav, and the
 * "Ask a question" pop-up.
 *
 * Pass "overlay" on a page that opens with a full photo, so the capsules sit
 * on top of it instead of above it.
 *
 * Nav anchors are written as "/#work" rather than "#work" so they still work
 * from pages other than the homepage — a bare "#work" on /shop just scrolls
 * to nothing.
 *
 * On narrow screens "nav-hide-sm" drops the links that are reachable by
 * scrolling the homepage, leaving Gallery / Shop / Custom.
 */
export default function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  return (
    <>
      <header className={overlay ? "site-top overlay" : "site-top"}>
        <Link href="/" className="glass brand">
          OTL Woodwork
        </Link>
        <Link href="/custom" className="btn btn-solid">
          Start a Project
        </Link>
      </header>
      <nav className="glass site-dock" aria-label="Main">
        <Link href="/#work" className="nav-hide-sm">
          Work
        </Link>
        <Link href="/#gallery">Gallery</Link>
        <Link href="/shop">Shop</Link>
        <Link href="/#process" className="nav-hide-sm">
          Process
        </Link>
        <Link href="/custom">Custom</Link>
        <Link href="/#contact" className="nav-hide-sm">
          Contact
        </Link>
      </nav>
      <AskWidget />
    </>
  );
}

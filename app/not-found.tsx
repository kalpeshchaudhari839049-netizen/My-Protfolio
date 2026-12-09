import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="section-kicker">404 / Page not found</p>
      <h1>This page is off the map.</h1>
      <Link className="button button-primary" href="/">Return to portfolio</Link>
    </main>
  );
}

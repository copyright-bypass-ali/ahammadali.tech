import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[70dvh] place-content-center py-32 text-center">
      <p className="font-mono text-[0.85rem] text-text-3">404</p>
      <h1 className="t-display mt-4 text-[clamp(2.4rem,6vw,4rem)] text-text">
        This page isn&apos;t here
        <span className="node" aria-hidden="true" />
      </h1>
      <p className="t-lead mx-auto mt-5 max-w-md">The link may be old or mistyped. Everything on the site starts from the home page.</p>
      <div className="mt-8">
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}

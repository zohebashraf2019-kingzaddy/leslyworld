import Link from "next/link";
export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-[1600px] flex-col justify-center px-5 pt-24 md:px-10">
      <p className="eyebrow text-champagne-deep">404</p>
      <h1 className="display mt-5 text-[clamp(3.5rem,10vw,9rem)]">Off the runway.</h1>
      <p className="mt-6 text-onyx/60">This page doesn&apos;t exist.</p>
      <Link href="/" className="btn btn-solid mt-10 w-fit">Back Home</Link>
    </section>
  );
}

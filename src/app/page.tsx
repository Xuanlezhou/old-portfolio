import Image from "next/image";
import Link from "next/link";
import Footer from "./components/footer";
import Navbar from "./components/navbar";

export default function Home() {
  return (
    <div>
      <Navbar />

      <main className="mx-auto max-w-5xl px-6">
        <section
          aria-labelledby="intro-heading"
          className="grid items-center gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-20"
        >
          <div>
            <h1
              id="intro-heading"
              className="text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              Mechanical Engineer
            </h1>

            <p className="mt-5 max-w-md text-lg leading-relaxed">
              Hi, I’m Xuanle. I design and prototype hardware for terahertz
              imaging systems at TeraDAR in Boston.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                href="/projects"
                className="rounded-md bg-[#26776b] px-5 py-3 font-medium text-white hover:bg-[#1e6158]"
              >
                View projects
              </Link>

              <a
                href="https://teradar.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 font-medium text-[#26776b] underline underline-offset-4 hover:text-[#1e6158]"
              >
                Watch the TeraDAR video
                <span aria-hidden="true"> ↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <Image
            src="/photos/profile.jpg"
            alt="Portrait of Xuanle"
            width={320}
            height={320}
            unoptimized
            className="aspect-square w-full max-w-xs rounded-2xl object-cover md:justify-self-end"
          />
        </section>

        <section
          aria-labelledby="about-heading"
          className="border-t border-black/10 py-10 md:py-14"
        >
          <h2 id="about-heading" className="text-2xl font-semibold">
            About me
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            I grew up in Singapore and used to take apart my Uniball Signo
            0.38 pens just to see how they worked. I went on to study
            mechanical engineering at Nanyang Technological University.
            Along the way, Google SketchUp became SolidWorks, and Plasticine
            became 3D-printed prototypes.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

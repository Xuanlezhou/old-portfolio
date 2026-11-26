import Navbar from "./components/navbar";
import Image from "next/image";
import Footer from "./components/footer";

export default function Home() {
  return (
    <div>
      <Navbar />

      <main className="px-6">
        <h1 className="my-8 text-center text-3xl font-light text-[#54c5b3]">
          Mechanical Engineer
        </h1>

        <div className="flex justify-center">
          <Image
            className="rounded-full"
            src="/photos/profile.jpg"
            alt="Portrait of Xuanle"
            width={200}
            height={200}
            unoptimized
          />
        </div>

        <div className="mt-5 flex flex-col items-center space-y-4 pb-8">
          <p className="max-w-3xl text-center">
            Hello! My name is Xuanle!
          </p>

          <p className="max-w-4xl text-center">
            I grew up in Singapore and studied mechanical engineering at
            Nanyang Technological University. Today, I design and prototype
            hardware for terahertz imaging systems at{" "}
            <a
              href="https://teradar.com/"
              className="underline underline-offset-4"
            >
              TeraDAR
            </a>{" "}
            in Boston.
          </p>

          <p className="max-w-3xl leading-loose sm:text-justify">
            I’ve been curious about how things work for as long as I can
            remember. As a kid, I used to take apart my Uni-ball Signo 0.38
            pens. My brother and I even tried to build a remote-controlled
            airplane together. Years later, in 2026, I became a private pilot!
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}

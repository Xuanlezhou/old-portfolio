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
            I grew up in Singapore and studied Mechanical Engineering at
            Nanyang Technological University. Today, I design and prototype
            hardware for terahertz imaging systems at TeraDAR in Boston.
          </p>

          <p className="max-w-3xl leading-loose sm:text-justify">
            I’ve been intrigued by how things work for as long as I can
            remember. I used to take apart my Uniball Signo 0.38 pens and
            tried to build a remote-controlled airplane with my brother.
            At NTU, I went from Google SketchUp to SolidWorks and from
            Plasticine to 3D-printed prototypes.
          </p>

          <a
            href="https://teradar.com/"
            className="underline underline-offset-4"
          >
            Watch the TeraDAR video on their website
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}

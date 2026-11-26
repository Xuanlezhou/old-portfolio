import Footer from "../../components/footer";
import Navbar from "../../components/navbar";
import Carousel, { Slides } from "@/app/components/carousel";
import ProjectDetail from "@/app/components/project-detail";

export default function Juicer() {
  const title = "Sugar Cane Juicer"
  const location = "Singapore"
  const dateRange = "Jan 2022 – May 2022"
  const content = (
    <span>
      This is a conceptual design for a two-roller sugar cane juice extraction machine.
      We carried out design calculations for sizing and selection of all the machine
      elements for the machine, including the motor, shaft coupling, shafts, gears,
      belts & pulleys, chains & sprockets, keys, plain ball bearings, retaining rings,
      coupling, etc. before creating a to-scale 3D mock up on Solidworks.
    </span>
  )
  const supplement = "This project was completed as part of the \"Machine Element Design\" module in NTU where students are required to come up with a design for Sugar Cane machines from scratch."
  const slides: Slides = [
    {
      url: "/photos/projects/juicer/photo-01.jpg",
      type: "image",
    },
    {
      url: "https://drive.google.com/file/d/1Gd_65fhleBInkkBZOrfssEvF2h-AR21D/preview",
      type: "iframe",
    },
    {
      url: "/photos/projects/juicer/photo-02.jpg",
      type: "image",
    },
    {
      url: "/photos/projects/juicer/photo-03.jpg",
      type: "image",
    },
    {
      url: "/photos/projects/juicer/photo-04.jpg",
      type: "image",
    },
    {
      url: "/photos/projects/juicer/photo-05.jpg",
      type: "image",
    },
    {
      url: "/photos/projects/juicer/photo-06.jpg",
      type: "image",
    },
  ];

  return (
    <div>
      <Navbar />
      <div className="flex justify-center">
        <Carousel slides={slides} />
      </div>
      <div className="flex justify-center">
        <ProjectDetail title={title} location={location} dateRange={dateRange} content={content} supplement={supplement} />
      </div>
      <Footer />
    </div>
  );
}

import { useLayoutEffect } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = [
  {
    title: "Rajasthan vs Assam — PPT",
    category: "Presentation · comparative analysis",
    tools:
      "Research and slide deck comparing Rajasthan and Assam across key themes; structured narrative and visuals for clear delivery.",
    image: "/projects/assam vs rajasthan.jpeg",
    alt: "Slide presentation — Rajasthan vs Assam comparative deck",
    link: "https://docs.google.com/document/d/12fqsi2w-iEU75-kmx2y7jZL1tXIFqSule2VlDWpedyU/edit?tab=t.0#heading=h.kthr0chaa0bq",
  },
  {
    title: "S G Corporate — report & assignment",
    category: "Corporate mobility · internship deliverables",
    tools:
      "Report and coursework aligned with S G Corporate Mobility; analysis and documentation supporting business and mobility themes.",
    image: "/projects/LML Dealership.jpeg",
    alt: "Corporate report and assignment deliverables",
    link: "https://docs.google.com/document/d/12ui1yQ8cux7CQsH1ESWakYegWcnKZPh0Z4V2SXTMbkc/edit?usp=drivesdk",
  },
  {
    title: "Patanjali — report & work",
    category: "Market project · 02/2024 – 03/2024",
    tools:
      "Patanjali Foods market assessment: availability, visibility at premium outlets, competitor benchmarking, and actionable insights.",
    image: "/projects/patanjali work.jpeg",
    alt: "Patanjali market visibility and assessment work",
    link: "https://docs.google.com/document/d/14C9biLOt2O8byG3BeEoR7P5n_pZK6-119-hoNG6hYqY/edit?tab=t.0",
  },
];

function computeWorkScrollWidth(): number {
  const boxes = document.getElementsByClassName("work-box");
  if (!boxes.length) return 0;
  const workContainer = document.querySelector(".work-container");
  if (!workContainer) return 0;
  const rectLeft = workContainer.getBoundingClientRect().left;
  const rect = boxes[0].getBoundingClientRect();
  const parentWidth = boxes[0].parentElement!.getBoundingClientRect().width;
  const padding = parseInt(window.getComputedStyle(boxes[0]).padding, 10) / 2;
  return rect.width * boxes.length - (rectLeft + parentWidth) + padding;
}

const Work = () => {
  useLayoutEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useGSAP(() => {
    if (window.innerWidth <= 900) return;

    const tween = gsap.to(".work-flex", {
      x: () => -computeWorkScrollWidth(),
      ease: "none",
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: () => `+=${Math.max(0, computeWorkScrollWidth())}`,
        scrub: true,
        pin: true,
        id: "work",
        invalidateOnRefresh: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Featured <span>Projects</span>
        </h2>
        <p className="work-hint">
          Scroll down while this section is pinned to move through all projects.
        </p>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Scope &amp; outcomes</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.alt} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;

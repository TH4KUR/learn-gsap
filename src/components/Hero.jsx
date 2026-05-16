"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText, ScrollTrigger } from "gsap/all";
import React, { useRef } from "react";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(SplitText, ScrollTrigger, useGSAP);
const Hero = () => {
  const videoRef = useRef();

  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const heroTextSplit = SplitText.create(".title", { type: "chars" });

    const paraLines = new SplitText(".subtitle", { type: "lines" });

    heroTextSplit.chars.forEach((el) => el.classList.add("text-gradient"));

    const tl = gsap.timeline({});

    tl.from(heroTextSplit.chars, {
      yPercent: 50,
      opacity: 0,
      stagger: 0.05,
      duration: 0.75,
      ease: "expo.out",
    });

    tl.from(
      paraLines.lines,
      {
        y: 20,
        opacity: 0,
        stagger: 0.05,
        duration: 0.7,
        ease: "power1.inOut",
      },
      "-=0.7",
    );

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
          markers: true,
        },
      })
      .to(".left-leaf", { y: -200 }, 0)
      .to(".right-leaf", { y: 300 }, 0);

    // video animation
    const startVal = isMobile ? "top 50%" : "center 60%";
    const endVal = isMobile ? "120% top" : "bottom top";

    const vidtl = gsap.timeline({
      scrollTrigger: {
        trigger: videoRef.current,
        start: startVal,
        end: endVal,
        scrub: true,
        pin: true,
      },
    });

    const video = videoRef.current;

    const handleMetadata = () => {
      vidtl.to(video, {
        currentTime: video.duration,
      });
    };

    if (video.readyState >= 1) {
      handleMetadata();
    } else {
      video.addEventListener("loadedmetadata", handleMetadata);
    }

    return () => {
      video.removeEventListener("loadedmetadata", handleMetadata);
      heroTextSplit.revert();
      paraLines.revert();
    };
  }, []);

  return (
    <>
      <section id="hero" className="noisy">
        <h1 className="title">MOET</h1>
        <img
          src="/images/hero-left-leaf.png"
          alt="l leaf"
          className="left-leaf"
        />
        <img
          src="/images/hero-right-leaf.png"
          alt="l leaf"
          className="right-leaf"
        />

        <div className="body">
          <div className="content">
            <div className=" space-y-5 hidden md:block">
              <p>Cool. Crisp. Classic.</p>
              <p className="subtitle">
                Sip the spirit <br /> of summer
              </p>
            </div>

            <div className="view-cocktails">
              <div className="subtitle">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Incidunt excepturi tempora vitae eaque pariatur libero dolorum
                ipsum et earum.
              </div>
              <a href="#cocktails">View Cocktails</a>
            </div>
          </div>
        </div>
      </section>
      <div className="video absolute top-0 left-0 w-full h-dvh">
        <video
          ref={videoRef}
          src="/videos/output.mp4"
          playsInline
          muted
          preload="auto"
        />
      </div>
    </>
  );
};

export default Hero;

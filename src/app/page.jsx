"use client";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import Image from "next/image";
import { useRef } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, useGSAP);
}

export default function Home() {
  const main = useRef();
  const smoother = useRef();

  useGSAP(() => {
    smoother.current = ScrollSmoother.create({
      smooth: 1,
      effects: true,
    });
    ScrollTrigger.refresh();
  }, []);

  return (
    <>
      <Nav />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main ref={main}>
            <Hero />
            <div className="h-dvh"></div>
          </main>
        </div>
      </div>
    </>
  );
}

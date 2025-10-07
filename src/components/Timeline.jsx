"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

export const Timeline = ({ data }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="c-space text-center section-spacing" ref={containerRef}>
      <h2 className="text-heading mb-12">Certificates</h2>

      <div ref={ref} className="relative pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center md:items-start justify-start pt-10 md:pt-40 md:gap-12"
          >
            {/* Sticky timeline bullet and text */}
            <div className="sticky top-40 z-40 flex flex-col items-center md:items-start w-full md:w-1/3 lg:max-w-sm md:pl-8">
              <div className="absolute flex items-center justify-center w-10 h-10 rounded-full -left-[15px] bg-midnight">
                <div className="w-4 h-4 p-2 border rounded-full bg-neutral-800 border-neutral-700" />
              </div>

              {/* Text */}
              <div className="flex flex-col gap-2 text-xl font-bold text-neutral-300 mt-6 md:mt-0 text-center md:text-left">
                <h3 className="text-2xl md:text-3xl">{item.title}</h3>
                <h3 className="text-xl md:text-3xl text-neutral-400">{item.issuer}</h3>
                <h3 className="text-lg md:text-3xl text-neutral-500">{item.date}</h3>
              </div>
            </div>

            {/* PDF embed */}
            <div className="relative w-full md:w-2/3 flex justify-center mt-6 md:mt-0">
              <iframe
                src={item.pdf}
                title={item.title}
                className="w-full max-w-md md:max-w-xl h-[400px] md:h-[500px] rounded-lg shadow-lg"
              ></iframe>
            </div>
          </div>
        ))}

        {/* Vertical timeline progress line */}
        <div
          style={{ height: height + "px" }}
          className="absolute md:left-1 left-1 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent via-neutral-700 to-transparent [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-purple-500 via-lavender/50 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

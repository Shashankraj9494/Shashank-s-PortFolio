import { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/FrameWorks";
import React, { memo } from "react";

const About = () => {
  const grid2Container = useRef();

  return (
    <section className="c-space section-spacing" id="about">
      <h2 className="text-heading">About Me</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1: Intro */}
        <div className="flex items-end grid-default-color grid-1 relative">
          <img
            src="assets/coding-pov.png"
            className="absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"
            alt="Coding POV"
          />
          <div className="z-10">
            <p className="headtext">Hi, I'm Chandracharrya Shashank Raju</p>
            <p className="subtext">
              A passionate Full Stack Developer with hands-on experience building modern, scalable web applications using React, Node.js, and MongoDB. I love turning ideas into interactive digital experiences.
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo" />
        </div>

        {/* Grid 2: Clean Skills Section */}
        <div className="grid-default-color grid-2 relative flex items-center justify-center p-4 h-[30rem] md:h-[35rem] lg:h-[40rem]">
          <p className="absolute text-5xl text-gray-500 font-bold">CODE IS CRAFT</p>

          {/* Floating Skill Cards */}
          <div className="absolute top-8 left-10">
            <Card
              style={{ rotate: "10deg", backgroundColor: "#FFD700" }}
              text="Problem Solving"
            />
          </div>
          <div className="absolute top-24 right-12">
            <Card
              style={{ rotate: "-15deg", backgroundColor: "#FF69B4" }}
              text="Clean Code"
            />
          </div>
          <div className="absolute bottom-16 left-20">
            <Card
              style={{ rotate: "5deg", backgroundColor: "#1E90FF" }}
              text="Reusable Components"
            />
          </div>
          <div className="absolute bottom-8 right-28">
            <Card
              style={{ rotate: "-10deg", backgroundColor: "#32CD32" }}
              text="Optimized APIs"
            />
          </div>
          <div className="absolute top-32 left-1/2 transform -translate-x-1/2">
            <Card
              style={{ rotate: "0deg", backgroundColor: "#FF8C00" }}
              text="SRP"
            />
          </div>
        </div>

        {/* Grid 3: Time Zone */}
        <div className="grid-black-color grid-3 relative">
          <div className="z-10 w-[50%]">
            <p className="headtext">Time Zone</p>
            <p className="subtext">
              I'm based in Hyderabad, India (IST, UTC+5:30), open to collaboration worldwide 🌍
            </p>
          </div>
          <figure className="absolute left-[30%] top-[10%]">
            <Globe />
          </figure>
        </div>

        {/* Grid 4: Contact */}
        <div className="grid-special-color grid-4 flex flex-col items-center justify-center gap-4">
          <p className="text-center headtext">
            Do you want to start a project together?
          </p>
          <CopyEmailButton />
        </div>

        {/* Grid 5: Tech Stack */}
        <div className="grid-default-color grid-5 relative">
          <div className="z-10 w-[50%]">
            <p className="headtext">Tech Stack</p>
            <p className="subtext">
              Skilled in JavaScript, ReactJS, Node.js, Express, MongoDB, MySQL, and Python.  
              I build applications with a focus on performance, scalability, and clean architecture.
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
            <Frameworks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(About);

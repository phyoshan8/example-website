import React from "react";
import student from "../assets/images/banner-right-image.png";

// Assuming you pass the necessary content and image source as props
const HeroSection = ({
  welcomeText = "Welcome To Our School",
  headingPart1 = "Best Place To Learn",
  headingPart2 = "Graphic Design!",
  ctaText = "JOIN US NOW!",
  // Use the imported image directly as the default value for imageSrc
  imageSrc = student,
  altText = "Smiling student holding a book",
}) => {
  return (
    <section className="bg-background relative z-10 overflow-hidden py-16 md:py-24">
      {/* Container for content and image alignment */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center lg:flex-row lg:justify-between">
          {/* 1. LEFT CONTENT COLUMN (Text and CTA) */}
          <div className="mb-10 lg:mb-0 lg:w-1/2">
            {/* Welcome Text */}
            <p className="mb-2 text-sm font-light tracking-wider text-gray-700">
              {welcomeText}
            </p>

            {/* Main Heading */}
            <h1 className="text-5xl leading-tight font-extrabold tracking-tighter md:text-6xl lg:text-7xl">
              {headingPart1}
              <br />

              {/* Pink/Purple linear Text - FIX: Changed bg-linear-to-r to bg-gradient-to-r */}
              <span className="bg-linear-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
                {headingPart2}
              </span>
            </h1>

            {/* CTA Button - FIX: Changed bg-linear-to-r to bg-linear-to-r */}
            <button
              className="mt-8 rounded-lg bg-linear-to-r from-pink-300 to-pink-400 px-8 py-3 text-sm font-semibold tracking-wider text-white uppercase shadow-md transition duration-300 hover:from-pink-400 hover:to-pink-500"
              style={{ padding: "0.75rem 2rem" }}
            >
              {ctaText}
            </button>
          </div>

          {/* 2. RIGHT IMAGE COLUMN (Image and Abstract Graphics) */}
          <div className="relative flex justify-center lg:w-1/2 lg:justify-end">
            {/* 🔴 Background Illustration/Blobs (The Wavy Shapes) */}
            <div
              className="absolute top-1/2 left-1/2 hidden h-96 w-full max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-r from-pink-200 to-purple-200 opacity-70 blur-3xl md:block"
              style={{
                // Approximation of the wavy shape
                clipPath: "polygon(0% 0%, 75% 0%, 100% 100%, 25% 100%)",
                transform: "translate(-50%, -50%) rotate(15deg)",
              }}
            ></div>

            {/* ⚪ Dotted Pattern - FIX: Changed radial-linear to radial-linear */}
            <div
              className="absolute top-0 right-0 hidden h-48 w-48 rounded-full opacity-50 md:block"
              style={{
                backgroundImage: "radial-linear(#C4B5FD 10%, transparent 10%)",
                backgroundSize: "15px 15px",
                top: "20px",
                right: "20px",
              }}
            ></div>

            {/* The main image (The smiling student) */}
            <div className="relative z-10 w-full max-w-md">
              <img
                // Since `student` is imported directly, you don't need String() or braces here
                src={imageSrc}
                alt={altText}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* The code for the two left circular graphic div elements 
        has been successfully removed from this final version.
      */}
    </section>
  );
};

export default HeroSection;

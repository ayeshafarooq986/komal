import React, { FC } from "react";

// Arrow function with FC type
const About: FC = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-white text-center">
      {/* Image */}
      <img
        src="/img.jpg"
        alt="About"
        width={150}
        height={150}
        className="rounded-full shadow-xl mb-6 border-2 border-green-400"
      />

      {/* Heading */}
      <h2 className="text-4xl font-extrabold text-green-600">About Us</h2>

      {/* Paragraph */}
      <p className="mt-3 text-gray-600 text-lg max-w-2xl leading-loose">
        This page introduces our team and our goals.  
        We love clean, modern, and responsive web design.  
        Every project is built with attention to detail and quality.  
        Our mission is to help others learn and grow in coding.
      </p>
    </section>
  );
};

export default About;

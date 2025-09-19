import React from "react";

// Default export with normal function
export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center">
      {/* Image */}
      <img
        src="/img.jpg"
        alt="Home"
        width={150}
        height={150}
        className="rounded-full shadow-lg mb-6 border-4 border-blue-300"
      />

      {/* Heading */}
      <h1 className="text-5xl font-bold text-blue-600">Welcome to Home Page</h1>

      {/* Paragraph */}
      <p className="mt-4 text-lg text-gray-700 max-w-xl leading-relaxed">
        This is the main landing page of our website.  
        We are building this app with Next.js 15 and TailwindCSS.  
        The code is written in TypeScript for better type safety.  
        Our goal is to make coding simple and structured.
      </p>
    </main>
  );
}

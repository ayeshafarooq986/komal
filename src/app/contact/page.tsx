import React from "react";

// Named function component
function Contact() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center">
      {/* Image */}
      <img
        src="/img.jpg"
        alt="Contact"
        width={150}
        height={150}
        className="rounded-full shadow-md mb-6 border-4 border-red-300"
      />

      {/* Heading */}
      <h1 className="text-4xl font-semibold text-red-600">Contact Us</h1>

      {/* Paragraph */}
      <p className="mt-4 text-md text-gray-700 max-w-md leading-relaxed">
        This is the contact page where you can reach us.  
        We welcome your feedback and suggestions anytime.  
        Communication is the key to improvement.  
        Let’s build great things together!
      </p>
    </div>
  );
}

export default Contact;

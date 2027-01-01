
import React from "react";

const About = () => {
  return (
    <div className="max-w-4xl mx-auto my-10 px-5">
      <div className="bg-zinc-900 border border-white/5 rounded-xl p-6 md:p-10 text-zinc-400 leading-7">

        <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6">
          About GoShop
        </h2>

        <p className="mb-5">
          Welcome to GoShop, your one-stop online shopping destination.
          Our goal is to make shopping simple, convenient, and enjoyable
          by bringing a variety of products together in one place.
        </p>

        <h4 className="text-orange-500 font-semibold text-lg mb-2">
          Our Mission
        </h4>
        <p className="mb-6">
          We aim to provide a smooth and reliable shopping experience with
          an easy-to-use platform, a wide range of products, and a
          convenient ordering process.
        </p>

        <h4 className="text-orange-500 font-semibold text-lg mb-2">
          What We Offer
        </h4>
        <p className="mb-6">
          GoShop allows customers to explore products, view product details,
          add items to their cart, and place orders through a simple
          shopping experience.
        </p>

        <h4 className="text-orange-500 font-semibold text-lg mb-2">
          Our Commitment
        </h4>
        <p>
          We strive to make online shopping straightforward and accessible.
          Customer satisfaction and a smooth shopping experience remain
          our priorities.
        </p>

      </div>
    </div>
  );
};

export default About;

import React from "react";

export default function Counter() {
  return (
    <div className="relative min-h-[60vh] w-full">
      <img
        src="/src/assets/counter-banner.jpg"
        className="w-full h-full object-cover absolute inset-0"
        alt=""
      />

      <div className="absolute inset-0 bg-black opacity-30"></div>

      <div
        className="absolute inset-0 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20  text-white
      "
      >
        <div className="flex flex-col items-center">
          <h1 className="text-5xl font-bold">90K+</h1>
          <h3 className="text-xl font-medium">Listings</h3>
        </div>

        <div className="flex flex-col items-center">
          <h1 className="text-5xl font-bold">40K+</h1>
          <h3 className="text-xl font-medium">Listing Categories</h3>
        </div>

        <div className="flex flex-col items-center">
          <h1 className="text-5xl font-bold">65K+</h1>
          <h3 className="text-xl font-medium">Visitors</h3>
        </div>

        <div className="flex flex-col items-center">
          <h1 className="text-5xl font-bold">50K+</h1>
          <h3 className="text-xl font-medium">Happy Clients</h3>
        </div>
      </div>
    </div>
  );
}

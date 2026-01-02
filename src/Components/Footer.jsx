import { Facebook, LinkedinIcon, PhoneCall, Twitter } from "lucide-react";
import React from "react";
import { FaGooglePlus } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <div className="mt-10 mb-10 px-6">
        <nav className="flex flex-col md:flex-row items-center w-full border-b border-[#e8e1e1] pb-6">
          <a
            href=""
            className="text-[1.4rem] font-bold md:mr-auto mb-4 md:mb-0"
          >
            List<span className="text-orange-600">Race</span>
          </a>

          <ul className="flex flex-wrap justify-center md:justify-end gap-6 text-sm text-[#859098] uppercase font-medium">
            <li className="cursor-pointer hover:text-[#ff7075] transition">
              <a href="#Home">Home</a>
            </li>
            <li className="cursor-pointer hover:text-[#ff7075] transition">
              <a href="#How it Works">How it Works</a>
            </li>
            <li className="cursor-pointer hover:text-[#ff7075] transition">
              <a href="#Explore">Explore</a>
            </li>
            <li className="cursor-pointer hover:text-[#ff7075] transition">
              <a href="#Review">Review</a>
            </li>
            <li className="cursor-pointer hover:text-[#ff7075] transition">
              <a href="#Blog">Blog</a>
            </li>
            <li className="cursor-pointer hover:text-[#ff7075] transition">
              <a href="#Contact">Contact</a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-10 pb-7 text-[#859098]">
        <span>©copyright. designed and developed by themesine</span>

        <div className="flex items-center gap-5">
          <span className="flex items-center gap-2 cursor-pointer hover:text-[#363636] transition">
            <PhoneCall size={17} /> +1 (222) 777 8888
          </span>

          <div className="flex gap-2">
            <Facebook
              size={30}
              className="bg-[#eef2f6] rounded-full p-2 cursor-pointer hover:text-[#363636] transition"
            />
            <Twitter
              size={30}
              className="bg-[#eef2f6] rounded-full p-2 cursor-pointer hover:text-[#363636] transition"
            />
            <LinkedinIcon
              size={30}
              className="bg-[#eef2f6] rounded-full p-2 cursor-pointer hover:text-[#363636] transition"
            />
            <FaGooglePlus
              size={30}
              className="bg-[#eef2f6] rounded-full p-2 cursor-pointer hover:text-[#363636] transition"
            />
          </div>
        </div>
      </div>
    </>
  );
}

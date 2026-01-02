import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0  w-full bg-white  md:px-15 md:justify-between mx-auto shadow-lg  z-50  py-3 px-10 md:h-20 md:items-center h-auto  flex ">
      <div className="">
        <a href="#" className="text-[22px] font-bold">
          List<span className="text-orange-600">Race</span>
        </a>
      </div>

      <ul
        className={`  
        flex md:items-center md:justify-center md:gap-9 md:flex-row flex-col
        gap-4 text-sm pr-25 pt-12 md:pr-0 md:pt-0 md:w-fit w-full text-gray-800 uppercase font-medium
        text-center pb-1 
        transition-all duration-700 ease-initial
        ${open ? "opacity-100 max-h-screen" : "opacity-0 max-h-0 overflow-hidden"}
        md:opacity-100 md:max-h-none md:flex
        `}
      >
        <li onClick={() => setOpen(false)} className="hover:text-[#ff7075] cursor-pointer ">
          <a href="#Home">Home</a>
        </li>
        <li onClick={() => setOpen(false)} className="hover:text-[#ff7075] cursor-pointer ">
          <a href="#How it Works">How it Works</a>
        </li>
        <li onClick={() => setOpen(false)} className="hover:text-[#ff7075] cursor-pointer">
          <a href="#Explore">Explore</a>
        </li>
        <li onClick={() => setOpen(false)} className="hover:text-[#ff7075] cursor-pointer">
          <a href="#Review">Review</a>
        </li>
        <li onClick={() => setOpen(false)} className="hover:text-[#ff7075] cursor-pointer">
          <a href="#Blog">Blog</a>
        </li>
        <li onClick={() => setOpen(false)} className="hover:text-[#ff7075] cursor-pointer">
          <a href="#Contact">Contact</a>
        </li>
      </ul>

      <div
        className="md:hidden cursor-pointer relative"
        onClick={() => setOpen(!open)}
      >
        {!open ? (
          <Menu className="border h-9 w-9 border-[#522f30] fixed right-10 top-2 text-[#ff7075]" />
        ) : (
          <X className="text-[#ff7075] fixed border border-[#522f30] right-10 top-2 h-9 w-9" />
        )}
      </div>
    </nav>
  );
}

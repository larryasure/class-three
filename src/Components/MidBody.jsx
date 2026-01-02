import React from "react";
import { Building2 } from "lucide-react";
import { BiBulb } from "react-icons/bi";

let Info = [
  {
    id: 1,
    icon: <BiBulb size={70} />,
    desc: "Choose What to Do",
    description:
      "Lorem ipsum dolor sit amet, consecte adipisicing elit, sed do eiusmod tempor incididunt ut laboremagna aliqua.",
  },

  {
    id: 2,
    icon: <Building2 size={70} />,
    desc: "Find what you Want",
    description:
      "Lorem ipsum dolor sit amet, consecte adipisicing elit, sed do eiusmod tempor incididunt ut laboremagna aliqua.",
  },
  {
    id: 3,
    icon: <Building2 size={70} />,
    desc: "Explore amazing Place",
    description:
      "Lorem ipsum dolor sit amet, consecte adipisicing elit, sed do eiusmod tempor incididunt ut laboremagna aliqua.",
  },
];

export default function MidBody() {
  return (
    <div className=" mt-15 mb-15 h-min-[80vh] " id="How it Works">
      <div className="howItW my-18 flex flex-col text-center  gap-5">
        <h1 className="text-[#505866]  text-2xl font-medium uppercase ">
          how it works
        </h1>
        <p className="text-[#767F86] text-[16px] md:text-[18px] font-normal ">
          Learn More about how our website works
        </p>
      </div>

      <div className=" justify-center items-center flex flex-col md:flex-row md:gap-8 gap-4  px-12 md-px-6 w-full  ">
        {Info.map((myList) => (
          <div
            key={myList.id}
            className="min-h-[380px] md:px-8  w-full text-center bg-white transition duration-700 hover:text-white  group hover:bg-[#fd444b] rounded-xl shadow-xl mb-2 items-center flex justify-center flex-col cursor-pointer  gap-3 md:gap-5"
          >
            <span className="flex items-center  justify-center m-2.5  bg-[#eee] group-hover:text-[#fd444b] rounded-full h-[100px] w-[100px]  ">
              {myList.icon}
            </span>
            <span className="text-[20px]  ">{myList.desc} </span>
            <span>{myList.description} </span>
            <button className="group-hover:text-[#fd444b] border font-thin text-[14px] text-[#656565]  border-[#c9c9c9] group-hover:bg-white py-2 px-4 rounded-sm transition duration-800 ">
              Read More
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

import { List, LocateFixed, Search, Building2, Backpack } from "lucide-react";

const Users = [
  {
    id: 1,
    icon: <Building2 />,
    description: "resturent",
    listing: "150 listings",
  },
  {
    id: 2,
    icon: <Backpack />,
    description: "destination",
    listing: "214 listings",
  },
  { id: 3, icon: <Backpack />, description: "Hotels", listing: "184 listings" },
  {
    id: 4,
    icon: <Building2 />,
    description: "Health care",
    listing: "200 listings",
  },
  {
    id: 5,
    icon: <Building2 />,
    description: "resturent",
    listing: "150 listings",
  },
];

export default function Hero() {
  return (
    <>
    <div className="relative min-h-70vh bg-[url(./assets/banner.jpg)] bg-cover bg-center gap-10 flex flex-col pb-10" id="Home">
      <div className="absolute inset-0 bg-[#1b3244ac]" />

      <div className="relative flex flex-col justify-center items-center text-center gap-8 px-4 md:pt-45 pt-30 pb-20">
        <h1 className="text-4xl md:text-5xl font-bold text-white uppercase leading-snug">
          best place to find and explore <br /> that all you need
        </h1>
        <p className="text-white text-base md:text-lg max-w-xl">
          Find Best Place, Restaurant, Hotel, Real State and many more things in
          just one click
        </p>
      </div>

      <div className="relative z-20 w-full flex justify-center px-4 -mt-24 ">
        <div className="w-full max-w-4xl rounded-md shadow-lg flex flex-col  gap-5 md:gap-0 md:flex-row divide-y md:divide-y-0 md:divide-x">
          <div className="flex items-center gap-3 p-4 bg-white w-full">
            <label className="text-lg font-semibold">What?</label>

            <input
              type="text"
              className="flex-1 text-sm  font-semibold  text-[#2f2f2f] outline-none"
              placeholder="Ex: Place, Restaurant, Food, Automobile"
            />
            <List size={20} className="text-gray-600" />
          </div>

          <div className="flex items-center gap-3 bg-white p-4 w-full">
            <label className="text-lg font-semibold">Location</label>
            <input
              type="text"
              className="flex-1 text-sm font-semibold text-[#484848] outline-none"
              placeholder="Ex: London, New-York, Rome"
            />
            <LocateFixed size={20} className="text-gray-600" />
          </div>

          <button className="bg-[#fd444b] text-white flex items-center justify-center gap-2 p-4 w-full md:w-40 font-medium cursor-pointer">
            Search
            <Search size={18} />
          </button>
        </div>
        </div>
        

      <div className=" grid grid-cols-2 z-20 sm:grid-cols-3 lg:flex  gap-5 pl-3 pr-3  justify-center md:mt-20  ">
        {Users.map((user) => (
          <div
            key={user.id}
            className="h-[180px] w-[180px]  gap-2 bg-white shadow-2xl flex flex-col items-center justify-center rounded-md hover:bg-[#fd444b] hover:text-white transition duration-500 cursor-pointer"
          >
            <span className="mb-3">{user.icon}</span>
            <span className="font-semibold">{user.description}</span>
            <span className="text-[#6d6d6d] group-hover:text-white transition duration-500">
              {user.listing}
            </span>
          </div>
        ))}
        </div>
    </div>
        
    </>
  );
}

import {
  Bookmark,
  Download,
  Expand,
  Heart,
  Locate,
  LocateFixed,
  LocationEdit,
  MapPin,
} from "lucide-react";
import React from "react";

export default function Explore() {
  const Restaurents = [
    {
      id: 1,
      name: "Tommy helfinger Bar",
      img: "src/assets/e1.jpg",
      Badge: "Best Rated",
      Rating: "5.0",
      RatingBg:"#70a9ff",
      Reviews: "8 ratings",
      PriceRange: "5$ - 300$",
      Category: "Restausrant",
      review2:
        " Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed doeiusmod tempor incid ut labore et dolore magna aliqua....",
    },

    {
      id: 2,
      name: "swim and dine resort",
      img: "src/assets/e2.jpg",
      Badge: "Featured",
      Rating: "4.5",
      RatingBg:"#00c61c",
      Reviews: "8 ratings",
      PriceRange: "50$ - 500$",
      Category: "Hotel",
      review2:
        " Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed doeiusmod tempor incid ut labore et dolore magna aliqua....",
    },

    {
      id: 3,
      name: "Europe Tour",
      img: "src/assets/e3.jpg",
      Badge: "Best Rated",
      Rating: "5.0",
      RatingBg:"#ffcc5d",
      Reviews: "8 ratings",
      PriceRange: "5k$ - 10k$",
      Category: "Destination",
      review2:
        " Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed doeiusmod tempor incid ut labore et dolore magna aliqua....",
    },

    {
      id: 4,
      name: "banglow with swiming pool",
      img: "src/assets/e4.jpg",
      Badge: "Most Viewed",
      Rating: "5.0",
      RatingBg:"#bd70ff",
      Reviews: "15 ratings",
      PriceRange: "10k$ - 15k$",
      Category: "Real Estate",
      review2:
        " Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed doeiusmod tempor incid ut labore et dolore magna aliqua....",
    },

    {
      id: 5,
      name: "Vintage Car Expo",
      img: "src/assets/e5.jpg",
      Badge: "Most Viewed",
      Rating: "4.2",
      RatingBg:"#00c61c",
      Reviews: "10 ratings",
      PriceRange: "500$ - 800$",
      Category: "Automation",
      review2:
        " Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed doeiusmod tempor incid ut labore et dolore magna aliqua....",
    },

    {
      id: 6,
      name: "Thailand Tour",
      img: "src/assets/e6.jpg",
      Badge: "Best Rated",
      Rating: "5.0",
      RatingBg:"#ff7a40",
      Reviews: "15 ratings",
      PriceRange: "5k$ - 10k$",
      Category: "Automation",
      review2:
        " Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed doeiusmod tempor incid ut labore et dolore magna aliqua....",
    },
  ];

  return (
    <div className="bg-[#f8fafb] " id="Explore">
      <div className="howItW my-18 flex flex-col  text-center  gap-5 ">
        <h1 className="text-[#505866]  text-2xl md:text-3xl font-medium uppercase mt-12  ">
          explore
        </h1>
        <p className="text-[#767F86] text-[16px]  md:text[18px] font-normal  ">
          Explore New place, food, culture around the world and many more
        </p>
      </div>

      <div className="class bg-[#f8fafb] h-auto flex flex-col md:flex-row md:flex-wrap pr-4 md:px-10 w-full gap-3  ">
        {/* {Restaurents.map((Restaurent) => )} */}

        {Restaurents.map((shop) => (
          <div
            key={shop.id}
            className="w-[349px]  overflow-hidden mb-9 ml-5 shadow hover:shadow-2xl transition-shadow bg-white rounded-2xl pb-2   "
          >
            {/* {image container} */}
            <div className="imgC relative w-full h-auto overflow-hidden ">
              <img
                className="h-full w-full object-cover cursor-pointer hover:scale-105 transition-all duration-1000 "
                src={shop.img}
                alt="IMage"
              />
              <span className="absolute bottom-3 left-3 text-[white] bg-[#ff545a]  text-[12px] px-2 rounded-sm   ">
                {shop.Badge}
              </span>

              <div className="absolute bottom-3 right-5 gap-4 flex  w-14     ">
                <Expand className="hover:text-blue-600 cursor-pointer hover:duration-400 bg-black text-white " />

                <Bookmark className="hover:text-blue-600 hover:duration-400 cursor-pointer bg-black text-white " />
              </div>
            </div>
            {/* {Text Content} */}
            <div className="content p-2 ">
              <h3 className="mb-2 text-gray-900 font-semibold capitalize  text-lg px-3 md:px-1  ">
                {shop.name}
              </h3>
              <p className="flex  gap-2 text-[13px] md:text[9px] items-center px-1 my-3 ">
                <span className="px-1 py-1 text-white bg-blue-500  rounded-sm text-[11px] font-semibold " style={{backgroundColor: shop.RatingBg}}>
                  {shop.Rating}
                </span>
                <a className="text-[#777F85] text-[13px] md:text[10px]   " href="">
                  {shop.Reviews}
                </a>
                <span className="text-[#777F85] border-l px-2 text-[13px] md:text[9px] ">
                  form
                  <span className="text-[#F63138]  border-[#777F85] border-r px-1 ">
                   {shop.PriceRange}
                  </span>
                </span>
                <a className="text-[#777F85]  " href="">
                  {shop.Category}
                </a>
              </p>

              <div className="flex gap-3   border-[#cbcbcb] border-b mb-3.5 pb-6 ">
                <div className="my-3  w-22 h-7.5 ">
                  <img
                    className=" w-full h-full"
                    src="/src/assets/c1.png"
                    alt="icon"
                  />
                </div>
                <p className="text-[14px] md:text[13px]  leading-relaxed font-md text-[#767f86] ">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed
                  do eiusmod tempor incid ut labore et dolore magna aliqua....
                </p>
              </div>

              <div className="close flex justify-between items-center ">
                <span className="text-[14px] text-[#F63138] group cursor-pointer ">
                  Close Now
                </span>
                <div className="flex gap-3.5 ">
                  <MapPin
                    className="group:hover:text-red cursor-pointer   transition duration-500 "
                    size={14}
                  />
                  <Download
                    className="hover:text-[#f63138] cursor-pointer transition duration-500  "
                    size={14}
                  />
                  <Heart
                    className="hover:text-[#f63138]   cursor-pointer transition duration-500  "
                    size={14}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

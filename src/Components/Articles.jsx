import React from "react";

export default function Articles() {
  const Articles = [
    {
      id: 1,
      img: "/src/assets/b1.jpg",
      PostedBy: "Admin",
      date: "March 2018",
      content:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit.Fugiat facilis voluptas exercitationem officiis velit culpa esse, veniam sapiente dolore..",
    },
    {
      id: 2,
      img: "/src/assets/b2.jpg",
      PostedBy: "Sarah",
      date: "April 2018",
      content:
        "Discover the best neighborhoods in your city with our comprehensive guide. Find out which areas offer the best amenities, schools, and community vibes for your lifestyle.",
    },
    {
      id: 3,
      img: "/src/assets/b3.jpg",
      PostedBy: "John",
      date: "May 2018",
      content:
        "Investment tips for first-time home buyers. Learn about financing options, down payments, and how to negotiate the best deals in today's real estate market.",
    },
  ];

  return (
    <>
      <div className="md:mb-20 " id="Blog">
        <div className="howItW my-10 flex flex-col text-center  gap-5   ">
          <h1 className="text-[#505866]  text-2xl font-medium uppercase md:mt-12  ">
            news and articles
          </h1>
          <p className="text-[#767F86] text-[16px] font-normal  ">
            Always upto date with our latest News and Articles
          </p>
        </div>
        <div className="md:px-20 pr-2 pl-3 w-full flex  flex-col  gap-7  md:flex-row ">
          {Articles.map((arts) => (
            <div className=" w-[380px] pb-2 h-auto group ">
              <div>
                <img
                  src={arts.img}
                  alt="articleiimg"
                  className="cursor-pointer hover:shadow-2xl  duration-200"
                />
              </div>
              <div className=" hover:shadow-2xl shadow-lg py-3 text-left pl-5 pr-2 rounded-b-md bg-[#ffffff] ">
                <a
                  className="text-[18px] font-medium  group-hover:text-[#F63138] duration-400  "
                  href=""
                >
                  How to find your desired place more quickly
                </a>
                <h4 className=" flex  gap-2 text-[14px] text-[#8F949D] font-normal mt-3 mb-3 ">
                  Posted By
                  <p className="text-black border-r pr-4  ">
                    <span className=""> {arts.PostedBy}</span>
                  </p>
                  <span>{arts.date}</span>
                </h4>
                <p className="leading-relaxed text-[14px] text-[#767F86]">
                  {arts.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

import React from "react";

export default function Contact() {
  return (
    <>
      <div className="bg-[#f8fafb] h-min-[90vh] pb-15" id="Contact">
        <div className="howItW md:my-18 flex flex-col text-center  gap-5    ">
          <h1 className="text-black  text-2xl font-semibold uppercase md:mt-30 mt-15  ">
            do you want to add your business listing with us?
          </h1>
          <p className="text-[#767F86] md:text-[16px]  font-medium  ">
            Listrace offer you to list your business with us and we very much
            able to promote your Business.
          </p>
        </div>

        <div className="mt-10 flex justify-center pr-3 pl-3  items-center group ">
          <input
            type="text"
            placeholder="Enter Your email Here"
          className="bg-white h-16 shadow-lg rounded-l-sm pl-3 pr-3 outline-0 md:w-120  text-[#151616] group-hover:shadow-2xl "
          />
          <div
            className="h-16 bg-[#ff545a] text-white pr-3 w-40 rounded-r-sm 
               flex justify-center items-center shadow-md group-hover:shadow-xl group-hover:bg-[#f3151d] "
          >
            <h3 className="text-center ">Create Account</h3>
          </div>
        </div>
      </div>
    </>
  );
}

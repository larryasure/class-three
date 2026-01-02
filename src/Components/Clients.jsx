import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import {  Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function Clients() {

  const clients = [
    {
      id: 1,
      img: "/src/assets/c1.png",
      Name: "Tom Leankar",
      ratings: 5,
      location: 'London, Uk ',
      review:
        " Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sit quaerat beatae dolorem, voluptatem et sint consequatur totam cupiditate.",
    },
    {
      id: 2,
      img: "/src/assets/c2.png",
      Name: "Tom Leankar",
      location: "Sydney, Australia",
      ratings: 4,
      review:
        " Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis eaque",
    },
    {
      id: 3,
      img: "/src/assets/c3.png",
      Name: "Emma Dupont",
      location: "Paris, France",
      ratings: 5,
      review:
        " Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sit quaerat beatae dolorem, voluptatem et sint consequatur totam  cupiditate.",
    },
    {
      id: 4,
      img: "/src/assets/c4.png",
      Name: "Lukas Schneider",
      location: "Berlin, Germany",
      ratings: 4,
      review:
        " Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis eaque",
    },
    {
      id: 5,
      img: "/src/assets/c1.png",
      Name: "Giulia Romano",
      location: "Rome, Italy",
      ratings: 5,
      review:
        " Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sit quaerat beatae dolorem, voluptatem et sint consequatur totam cupiditate.",
    },
    {
      id: 6,
      img: "/src/assets/c2.png",
      Name: "Carlos Alvarez",
      location: "Madrid, Spain ",
      ratings: 2,
      review:
        " Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis eaque",
    },
    {
      id: 7,
      img: "/src/assets/c3.png",
      Name: "Seun Akinwale",
      location: "Lagos ,Nigeria",
      ratings: 4,
      review:
        " Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sit quaerat beatae dolorem, voluptatem et sint consequatur totam  cupiditate.",
    },

       {
      id: 8,
      img: "/src/assets/c4.png",
      Name: "Van Gogh",
      location: "Amsterdam, Netherland",
      ratings: 4,
      review:
        " Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis eaque",
    },
  ];

  return (
    <div className="w-full mt-10" id="Review">

      <h1 className="text-center text-2xl font-semibold uppercase text-[#505866]">
        Clients Reviews
      </h1>

      <p className="text-center text-[#767F86] mb-10">
        What our clients say about us
      </p>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        pagination={{ clickable: false }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: true,
        }}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {clients.map((client) => (
          <SwiperSlide key={client.id}>
            <div className="md:shadow-lg shadow-2xl cursor-pointer bg-white p-6 md:mb-12 rounded-md min-h-[300px]">

              <div className="flex items-center py-4 gap-4">
                <img src={client.img} className="w-14 h-14  rounded-full" />

                <div className="flex flex-col text-left gap-1">
                  <span className="font-semibold">{client.Name}</span>

                  <span className="text-[#767F86] text-[15px]">
                    {client.location}
                  </span>

                  <div className="flex gap-1">
                    {[...Array(client.ratings)].map((_, i) => (
                      <Star key={i} size={16} className="text-amber-300 fill-amber-300" />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-left mt-3 text-[#767F86]">
                {client.review}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

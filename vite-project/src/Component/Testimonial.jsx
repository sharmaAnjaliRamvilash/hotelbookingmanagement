import React from "react";
import Title from "./Title";
import { testimonials } from "../assets/assets";
import StartRating from "./StartRating";

function Testimonial() {
  return (
    <div className="flex flex-col items-center   px-6 md:px-20 lg:px-24 bg-slate-50 pt-20 pb-30">
      <Title
        title="what our guests say"
        subtitle=" Discover why  discening traanvels consistenacy choose the stay here for their exclusive and luxurious accommodation around the world."
      />
      <div className="flex flex-wrap items-center gap-6 mt-20 mb-16">
        {testimonials.map((testimonials) => (
          <div
            key={testimonials.id}
            className="bg-white p-6  rounded-xl max-w-75 shadow-[0px_0px_23px_0px_rgba(255,250,250))]"
          >
            <div className="flex items-center gap-3">
              <img
                 className="w-12 h-12 rounded-full"
                src={testimonials.image}
                alt={testimonials.name}
               
              />
              <div>
                <p className="font-playfair text-xl">{testimonials.name}</p>
                <p className="text-grey-500">{testimonials.address}</p>
              </div>
            </div>
            <div className="flex items-center  gap-1 mt-4">
              {/*   add start icon component */}
              <StartRating/>
            </div>
            <p className="text-slate-500 max-w-90 mt-4">
              {testimonials.review}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Testimonial;

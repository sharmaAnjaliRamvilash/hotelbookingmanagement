import React from "react";
import { assets, hotelDummyData, roomsDummyData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import StartRating from "../Component/StartRating";

function AllRooms() {
  const navigate = useNavigate();
  return (
    <div className="px-4 md:px-16 lg:px-24 flex flex-col items-start justify-between pt-28 ">
      <div>
        <div className="flex flex-col items-start text-left">
          <h1 className="md:text-[49px]  font-playfair text-4xl">
            Hotel rooms
          </h1>
          <p className="text-sm md:text-base text-slate-500/90 mt-2 max-w-174">
            Take the advangate of limited time offer and create the best
            memories from here and get the best packages from here
          </p>
        </div>

        {roomsDummyData.map((rooms) => (
          <div className="border-b border-slate-400 flex flex-col  md:flex-row py-10 gap-6 lasb:pb-30 last:border-0">
            <img
              onClick={() =>{ navigate(`/rooms/${rooms._id}`) ; scroll(0,0)}}
              src={rooms.images[0]}
              alt=""
              title="View rooms details"
              className="max-h-65 max-w-1/2  rounded-xl  shadow-lg cursor-pointer object-cover"
            />
            <div className="md:w-1/2 flex flex-col gap-2">
              <p>{rooms.hotel.city}</p>
              <p     onClick={() =>{ navigate(`/rooms/${rooms._id}`) ; scroll(0,0)}} className="text-3xl text-slate-800  font-playfair cursor-pointer"> {rooms.hotel.name}</p>
              <div className="flex items-center">
                <StartRating />
                <p className="ml-2">200+ rewies</p>
              </div>
              <div className="text-sm items-center  flex gap-1 mt-2 ">
                <img src={assets.locationIcon} alt="" />
                <span>{rooms.hotel.address}</span>

              </div>
            </div>
          </div>
        ))}
      </div>
      {/*   filters  */}
      <div></div>
    </div>
  );
}

export default AllRooms;

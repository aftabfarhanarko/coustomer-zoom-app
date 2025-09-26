import React from "react";

const RightSide = ({ person, handelComplet}) => {
  return (
    <div className="">
      <div className="bg-[#FFFFFF]  rounded-md shadow px-3 py-3 mt-4">
        <p className=" font-medium ">{person.title}</p>
        <button
          onClick={() => {
            handelComplet(person)
          }}
          className="bg-green-600 text-white font-semibold w-full mt-3 py-1 rounded-lg text-lg hover:bg-green-500"
        >
          Complete
        </button>
      </div>
    </div>
  );
};

export default RightSide;

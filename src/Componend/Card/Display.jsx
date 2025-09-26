import React, { useState } from "react";
import imgesa from "../../assets/ri_calendar-line.png";
import open from "../../assets/Ellipse 22.png";
import progesa from "../../assets/Ellipse 22 (1).png";

const Display = ({ person, handeal }) => {
  const [togle, setTogle] = useState("Open");
  return (
    <div
      onClick={() => {
        handeal(person);
        setTogle("In- Progress");
      }}
      className="flex items-stretch "
    >
      <div className="bg-[#FFFFFF] rounded-sm shadow-md p-4  flex flex-col  w-full cursor-pointer space-y-1 ">
        <div className="flex  items-center mb-4 justify-between">
          <p className="  text-[16px] font-medium  md:text-xl md:font-semibold ">{person.title}</p>
          <p
            className={`flex items-center gap-1  text-[13px] font-semibold px-2 rounded-lg ${
              togle == "Open"
                ? "text-green-600 bg-green-200"
                : "text-yellow-500 bg-yellow-100"
            }`}
          >
            {togle == "Open" ? (
              <img className="w-[12px] h-[12px]" src={open}></img>
            ) : (
              <img className="w-[15px] h-[15px]" src={progesa}></img>
            )}
            {togle}
          </p>
        </div>
        <p className=" text-md mb-3  text-gray-500">{person.description}</p>

        <div className="flex justify-between items-center">
          <div className="flex gap-2 md:gap-3 items-center">
            <p className="font-medium">#{person.id}</p>
            <p
              className={` text-[13px] md:text-[16px] font-semibold
                ${
                  person.priority == "HIGH"
                    ? "text-red-600"
                    : person.priority == "MEDIUM"
                    ? "text-purple-600 "
                    : person.priority == "LOW"
                    ? " text-green-600"
                    : ""
                }
                `}
            >
              {person.priority}
            </p>
          </div>
          <div className="flex items-center gap-2 md:gap-3 ">
            <p className="text-[14px] md:text-[16px] ">{person.customer}</p>

            <div className="flex gap-1 items-center">
              <img className="w-[16px] md:w-[20px]" src={imgesa}></img>
              <p className="text-[13px] md:text-[16px] font-medium">{person.createdAt}</p>
            </div>
          </div>
        </div>

        {/* <p className="text-gray-600 text-sm overflow-hidden">huyiwgduisad</p> */}
      </div>
    </div>
  );
};

export default Display;

//  className={`text-white  md:text-white font-medium px-3 py-1 rounded-2xl
//              ${
//               person.status == "Open"
//                 ? "bg-green-600 md:text-neutral text-[14px] "
//                 : person.status == "In-Progress"
//                 ? "bg-purple-600  md:text-neutral text-[14px] "
//                 : ""
//             }
//             `}

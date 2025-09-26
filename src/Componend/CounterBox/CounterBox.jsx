import React from "react";
import bgimg from "../../assets/vector1.png";

const CounterBox = ({ progese, resolved }) => {
  return (
    <div className="grid grid-cols-2 gap-5 md:gap-10 py-20 px-3 md:px-0 container mx-auto">
      <div className=" bg-gradient-to-r from-[#7c42ef] to-[#b92bfb] w-full h-[100px] md:h-[260px] flex  items-center text-center rounded-lg bg-cover shadow-xl justify-between">
        <div>
          <img className="h-[272px] w-[310px] hidden md:block" src={bgimg}></img>
        </div>
        <div className="text-white">
          <h2 className="text-xl  md:text-2xl ">In-Progress</h2>
          <p className="text-3xl font-semibold">{progese.length}</p>
        </div>
        <div>
          <img
            className="h-[272px] w-[310px] hidden md:block  scale-x-[-1] "
            src={bgimg}
          ></img>
        </div>
      </div>
      <div className=" bg-gradient-to-r from-[#34D399] to-[#059669] w-full h-[100px] md:h-[260px] flex  items-center text-center rounded-lg bg-cover shadow-xl justify-between">
        <div>
          <img className="h-[272px] w-[310px] hidden md:block" src={bgimg}></img>
        </div>
        <div className="text-white">
          <h2 className="text-xl  md:text-2xl ">Resolved</h2>
          <p className="text-3xl font-semibold">{resolved.length}</p>
        </div>
        <div>
          <img
            className="h-[272px] w-[310px] hidden md:block  scale-x-[-1] "
            src={bgimg}
          ></img>
        </div>
      </div>

     
    </div>
  );
};

export default CounterBox;


import CounterBox from "../CounterBox/CounterBox";
import Card from "../Card/Card";
import RightSide from "../RightSide/RightSide";
import React, { use, useState } from "react";
import Seconds from "../RightSide/Seconds";
import { toast } from "react-toastify";

const Userr = ({ userData }) => {
  const promiseuse = use(userData);
  const [data, setData] = useState(promiseuse);

  const [progese, setProgese] = useState([]);

  const handeal = (para) => {
    const storsData = data.filter((stors) => stors.id === para.id);
    //  const stoad = [...progese, ...storsData];
    // setProgese(stoad);

    setProgese((prev) => [...prev, ...storsData]);
    toast.info("⚡ In-Progress");
  };

  const [resolved, setResolved] = useState([]);

  const handelComplet = (removed) => {

    const filteraDlet = progese.filter((dlet) => dlet.id !== removed.id);
    setProgese(filteraDlet);

    const match = progese.filter((mat) => mat.id == removed.id);

    const completArray = [...resolved, ...match];
    setResolved(completArray);
        const filterDta = data.filter((element) => element.id !== removed.id);
    setData(filterDta);
    toast.info("✅ Complete!");
  };

 
  return (
    <>
      <CounterBox progese={progese} resolved={resolved}></CounterBox>

      <div className="grid grid-cols-1  md:grid-cols-10 gap-6 px-3 md:px-0 container mx-auto mb-10">
        <div className=" col-span-8">
          <h2 className="text-2xl font-semibold">Customer Tickets</h2>

          <Card promiseuse={data} handeal={handeal}></Card>
        </div>

        <div className="  col-span-8  md:col-span-2  px-2 md:px-0 
        max-h-auto ">
          <h2 className="text-xl font-semibold">Task Status</h2>

          {progese.length === 0 ? (
            <div className=" mt-2 p-4 bg-[#FFFFFF] text-center rounded-sm">
              <span className=" text-[16px]  font-medium text-gray-600">
                No Task in Progress
              </span>
              <p className=" text-[16px] text-gray-600">
            Click on a Ticket To Start             
             </p>
            </div>
          ) : (
            progese.map((person) => (
              <RightSide
                key={person.id}
                person={person}
                handelComplet={handelComplet}
              ></RightSide>
            ))
          )}
          <Seconds resolved={resolved}></Seconds>
        </div>
      </div>
    </>
  );
};

export default Userr;
//

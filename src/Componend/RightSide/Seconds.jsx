import React from "react";

const Seconds = ({ resolved }) => {
  return (
    <div className="mt-5">
      <h2 className="text-xl font-semibold">Resolved Task</h2>
      {resolved.length === 0 ? (
        <div className=" mt-2 p-4 bg-[#FFFFFF] text-center rounded-sm">
          <p className=" text-[16px] font-semibold text-gray-600">No resolved tasks yet.</p>
        </div>
      ) : (
        resolved.map((one) => (
          <div className="bg-green-100 border border-gray-300 rounded-md px-3 py-3 mt-4 hover:bg-green-200 shadow">
            <p className="text-[15px] font-medium ">{one.title}</p>

            <div className="flex justify-between mt-1">
              <p className="font-semibold text-green-600 ">✅ Complete</p>
              <p className="text-gray-500 text-sm">Click to Romove</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Seconds;

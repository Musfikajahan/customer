import React from "react";

export const Tickets = ({ inProgressCount = 0, resolvedCount = 0 }) => {
  return (
    <div className="flex gap-6 px-5 md:px-20 mt-12 max-w-[1550px] flex-wrap">
      {/* In-Progress Box /} */}
      <div className="flex-1 min-w-[250px] h-[250px] flex flex-col justify-center items-center rounded-xl bg-gradient-to-br from-[#7646D7] to-[#A57BF8] shadow-lg text-white">
        <div className="text-xl font-semibold mb-2">In-Progress</div>
        <div className="text-5xl font-bold">{inProgressCount}</div>
      </div>

      {/* {/ Resolved Box */}
      <div className="flex-1 min-w-[250px] h-[250px] flex flex-col justify-center items-center rounded-xl bg-gradient-to-br from-[#31CB65] to-[#19D5A1] shadow-lg text-white">
        <div className="text-xl font-semibold mb-2">Resolved</div>
        <div className="text-5xl font-bold">{resolvedCount}</div>
      </div>
    </div>
  );
};

export default Tickets;
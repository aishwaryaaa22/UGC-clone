import React from "react";
import facebookimage from "../assets/n.jpg";
function Grid5() {
  return (
    <div>
      <div className=" bg-gray-100 p-10 px-35 gap-8 md:p-22">
        <h2 class="text-center text-3xl font-bold mb-4 ">
          {" "}
          <span class="text-orange-600 items-center">Social Media</span>{" "}
          <span class="text-slate-800">Engagements</span>
        </h2>
        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-8">
          <div className="flex-1 min-w-300 max-w-500 flex flex-col items-center">
            <div className="bg-blue-600 text-white p-2 rounded-t-lg w-12 h-10 flex items-center justify-center mb-1 z-10">
              <span className="font-bold text-xl">f</span>
            </div>
            <div className="border-2 border-blue-600 rounded-lg overflow-hidden bg-white shadow-md">
              <iframe
                className="w-150 h-80"
                src={facebookimage}
                title="Facebook"
              />
            </div>
          </div>
          <div className="flex-1 min-w-300 max-w-500 flex flex-col items-center">
          <div className="bg-red-600 text-white p-2 rounded-t-lg w-12 h-10 flex flex-col items-center justify-center mb-1 z-10">
            <span className="text-[10px] uppercase font-bold">You</span>
            <span className="text-[10px] uppercase font-bold leading-none">Tube</span>
          </div>
          <div className="border-2 border-red-600 rounded-lg overflow-hidden bg-white shadow-md">
            <iframe
              className="w-150 h-80"
              src="https://youtu.be/cCdiRBfu4Xk?si=Z4QOkX0NCM0uWCYQ" 
              title="YouTube"
            />
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

export default Grid5;

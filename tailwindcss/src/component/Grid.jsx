import React from "react";
import "./Grid.css";

function Grid() {
  return (
    <div>
      <div className=" bg-slate-950">
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 p-6 bg-gray-100">
        <div class="flex flex-col items-center p-4 justify-center rounded-lg bg-white border-t-4 border-orange-500 hover:shadow-md cursor pointer transition">
          <div>
            e-governancee
            <br />
            @UGC
          </div>
        </div>
        <div class="flex flex-col items-center p-4 justify-center rounded-lg bg-white border-t-4 border-orange-500 hover:shadow-md cursor pointer transition">
          <div>
            Key
            <br />
            Initiatives
          </div>
        </div>
        <div class="flex flex-col items-center p-4 justify-center rounded-lg bg-white border-t-4 border-orange-500 hover:shadow-md cursor pointer transition">
          <div>
            Student
            <br />
            Corner
          </div>
        </div>
        <div class="flex flex-col items-center p-4 justify-center rounded-lg bg-white border-t-4 border-orange-500 hover:shadow-md cursor pointer transition">
          <div>Faulty Corner/Non-Teaching Staff</div>
        </div>
        <div class="flex flex-col items-center p-4 justify-center rounded-lg bg-white border-t-4 border-orange-500 hover:shadow-md cursor pointer transition">
          <div>
            Details of
            <br /> HEIs
          </div>
        </div>
        <div class="flex flex-col items-center p-4 justify-center rounded-lg bg-white border-t-4 border-orange-500 hover:shadow-md cursor pointer transition">
          <div>
            UGC <br />
            Green Initiatives
          </div>
        </div>
      </div>
      </div>

      {/*2nd */}
      <div class="m-6 p-10 bg-gray-50 rounded-3xl border border-gray-200">
        <h2 class="text-center text-2xl font-bold mb-8">
          <span class="text-orange-600">e-Governance</span>
          <span class="text-slate-800">@UGC</span>
        </h2>
        <div class="grid grid-cols-4 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="bg-white p-6 rounded-xl flex flex-col items-center justify-between text-center border-transparent hover:border-orange-200 transition">
            <div class="h-24 flex items-center justify-center mb-4 gap-10">
              {/*} <img src={MHRD} alt="imagee" class="max-h-full object-contain"/>*/}
                <div>
                <p class="font-bold text-slate-700 text-sm">
                  UGC Equivalence Portal
                </p>
              </div>
              <div>
                <p class="font-bold text-slate-700 text-sm">
                  UGC PHD Excellence Citation
                  <br />
                  Portal
                </p>
              </div>
              <div>
                <p class="font-bold text-slate-700 text-sm">UGC FHEI</p>
              </div>
              <div>
                <p class="font-bold text-slate-700 text-sm">Malviya Mission</p>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-10 flex justify-center">
          <button class="bg-slate-800 text-white px-8 py-2 rounded-full hover:bg-slate-700 transition font-medium">
            View all
          </button>
        </div>
      </div>
    </div>

  );
}

export default Grid;

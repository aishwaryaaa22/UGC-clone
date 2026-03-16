import React from "react";
import first from "../assets/6018559_Umesh-Sharma-Jan-2025.jpg";
import second from "../assets/3224992_Sridhar-Jagilinki-Assistant.jpg";
import third from "../assets/0294894_Ms.-SUNITA.jpg";
import fourth from "../assets/1989216_Raj-Kumari-US.jpg";

function Star() {
  return (
    <div>
      <div class=" justify-center p-6">
        <h2 class="text-center text-3xl font-bold mb-4 ">
          {" "}
          <span class="text-orange-600 items-center">Star Performer</span>{" "}
          <span class="text-slate-800">of the Month</span>
        </h2>
        <br />
        <div class="flex flex-cols gap-15 justify-center">
          <div class="flex items-center p-4 justify-center rounded-lg bg-white hover:shadow-md cursor pointer transition">
            <img src={first} class="w-45 h-40" alt="umeshkumar" />
          </div>

          <div class="flex items-center p-4 justify-center rounded-lg bg-white hover:shadow-md cursor pointer transition">
            <img src={second} class="w-45 h-40" alt="sridhar" />
          </div>

          <div class="flex items-center p-4 justify-center rounded-lg bg-white hover:shadow-md cursor pointer transition">
            <img src={third} class="w-45 h-40" alt="sunita" />
          </div>

          <div class="flex items-center p-4 justify-center rounded-lg bg-white  hover:shadow-md cursor pointer transition">
            <img src={fourth} class="w-45 h-40" alt="raj" />
          </div>
        </div>
         <section className="py-8 text-center">
            <button class="bg-slate-600 text-white hover:bg-slate-300 hover:text-slate-900 px-6 py-3 rounded-full">
              View All
            </button>
          </section>
      </div>
    </div>
  );
}

export default Star;

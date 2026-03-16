import React from "react";
import { FaLaptop } from "react-icons/fa";
import { FaRegHandPointUp } from "react-icons/fa";
import { GiGraduateCap } from "react-icons/gi";
import { FaPeopleGroup } from "react-icons/fa6";
import { HiMiniBuildingLibrary } from "react-icons/hi2";
import { FaGlobeAmericas } from "react-icons/fa";
import Equi from "../assets/Equi.jpg";
import Portal from "../assets/Portal.jpg";
import fhei from "../assets/fhei.png";
import mmmc from "../assets/mmmc.png";
function Grid2() {
  return (
    <div>
      <div className="columns-1... bg-slate-950">
        <div className="flex justify-center gap-7 p-7 ">
          <div className="flex flex-col items-center p-4 justify-center rounded-lg  bg-white border-l-4 border-orange-500  hover:shadow-md cursor pointer transition">
            <FaLaptop />
            <br />
            e-governancee
            <br />
            @UGC
          </div>
          <div className="flex flex-col items-center p-4 justify-center rounded-lg bg-white hover:border-l-4 border-orange-500 hover:shadow-md cursor pointer transition-transform">
            <FaRegHandPointUp />
            <br />
            Key
            <br />
            Initiatives
          </div>
          <div className="flex flex-col items-center p-4 justify-center rounded-lg bg-white hover:border-l-4 border-orange-500 hover:shadow-md cursor pointer transition">
            <GiGraduateCap />
            <br />
            Student
            <br />
            Corner
          </div>
          <div className="flex flex-col items-center p-4 justify-center rounded-lg bg-white hover:border-l-4 border-orange-500 hover:shadow-md cursor pointer transition">
            <FaPeopleGroup />
            <br />
            Faulty Corner/
            <br />
            Non-Teaching Staff
          </div>
          <div className="flex flex-col items-center p-4 justify-center rounded-lg bg-white hover:border-l-4 border-orange-500 hover:shadow-md cursor pointer transition">
            <HiMiniBuildingLibrary />
            <br />
            Details of
            <br /> HEIs
          </div>
          <div className="flex flex-col items-center p-4 justify-center rounded-lg bg-white hover:border-l-4 border-orange-500  hover:shadow-md rounded-b-lg cursor pointer transition">
            <FaGlobeAmericas />
            <br />
            UGC <br />
            Green Initiatives
          </div>
        </div>
        {/*2nd*/}

        <div classname="justify-center m-6 p-10 bg-gray-50 rounded-3xl border border-gray-200">
          <h2 class="text-center text-3xl font-bold mb-8">
            <span class="text-orange-600">e-Governance</span>
            <span class="text-slate-800">@UGC</span>
          </h2>

          <div class="flex flex-cols gap-15 justify-center">
            <div className="items-center p-4 justify-center rounded-lg bg-white hover:text-orange-500 hover:shadow-md cursor pointer transition">
              <img src={Equi} class="w-48 h-20" alt="Equivalence" />
              <br />
              <p className="text-center"> UGC Equivalence Portal</p>
            </div>
            <div className=" items-center p-4 justify-center rounded-lg bg-white hover:text-orange-500 hover:shadow-md cursor pointer transition">
              <img src={Portal} class="w-48 h-20" alt="Portal" />
              <br />
              <p className="text-center">UGC Excellence Citation Portal</p>
            </div>
            <div className="items-center p-4 justify-center rounded-lg bg-white hover:text-orange-500 hover:shadow-md cursor pointer transition">
              <img src={fhei} class="w-48 h-20" alt="fhei" />
              <br />
              <p className="text-center">UGC FHEI</p>
            </div>
            <div className=" items-center p-4 justify-center rounded-lg bg-white hover:text-orange-500 hover:shadow-2xl cursor pointer transition">
              <img src={mmmc} class="w-48 h-20" alt="mmmc" />
              <br />
              <p className="text-center">Malviya Mission</p>
            </div>
          </div>

          <section className="py-8 text-center">
            <button class="bg-slate-600 text-white hover:bg-slate-300 hover:text-slate-900 px-6 py-3 rounded-full">
              View All
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Grid2;

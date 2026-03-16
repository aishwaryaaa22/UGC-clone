import React from "react";
import "./App.css";
import ugc_logo from "./assets/ugc_logo.png";
import G20 from "./assets/G20_India_Logo.png";
import MHRD from "./assets/MHRD_logo.png";
import iframeimage from "./assets/X0qP81f7lg3YqNFI.jpg";
import Grid2 from "./component/Grid2";
import Grid3 from "./component/Grid3";
import Grid4 from "./component/Grid4";
import Grid5 from "./component/Grid5";
import Star from "./component/Star";
import Sliderr from "./component/Sliderr";
import { FaHome } from "react-icons/fa";
import { FaArrowDown } from "react-icons/fa";
import { AiOutlineSound } from "react-icons/ai";
import { FaSearch } from "react-icons/fa";
import { FaLongArrowAltRight } from "react-icons/fa";
import { FaInfoCircle } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import { GoOrganization } from "react-icons/go";
import { FaPencilAlt } from "react-icons/fa";
import { FaList } from "react-icons/fa";
import { HiMiniBuildingLibrary } from "react-icons/hi2";
import { PiBookThin } from "react-icons/pi";
import Grid6 from "./component/Grid6";
import Footer from "./component/Footer";
import Key from "./component/Key";
function App() {
  return (
    <div>
      <Routes>
          <Route path="/" element={<Grid2/>}></Route>
          <Route path="/key" element={<Key/>}></Route>
        </Routes>

      <div class="columns-1... navbar hover:text-orange-300">
        <div className="text-orange-500 flex items-center">
          {" "}
          <FaHome />{" "}
        </div>
        <div className="flex justify-between items-center">
          {" "}
          | <FaArrowDown />
          &nbsp;skip to main content |
        </div>
        <div className="flex justify-between items-center">
          | <FaArrowDown />
          &nbsp;skip to navigation |
        </div>
        <div className="flex justify-between items-center">
          |&nbsp;
          <AiOutlineSound />
          &nbsp; screen reader |
        </div>
        <div>| Text size: A- A A+ |</div>
        <div>| Hindi |</div>
        <div>| Contact Us |</div>
        <div>| FAQs |</div>
        <div>| e-Procurement |</div>
        <div>| Tenders |</div>
        <div>| Jobs |</div>
        <div className="flex justify-between items-center">
          |&nbsp;
          <FaSearch />
          &nbsp;|
        </div>
      </div>
      {/*second nabar */}
      <div class="columns-1... secondnavbar">
        <div className="firstimage">
          <img src={ugc_logo} />
        </div>
        <div className="secondimage">
          <img src={G20} />
        </div>
        <div className="thirdimage">
          <img src={MHRD} />
        </div>
      </div>
      {/*third navbar */}
      <div class="columns-1...  thirdnavbar ">
        <div className="text-white flex items-center hover:text-orange-400 hover:bg-amber-50 transition cursor-pointer">
          {" "}
          <FaHome />
          &nbsp;
          <p >
            <b>Home</b>
          </p>
        </div>

        <div className=" hover:text-orange-400 hover:bg-amber-50 transition">
          <ul>
            <li className="text-white flex items-center relative group cursor-pointer hover:bg-amber-500 ..."><FaInfoCircle/>&nbsp;
              <p>
                <b>About us</b>
              </p>
              <ol className="absolute invisible group-hover:visible mt-2 left-0 bg-white hover:text-amber-700 transition-all duration-800 ease-in  max-0 overflow-hidden group-hover:max-h-100 z-50 w-55 h-100 about ">
                <li className="flex text-slate-950 py-2">
                  {" "}
                  <FaLongArrowAltRight />&nbsp;
                  Genesis
                </li><hr className="text-slate-200"/>
                <li className="flex text-slate-950 py-2"> <FaLongArrowAltRight />&nbsp;Mandate</li><hr className="text-slate-200"/>
                <li className="flex text-slate-950 py-2"> <FaLongArrowAltRight />&nbsp;UGC Act</li><hr className="text-slate-200"/>
                <li className="flex text-slate-950 py-2"> <FaLongArrowAltRight />&nbsp;Logo</li><hr className="text-slate-200"/>
                <li className="flex text-slate-950 py-2"> <FaLongArrowAltRight />&nbsp;UGC Organisational Chart</li><hr className="text-slate-200"/>
                <li className="flex text-slate-950 py-2"> <FaLongArrowAltRight />&nbsp;UGC Beurues</li><hr className="text-slate-200"/>
                <li className="flex text-slate-950 py-2"> <FaLongArrowAltRight />&nbsp;UGC Offices</li><hr className="text-slate-200"/>
                 <li className="flex text-slate-950 py-2"> <FaLongArrowAltRight />&nbsp;Inter University Centers</li><hr className="text-slate-200"/>
                  <li className="flex text-slate-950 py-2"> <FaLongArrowAltRight />&nbsp;National Facilities</li><hr className="text-slate-200"/>
                   <li className="flex text-slate-950 py-2"> <FaLongArrowAltRight />&nbsp;Website Securities</li><hr className="text-slate-200"/>
              </ol>
            </li>
          </ul>
        </div>

        <div>
          <ul>
            <li className="relative group cursor-pointer hover:text-orange-400 hover:bg-white ...">
              <p className="text-white flex items-center  hover:text-orange-400"><GoOrganization/>&nbsp;
                <b>Organizations</b>
              </p>
              <ol className="absolute invisible group-hover:visible mt-2 left-0  bg-white transition-all duration-200 ease-linear  max-0 overflow-hidden group-hover:max-h-40 about ">
                <li>Genesis</li>
                <li>Mandate</li>
                <li>UGC Act</li>
                <li>Logo</li>
                <li>UGC Organisational Chart</li>
                <li>UGC Beurues</li>
                <li>UGC Offices</li>
              </ol>
            </li>
          </ul>
        </div>
        <div className=" hover:text-orange-400 hover:bg-amber-50 transition"> 
          <p className="text-white  hover:text-orange-400 flex items-center"><FaPencilAlt/>&nbsp;
            <b>Key Initiatives</b>
          </p>
        </div>
        <div className=" hover:bg-amber-50 "> 
          <p className="text-white  hover:text-orange-400  flex items-center"><FaInfoCircle/>&nbsp;
            <b>Guidlines</b>
          </p>
        </div>
        <div className=" hover:bg-amber-50 ">
          <p className="text-white  hover:text-orange-400  flex items-center"><FaList/>&nbsp;
            <b>Regulations</b>
          </p>
        </div>
        <div className=" hover:bg-amber-50 ">
          <p className="text-white  hover:text-orange-400  flex items-center"><GoOrganization/>&nbsp;
            <b>HEIs</b>
          </p>
        </div>
        <div className=" hover:bg-amber-50 "> 
          <p className="text-white hover:text-orange-400   flex items-center"><HiMiniBuildingLibrary/>&nbsp;
            <b>FHEI List</b>
          </p>
        </div>

        <div className=" hover:bg-amber-50 ">
          <ul>
            <li className="relative group cursor-pointer hover:bg-amber-500 ...">
              <p className="text-white flex items-center hover:bg-white  hover:text-orange-400"><PiBookThin/>&nbsp;
                <b>e-publications</b>
              </p>
              <ol className="absolute invisible group-hover:visible mt-2 left-0 bg-white transition-all duration-200 ease-linear  max-0 overflow-hidden group-hover:max-h-40 about ">
                <li>e-books</li>
                <li>Annual Reports/Annual Accounts</li>
                <li>Press RElease</li>
                <li>Archives Publication</li>
              </ol>
            </li>
          </ul>
        </div>
      </div>

      <Sliderr />
      {/*marquee */}
      <div class="columns-1... alertnavbar">
        <marquee>
          <b>
            Alert: Students/Parents can verify the authenticity of Higher
            Educational Institutions (HEIs) before taking admission (Please
            check under Main Menu)
          </b>
        </marquee>
      </div>

      {/*iframe*/}
      <div className="iframe mb-0 h-auto flex items-center justify-center ml-100 ">
        <iframe
          className=" mx-auto w-full iiframe "
          src={iframeimage}
          title="Iframe"
        ></iframe>
      </div>

      {/*about */}
      <div class="columns-1... aboutnavbar">
        <h1>
          <span class="a">About</span>&nbsp;<b>University Grants Commission</b>
        </h1>
        <br />
        <section className="b">
          {" "}
          <p>
            The University Grants Commission (UGC) came into existence on 28th
            December, 1953 and became a statutory Organization of the Government
            of India by an Act of Parliament in 1956, for the
            coordination,determination and maintenance of standards of teaching,
            examination and research in university education.
          </p>
          <section className="py-8">
            <button class="bg-amber-600 hover:bg-amber-400 text-white px-6 py-3 rounded-full">
              Read more
            </button>
          </section>
        </section>
      </div>
      <Grid2/>
      <Star />
      <Grid3/>
      <Grid4/>
      <Grid5/>
      <Grid6/>
      <Footer/>
    </div>
  );
}

export default App;

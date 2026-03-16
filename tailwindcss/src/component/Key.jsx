import React from "react";
import { TiPlus } from "react-icons/ti";

function Key() {
  return (
    <div>
      <BrowserRouter>
        <Link to="/"></Link>
        <Link to="/key">Key</Link>
      </BrowserRouter>
      <h2 class="text-center text-3xl font-bold mb-4 py-2">
        {" "}
        <span class="text-orange-600 items-center">Key</span>{" "}
        <span class="text-slate-800">Initiatives</span>
      </h2>
      <ul>
        <li>
          {" "}
          <div className="text-amber-600">
            <TiPlus />
          </div>
          Women Leaders: Shaping Academic Excellence for Viksit Bharat @ 2047
        </li>
        <li>
          {" "}
          <div className="text-amber-600">
            {" "}
            <TiPlus />
          </div>
          Compendium of UGC Regulations 1957-2023 List of Eligible Indian
        </li>
        <li>
          {" "}
          <div className="text-amber-600">
            <TiPlus />
          </div>
          institutions to collaborate as per Regulations on Academic
          Collaboration
        </li>
        <li>
          {" "}
          <div className="text-amber-600">
            <TiPlus />
          </div>
          between Indian and Foreign HEIs to offer Twinning, Joint Degree and
          Dual
        </li>
        <li>
          {" "}
          <div className="text-amber-600">
            <TiPlus />
          </div>
          Degree Programmes in 2022 with foreign institutions. Guidelines on
          Mulya
        </li>
        <li>
          {" "}
          <div className="text-amber-600">
            <TiPlus />
          </div>
          Pravah 2.0 National Higher Education Qualifications Framework (NHEQF)
        </li>
        <li>
          {" "}
          <div className="text-amber-600">
            {" "}
            <TiPlus />
          </div>
          Guidelines for Promotion at HEI Guidelines for Training/Orientation of
        </li>
        <li>
          {" "}
          <div className="text-amber-600">
            <TiPlus />
          </div>
          Faculty on Indian Knowledge System (IKS) National Credit Framework
          (NCrF)
        </li>
        <li>
          {" "}
          <div className="text-amber-600">
            <TiPlus />
          </div>
          Fostering Social Responsibility & Community Engagement 2.0
        </li>
      </ul>
      <section className="py-7 text-center">
        <button className="  border-slate-300 text-bold text-slate-800 hover:text-blue-800 px-0 py-1 rounded-full">
          View All Initiatives
        </button>
      </section>
    </div>
  );
}

export default Key;

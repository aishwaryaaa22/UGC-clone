import React from "react";
import samadhan from "../assets/samadhan.png";

function Grid3() {
  return (
    <div>
      <div className="flex flex-col bg-white p-15 px-35 gap-8">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 rounded-3xl shadow-lg flex flex-col h-70 border-r-6 border-b-6 border-amber-600 overflow-hidden">
            <div className="p-3 ">
              <span className=" text-slate-950  px-15 border-b-6 border-amber-600 py-2 rounded-md text-lg font-bold">
                Anti-ragging / e-Samadhaan
              </span>
            </div>
           
            <div className="p-3 flex text-sm space-y-4 text-center">
              <img src={samadhan} className="h-50 p-0" />
            </div>
          </div>
          {/*2nd */}
          <div className="flex-1 bg-white rounded-3xl shadow-lg flex flex-col h-70 overflow-hidden border-r-6 border-b-6 border-amber-600">
            <div className=" p-3">
              <span className=" text-slate-950 px-20 border-b-6 border-amber-600 py-2 rounded-md text-lg font-bold">
                Helpline Number @UGC
              </span>
            </div>
            
            <div className="p-6 flex text-sm space-y-4 text-center">
              <marquee direction="up" scrollamount="2" height="100%">
                <p className="text-gray-700 h-40 font-bold">
                  UGC Office Helpline:011-23604446 , 011-23604200 <br />
                  Covid -19 Helpline:1800-111-657 Email: covid19help.ugc@gov.in
                  <br />
                  Scholarship/Fellowship Helpline:011-23604505 Email:
                  netjrf-ugc@gov.in <br />
                  National Scholarship Portal Helpline:0120-6619540 Email:
                  helpdesk@nsp.gov.in
                  <br />
                  UGC e-Samadhan Portal:1800-111-656 (General Inquiry) , +91
                  79-2326-8279 (For Technical Queries)
                  <br />
                  Anti-ragging Helpline:1800-180-5522 Email:
                  helpline@antiragging.in
                  <br />
                </p>
              </marquee>
            </div>
          </div>

          {/*3rd */}
          <div className="flex-1 bg-white rounded-3xl shadow-lg flex flex-col h-70 overflow-hidden border-r-6 border-b-6 border-amber-600">
            <div className="p-3 ">
              <span className=" text-slate-950 px-40 py-2 text-lg font-bold border-b-6 border-amber-600">
                RTIs
              </span>
            </div>
            
            <div className="p-6 flex text-sm space-y-4 text-center">
              <marquee direction="up" height="100%" scrollamount="2">
                <p className="text-gray-700 h-40">
                  Right to Information Act
                  <br />
                  Consolidated Quarterly Return from CPIOs of University Grants
                  Commission, New Delhi
                  <br />
                  Information to be published in pursuance of section 4(1)(b) of
                  Right to Information Act, 2005 (BEING UPDATED)
                  <br />
                  Central Public Information Officer & Appellate Authority as on
                  22.11.2022
                  <br />
                </p>
              </marquee>
            </div>
            <section className="py-7 text-center">
              <button className="  border-slate-300 text-bold text-slate-800 hover:text-blue-800 px-0 py-1 rounded-full">
                View More
              </button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Grid3;

import React from "react";
import { MdKeyboardArrowRight } from "react-icons/md";
import a from "../assets/my_gov.png";
import b from "../assets/rti.png";
import c from "../assets/my_visit.png";
import d from "../assets/web.png";
import f from "../assets/onlineservice.png";
import g from "../assets/digital.png";
import h from "../assets/dialgov.png";
import i from "../assets/datagov.png";
import j from "../assets/GOI.png";

function Footer() {
  return (
    <div>
      <div className="flex flex-row bg-slate-900 p-25 mt-4 text-white flex-wrap gap-2 text-sm">
        <div className="flex flex-wrap gap-6">
          <h5>UGC Officials</h5>
          <br />
          <div className="flex ">
            <ul>
              <li className="">
                <a href=""><MdKeyboardArrowRight/>e-office</a>
              </li>
              <li>
                <a href=""><MdKeyboardArrowRight/>NIC Mail</a>
              </li>
              <li>
                <a href=""><MdKeyboardArrowRight/>RTI Online</a>
              </li>
              <li>
                <a href=""><MdKeyboardArrowRight/>PG Portal</a>
              </li>
            </ul>
          </div>
          <div className="flex">
            <ul>
              <li>
                <a href=""><MdKeyboardArrowRight/>Professional Councils</a>
              </li>
              <li>
                <a href=""><MdKeyboardArrowRight/>State Higher Education Councils</a>
              </li>
              <li>
                <a href=""><MdKeyboardArrowRight/>MoE</a>
              </li>
              <li>
                <a href=""><MdKeyboardArrowRight/>AICTE</a>
              </li>
              <li>
                <a href=""><MdKeyboardArrowRight/>National Testing Agency (NTA)</a>
              </li>
              <div></div>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap gap-6">
          <h5>Quick Links</h5>
          <br />
          <div className="">
            <ul>
              <li>
                <a href="">
                  {" "}
                  <MdKeyboardArrowRight/>Web portal for Fellowship/Scholarship Legacy Cases
                </a>
              </li>
              <li>
                <a href=""><MdKeyboardArrowRight/>Rashtriya Uchchatar Shiksha Abhiyan</a>
              </li>
              <li>
                <a href=""><MdKeyboardArrowRight/>University Activity Monitoring Portal</a>
              </li>
              <li>
                <a href=""><MdKeyboardArrowRight/>Deemed to be University Portal</a>
              </li>
            </ul>
          </div>
          <div className="">
            <ul>
              <li>
                <a href=""> DEB</a>
              </li>
              <li>
                <a href=""> UGC NET Online</a>
              </li>
              <li>
                <a href=""> UGC Regulations</a>
              </li>
              <li>
                <a href=""> UGC Circulars</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex gap-6">
          <h5>Contact Us</h5>
          <br />
          <div className="">
            <ul>
              <li>
                <a href="">
                  University Grants Commission(UGC)
                  <br />
                  Bahadur Shah Zafar Marg,
                  <br />
                  New Delhi - 110002.
                </a>
              </li>
              <br />
              <li>
                <a href="">Phone: 011-23604446, 011-23604200</a>
              </li>
              <br />
              <li>
                <a href="">Email: contact.ugc@nic.in</a>
              </li>
            </ul>
          </div>
          <hr className="text-slate-200" />
          <section>
            <div className="columns-2... ">
              <img src={a} />
              <img src={b} />
              <img src={c} />
              <img src={d} />
             
              <img src={f} />
              <img src={g} />
              <img src={h} />
              <img src={i} />
              <img src={j} />
            </div>
          </section>
        </div>
      </div>
      <section>
        <div className="columns-1... flex flex-wrap gap-8 justify-center p-4 bg-gray-50 ">
          <div>
            Copyright © 2023 University Grants Commission New Delhi, India
          </div>
          <div>Website last updated on: 11-01-2026</div>
          <div>Disclaimer | Privacy Policy | Contact Us</div>
        </div>
      </section>
    </div>
  );
}

export default Footer;

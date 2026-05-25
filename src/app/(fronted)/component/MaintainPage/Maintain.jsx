"use client";
import React from "react";
import {
  FaTools,
  FaClock,
  FaEnvelope,
  FaTwitter,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";
import "./Maintain.css"; // we'll create this

export default function MaintainPage() {
  return (
    <div className="maintain-wrapper">
      <div className="maintain-card">
        <div className="maintain-icon">
          <FaTools />
        </div>
        <h1 className="maintain-title">យើងនឹងត្រលប់មកវិញឆាប់ៗនេះ</h1>
        <p className="maintain-message">
          គេហទំព័ររបស់យើងកំពុងស្ថិតក្រោមការថែទាំតាមកាលវិភាគ។
          <br />
          យើងរំពឹងថានឹងត្រលប់មកវិញក្នុងរយៈពេលប៉ុន្មានម៉ោងខាងមុខនេះ។
        </p>
        <div className="maintain-timer">
          <FaClock />
          <span>
           ពេលវេលាប៉ាន់ស្មាន: <strong>24 ម៉ោង</strong>
          </span>
        </div>
        <div className="maintain-contact">
          <p>
            ត្រូវការជំនួយជាបន្ទាន់មែនទេ?{" "}
            <a href="mailto:support@greenflow.com">mefgsitd@gmail.com</a>
          </p>
        </div>
        <div className="maintain-social">
          <a href="#" aria-label="Twitter">
            <FaTwitter />
          </a>
          <a href="#" aria-label="Facebook">
            <FaFacebook />
          </a>
          <a href="#" aria-label="Instagram">
            <FaInstagram />
          </a>
        </div>
        <div className="maintain-footer">
          <small>© ២០២៦ រក្សាសិទ្ធិគ្រប់យ៉ាង</small>
        </div>
      </div>
    </div>
  );
}

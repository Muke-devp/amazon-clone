import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  // return to top of page
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#232F3E] text-white text-sm font-sans mt-10">
      {/* 1. Back to Top Button */}
      <div
        onClick={scrollToTop}
        className="bg-[#37475A] hover:bg-[#485769] text-center py-4 cursor-pointer text-xs font-semibold tracking-wider transition-colors"
      >
        Back to top
      </div>

      {/* 2. Footer Links Section */}
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-base mb-3 text-white">
            Get to Know Us
          </h3>
          <ul className="space-y-2 text-gray-300 text-xs">
            <li className="hover:underline cursor-pointer">Careers</li>
            <li className="hover:underline cursor-pointer">Blog</li>
            <li className="hover:underline cursor-pointer">About Amazon</li>
            <li className="hover:underline cursor-pointer">
              Investor Relations
            </li>
            <li className="hover:underline cursor-pointer">Amazon Devices</li>
            <li className="hover:underline cursor-pointer">Amazon Science</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-base mb-3 text-white">
            Make Money with Us
          </h3>
          <ul className="space-y-2 text-gray-300 text-xs">
            <li className="hover:underline cursor-pointer">
              Sell products on Amazon
            </li>
            <li className="hover:underline cursor-pointer">
              Sell on Amazon Business
            </li>
            <li className="hover:underline cursor-pointer">
              Sell apps on Amazon
            </li>
            <li className="hover:underline cursor-pointer">
              Become an Affiliate
            </li>
            <li className="hover:underline cursor-pointer">
              Advertise Your Products
            </li>
            <li className="hover:underline cursor-pointer">
              Self-Publish with Us
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-base mb-3 text-white">
            Amazon Payment Products
          </h3>
          <ul className="space-y-2 text-gray-300 text-xs">
            <li className="hover:underline cursor-pointer">
              Amazon Business Card
            </li>
            <li className="hover:underline cursor-pointer">Shop with Points</li>
            <li className="hover:underline cursor-pointer">
              Reload Your Balance
            </li>
            <li className="hover:underline cursor-pointer">
              Amazon Currency Converter
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-base mb-3 text-white">
            Let Us Help You
          </h3>
          <ul className="space-y-2 text-gray-300 text-xs">
            <li className="hover:underline cursor-pointer">
              Amazon and COVID-19
            </li>
            <li className="hover:underline cursor-pointer">Your Account</li>
            <li className="hover:underline cursor-pointer">Your Orders</li>
            <li className="hover:underline cursor-pointer">
              Shipping Rates & Policies
            </li>
            <li className="hover:underline cursor-pointer">
              Returns & Replacements
            </li>
            <li className="hover:underline cursor-pointer">Help</li>
          </ul>
        </div>
      </div>

      {/* 3. Middle Logo & Settings Bar */}
      <div className="border-t border-[#3a4553] py-6 flex flex-col sm:flex-row items-center justify-center gap-6 text-xs text-gray-300">
        <Link to="/">
          <img
            className="w-20 object-contain pt-2"
            src="http://pngimg.com/uploads/amazon/amazon_PNG11.png"
            alt="Amazon Logo"
          />
        </Link>
        <div className="flex gap-4">
          <span className="border border-gray-500 rounded px-3 py-1 cursor-pointer hover:border-white">
            English
          </span>
          <span className="border border-gray-500 rounded px-3 py-1 cursor-pointer hover:border-white">
            $ USD - U.S. Dollar
          </span>
          <span className="border border-gray-500 rounded px-3 py-1 cursor-pointer hover:border-white">
            United States
          </span>
        </div>
      </div>

      {/* 4. Bottom Copyright Bar */}
      <div className="bg-[#131A22] py-6 text-center text-xs text-gray-400">
        <div className="flex justify-center space-x-4 mb-2">
          <span className="hover:underline cursor-pointer">
            Conditions of Use
          </span>
          <span className="hover:underline cursor-pointer">Privacy Notice</span>
          <span className="hover:underline cursor-pointer">
            Consumer Health Data Privacy Disclosure
          </span>
          <span className="hover:underline cursor-pointer"></span>
        </div>
        <p>© 1996-2026, Amazon.com, Inc. or its affiliates</p>
      </div>
    </footer>
  );
}

export default Footer;

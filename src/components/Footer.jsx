import React from "react";
import { Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <>
      <footer className="w-full py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center">
          <h2 className="text-3xl font-bold text-black mb-6">Contact Us</h2>

          {/* Contact details block */}
          <div className="flex flex-col gap-4 text-gray-800 text-base">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-black" strokeWidth={2} />
              <span>contact@bikezone.com</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-black" strokeWidth={2} />
              <span>+63 912 345 6789</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

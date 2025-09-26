import React from "react";
import mess from "../../assets/fi_6244710.png";
import link from "../../assets/Group.png";
import fac from "../../assets/fi_5968764.png";
import twaters from "../../assets/x.png";

const Footer = () => {
  return (
    <div className="bg-black">
      <footer className=" flex-col-1 justify-between md:flex-row container mx-auto footer sm:footer-horizontal  p-10 text-white">
        <nav>
          <h6 className="footer-title">Customer Support Zone</h6>
          <p className="max-w-[200px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
        </nav>
        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Our Mission</a>
          <a className="link link-hover">Contact Saled</a>
        </nav>
        <nav>
          <h6 className="footer-title">Services</h6>
          <a className="link link-hover">Products & Services</a>
          <a className="link link-hover">Customer Stories</a>
          <a className="link link-hover">Download Apps</a>
        </nav>
        <nav>
          <h6 className="footer-title">Information</h6>
          <a className="link link-hover">Privacy Policy</a>
          <a className="link link-hover">Terms & Conditions</a>
          <a className="link link-hover">Join Us</a>
        </nav>
        <nav>
          <h6 className="footer-title">Social Links</h6>

          <div className="flex gap-2">
            <img src={mess}></img>
            <a className="link link-hover">
              https://github.com/aftabfarhanarko
            </a>
          </div>
          <div className="flex gap-2">
            <img src={link}></img>
            <a className="link link-hover">
              https://www.linkedin.com/in/aftabfarhan/
            </a>
          </div>
          <div className="flex gap-2">
            <img src={fac}></img>
            <a className="link link-hover">https://www.facebook.com/profile</a>
          </div>
          <div className="flex gap-2">
            <img src={twaters}></img>
            <a className="link link-hover">https://x.com/home</a>
          </div>
        </nav>
      </footer>
        <p className="text-white text-center py-6 border-t border-gray-400">© 2025 CS — Ticket System. All rights reserved.</p>
    </div>
  );
};

export default Footer;

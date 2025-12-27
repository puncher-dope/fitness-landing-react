import React from "react";
import Logo from "@/assets/Logo.png";
import { footerLinks } from "@/utils/footerLinks";
import { motion } from "framer-motion";
import { baseMotion, slideUp, withDelay } from "@/utils/motionPresets";
import { Link } from "react-scroll";

const Footer = () => {
  return (
    <footer className="bg-primary-100 py-16">
      <div className="mx-auto w-5/6 flex flex-col gap-16 md:flex-row md:justify-between">
        <motion.div
        {...baseMotion}
        custom={1}
        variants={slideUp}
        transition={withDelay(1)}
        className="mt-16 basis-1/2 md:mt-0">
          <img src={Logo} alt="logo" className="w-32" />
          <p className="my-5 text-sm text-gray-600">
            Lorem vitae ut augue auctor faucibus eget eget ut libero. Elementum
            purus et arcu massa dictum condimentum. Augue scelerisque iaculis
            orci ut habitant laoreet. Iaculis tristique.
          </p>
          <p className="text-sm text-gray-500">© Evogym All Rights Reserved.</p>
        </motion.div>
        <motion.div
        {...baseMotion}
        custom={2}
        variants={slideUp}
        transition={withDelay(2)}
        className="mt-16 basis-1/2 md:mt-0">
          <h4>Links</h4>
          {footerLinks && footerLinks.length > 0 && (
            <div className="flex flex-col mt-3">
              {footerLinks.map((item, id) => (
                <Link
                  key={id}
                  to={item.link}
                  className="text-sm text-gray-700 hover:text-primary-500 animate"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </motion.div>
        <motion.div 
        {...baseMotion}
        custom={3}
        variants={slideUp}
        transition={withDelay(3)}
        className="mt-16 basis-1/2 md:mt-0">
          <h4 className="font-bold text-lg">Contact Us</h4>
          <p className="my-3 text-sm text-gray-700">
            Tempus metus mattis risus volutpat egestas.
          </p>
          <a
            href="tel:89001278047"
            className="text-sm text-gray-700 hover:text-primary-500 transition duration-300 block"
          >
            8-900-127-80-47
          </a>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

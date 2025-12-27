import React from "react";
import Benefit from "./Benefit";
import { motion } from "framer-motion";
import BenefitsPageGraphic from "@/assets/BenefitsPageGraphic.png";
import ActionButton from "@/utils/ActionButton";
import Heading from "@/utils/Heading";
import { benefits } from "@/utils/benefitData";
import { baseMotion, slideLeft, slideRight } from "@/utils/motionPresets";

const Benefits = () => {
  return (
    <section id="benefits" className="mx-auto min-h-full w-5/6 py-20">
      <motion.div 
      {...baseMotion}
      transition={{duration:0.5}}
      variants={slideLeft}
      className="md:my-5 md:w-3/5">
        <Heading>MORE THAN JUST GYM</Heading>
        <p className="my-5 text-sm">
          We provide world class fitness equipment, trainers and classes to get
          you to your ultimate fitness goals with ease. We provide true care
          into each and every member.
        </p>
      </motion.div>
      <motion.div className="mt-5 items-center justify-between gap-8 md:flex">
        {benefits.map((benefit, index) => (
          <Benefit key={benefit.title} {...benefit} index={index}></Benefit>
        ))}
      </motion.div>
      <motion.div className="mt-16 md:mt-28 md:flex items-center justify-between gap-20">
        <motion.div className="flex-1"
        {...baseMotion}
        variants={slideLeft}
        transition={{delay:0.2, duration:0.5}}
        >
          <img
            className="mx-auto"
            src={BenefitsPageGraphic}
            alt="Benefits-Page-Graphic"
          />
        </motion.div>
        <motion.div className="flex-1"
        {...baseMotion}
        variants={slideRight}
        transition={{delay:0.2, duration:0.5}}
        >
          <div className=" hidden md:block before:-left-20 before:-top-20 before:z-[1] before:content-(--content-abstractwaves)">
            <Heading>
              MILLIONS OF HAPPY MEMBERS GETTING{" "}
              <span className="text-red-500">FIT</span>
            </Heading>
          </div>
          <div>
            <p className="my-5">
              Nascetur aenean massa auctor tincidunt. Iaculis potenti amet
              egestas ultrices consectetur adipiscing ultricies enim. Pulvinar
              fames vitae vitae quis. Quis amet vulputate tincidunt at in nulla
              nec. Consequat sed facilisis dui sit egestas ultrices tellus.
              Ullamcorper arcu id pretium sapien proin integer nisl. Felis orci
              diam odio.
            </p>
            <p className="mb-5">
              Nascetur aenean massa auctor tincidunt. Iaculis potenti amet
              egestas ultrices consectetur adipiscing ultricies enim. Pulvinar
              fames vitae vitae quis. Quis amet vulputate tincidunt at in nulla
              nec. Consequat sed facilisis dui sit egestas ultrices tellus.
              Ullamcorper arcu id pretium sapien proin integer nisl. Felis orci
              diam odio.
            </p>
          </div>
          <div className="flex mt-16 justify-center md:justify-between items-center gap-8">
            <ActionButton className="animate rounded-md px-10 py-2 cursor-pointer bg-yellow-500 hover:bg-red-500 hover:text-white" variant="button">
                Join Now
            </ActionButton>
            <div className="relative before:z-[-1] before:content-(--content-sparkles)"></div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Benefits;

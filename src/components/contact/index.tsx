import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type ContactFormType, contactSchema } from "@/utils/contactSchema";
import ContactUsPageGraphic from "@/assets/ContactUsPageGraphic.png";
import TextInput from "../formElements/TextInput";
import Heading from "@/utils/Heading";
import { motion } from "framer-motion";
import { baseMotion, slideLeft, slideRight } from "@/utils/motionPresets";

const ContactUs = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<ContactFormType>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  const onSubmit = (data: ContactFormType) => {
    console.log("From submit with data", data);
    setTimeout(() => {
      alert("Dane");
      reset();
    }, 1000);
  };

  return (
    <section id="contactus" className="mx-auto w-5/6 pb-32 pt-24">
      <motion.div
        {...baseMotion}
        transition={{ duration: 0.5 }}
        variants={slideLeft}
        className="md:w-3/5"
      >
        <Heading>
          <span className="text-primary-500">JOIN NOW</span>
          TO GET IN SHAPE
        </Heading>
        <p className="my-5">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Neque nobis
          alias aut quaerat non ad provident sunt in, tenetur dolores! Et esse
          tenetur sit doloremque, voluptatibus asperiores repellat deleniti
          doloribus?
        </p>
      </motion.div>
      <div className="mt-10 justify-between gap-8 md:flex">
        <motion.div
          {...baseMotion}
          transition={{ duration: 0.5 }}
          variants={slideLeft}
          className="mt-10 basis-3/5 md:mt-0"
        >
          <form
            action="https://formsubmit.co/kimkonstantin2118@gmail.com"
            method="POST"
            className="relative z-[2]"
            onSubmit={handleSubmit(onSubmit)}
          >
            <TextInput
              placeholder="NAME"
              register={register("name")}
              error={errors.name}
            />
            <TextInput
              placeholder="EMAIL"
              register={register("email")}
              error={errors.email}
            />
            <TextInput
              type="textarea"
              className="resize-none @apply mb-5 w-full rounded-lg bg-primary-300 px-5 py-3 placeholder-white"
              placeholder="MESSAGE"
              register={register("message")}
              error={errors.message}
            />
            <button
              type="submit"
              className="cursor-pointer mt-5 rounded-lg bg-secondary-500 px-20 py-3 transition duration-500 hover:text-white"
            >
              submit
            </button>
            {isSubmitSuccessful && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 text-green-600 textcenter font-semibold"
              >
                Your message has been successful
              </motion.p>
            )}
          </form>
        </motion.div>

        <motion.div
          {...baseMotion}
          transition={{ duration: 0.5 }}
          variants={slideRight}
          className="mt-10 basis-2/5 md:mt-0"
        >
          <div className="w-full relative before:absolute before:-bottom-20 before:-right-10 before:z-1 md:before:content-(--content-evolvetext)">
            <img
              className="w-full relative z-2"
              src={ContactUsPageGraphic}
              alt="ContactUsPageGraphic"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactUs;

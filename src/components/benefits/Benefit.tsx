import type { BenefitType } from "@/types/type"
import ActionButton from "@/utils/ActionButton"
import { motion } from "framer-motion"

type BenefitProps = BenefitType

const Benefit = ({icon, title,description} : BenefitProps) => {
  return (
    <motion.div className="mt-5 rounded-md border-2 border-gray-200 px-5 py-16 text-center">
      <div className="mb-4 flex justify-center">
        <div className="rounded-full border-2 border-gray-200 bg-red-100 p-4">
          {icon}
        </div>
      </div>
      <h4 className="font-bold">{title}</h4>
      <p className="my-3">{description}</p>
      <ActionButton className="animate text-sm font-bold text-red-500 underline cursor-pointer"
      to="contactus"
      variant="link"
      >
        Learn More
      </ActionButton>
    </motion.div>
  )
}

export default Benefit
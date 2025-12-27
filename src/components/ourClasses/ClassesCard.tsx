import type { ClassType } from "@/types/type"

const ClassesCard = ({title, image, description}: ClassType) => {
  return (
    <div className="relative cursor-pointer mx-auto h-[380px] w-full max-w-[450px] px-4 sm:px-0">
        <div className="absolute inset-0 z-20 flex f-hull w-full flex-col items-center justify-center px-5 bg-red-500 text-white text-center animate opacity-0 hover:opacity-90 focus-within:opacity-90 mobile-show-overlay">
            <p className="text-2xl font-semibold">{title}</p>
            {description && <p className="mt-5 text-sm">{description}</p>}
        </div>
        <img src={image} alt={title} className="h-full w-full object-cover object-center rounded-md shadow-md"/>
    </div>
  )
}

export default ClassesCard
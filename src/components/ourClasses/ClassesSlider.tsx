import {Swiper, SwiperSlide} from 'swiper/react'
import {Navigation, Pagination} from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'
import { classesData } from '@/utils/classesData'
import type { ClassType } from '@/types/type'
import ClassesCard from './ClassesCard'


const ClassesSlider = () => {
  return (
    <Swiper
    modules={[Navigation, Pagination]}
    navigation={true}
    pagination={{clickable:true}}
    loop={true}
    breakpoints={{
        0:{slidesPerView:1},
        1024:{slidesPerView:2},
        1440:{slidesPerView:2},
        1650:{slidesPerView:3},
    }}
    className='px-4'
    >
        {classesData.map((item:ClassType, index:number) => (
            <SwiperSlide key={`${item.title}-${index}`}>
                <ClassesCard
                title = {item.title}
                image = {item.image}
                description = {item.description}
                />
            </SwiperSlide>
        ))}
    </Swiper>
  )
}

export default ClassesSlider
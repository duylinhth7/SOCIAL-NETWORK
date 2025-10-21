import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css/pagination";

function PostImages({ images }) {
    return (
        <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={10}
            slidesPerView={1}
            className="max-w-[450px] [&_.swiper-button-prev]:text-white [&_.swiper-button-next]:text-white [&_.swiper-button-prev]:scale-50 [&_.swiper-button-next]:scale-50  "
        >
            {images.map((img, index) => (
                <SwiperSlide key={index}>
                    <img
                        src={img}
                        alt=""
                        className="w-auto max-w-full h-auto max-h-[550px] object-contain rounded-sm"
                    />
                </SwiperSlide>
            ))}
        </Swiper>
    );
}

export default PostImages;

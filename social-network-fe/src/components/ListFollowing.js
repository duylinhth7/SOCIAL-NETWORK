import { useEffect, useState } from "react";
import { getFollowingsApi } from "../api/users.api";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Pagination } from 'swiper/modules';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import "swiper/css/navigation";
import Loading from "./Loading";
import { useNavigate } from "react-router-dom";


function ListFollowing() {
    const [following, setFollowing] = useState([]);
    const nav = useNavigate();
    useEffect(() => {
        const fetchApi = async () => {
            const data = await getFollowingsApi();
            if (data) setFollowing(data);
        };
        fetchApi();
    }, []);
    if (following.length === 0) return <div><Loading /></div>
    return (
        <>
            <Swiper
                slidesPerView={5}
                spaceBetween={10}
                navigation={true}
                modules={[FreeMode, Pagination, Navigation]}
                pagination={{
                    clickable: true,
                }}
                freeMode={true}
                className="mySwiper"
            >
                {following.map((item, index) => (
                    <SwiperSlide key={index}>
                        <div className="flex justify-center">
                            <div
                                onClick={() => { nav(`/profile/${item._id}`) }}
                                className=" cursor-pointer p-[2px] rounded-full bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 via-indigo-500 to-purple-500">
                                <img
                                    className="h-20 w-20 rounded-full object-cover border-2 border-white"
                                    src={
                                        item.avatar ||
                                        "https://i.pinimg.com/236x/34/0d/0a/340d0a8eb7896e54a5d25a7f3faa05f3.jpg?nii=t"
                                    }
                                    alt={`Avatar ${index}`}
                                />
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </>

    )
}
export default ListFollowing;
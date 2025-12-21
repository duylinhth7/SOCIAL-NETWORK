import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import { getAllUser } from "../api/users.api";
import Loading from "./Loading";
import { useNavigate } from "react-router-dom";

function ListUsers() {
    const [listUsers, setListUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const nav = useNavigate();
    const [emblaRef] = useEmblaCarousel({ align: "start", dragFree: true });

    useEffect(() => {
        const fetchApi = async () => {
            const data = await getAllUser();

            if (data) {
                setListUsers(data);
                setLoading(false);
            }
        };
        fetchApi();
    }, []);

    if (loading) return <Loading />;

    return (
        <div className="max-w-2xl mx-auto p-4 flex justify-center">
            <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex gap-4">
                    {listUsers.map((item, index) => (
                        <div key={index} className="flex-none">
                            <div
                                onClick={() => nav(`/profile/${item._id}`)}
                                className="cursor-pointer p-[2px] rounded-full bg-gradient-to-r 
                                from-red-500 via-yellow-500 via-green-500 via-blue-500 via-indigo-500 to-purple-500"
                            >
                                <img
                                    className="h-16 w-16 rounded-full object-cover border-2 border-white"
                                    src={
                                        item.avatar ||
                                        "https://i.pinimg.com/236x/34/0d/0a/340d0a8eb7896e54a5d25a7f3faa05f3.jpg"
                                    }
                                    alt={item.fullname}
                                />
                            </div>
                            <span className="text-xs w-16 text-center font-bold line-clamp-2">
                                {item.fullname}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ListUsers;

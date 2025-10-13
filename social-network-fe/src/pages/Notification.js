import { useContext, useEffect, useState } from "react";
import { getNotificationsApi } from "../api/notification";
import socket from "../socket";
import { NotificationContext } from "../contexts/Notification.Context";
import { BellFilled } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

function Notification() {
    const { notification, setNotification } = useContext(NotificationContext);
    const nav = useNavigate();
    console.log(notification);


    //Nhận tín hiệu từ server
    useEffect(() => {
        socket.on("SERVER_SEND_NOTIFICATION", (data) => {
            setNotification((prev) =>
                [...prev, data]
            )
        });
        return () => {
            socket.off("SERVER_SEND_NOTIFICATION"); // cleanup listener
        };
    })
    return (
        <>
            <div className="py-5 pl-5">
                <div className="font-bold text-3xl">Thông báo</div>
                {
                    notification.length > 0 ?
                        (
                            <>
                                {
                                    notification.map((item, index) => (
                                        <div className={` ${item.isRead === false ? "text-blue-500" : ""} my-5 flex items-center gap-4 cursor-pointer font-semibold`} onClick={() => { nav(`/posts/${item.post_id}`) }}>
                                            <div className={` text-2xl`}><BellFilled /></div>
                                            <p>{item.message}</p>
                                            <p className="items-end">{new Date(item.createdAt).toLocaleDateString("vi-VN", {
                                                timeZone: "Asia/Ho_Chi_Minh",
                                            })}</p>
                                        </div>
                                    ))
                                }
                            </>) :
                        (<></>)
                }
            </div>
        </>
    )
}


export default Notification;
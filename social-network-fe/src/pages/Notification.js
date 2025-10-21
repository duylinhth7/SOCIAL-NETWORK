import { useContext } from "react";
import { deleteNotificationApi, getNotificationsApi } from "../api/notification";
import socket from "../socket";
import { NotificationContext } from "../contexts/Notification.Context";
import { BellFilled, DeleteOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { message } from "antd";

function Notification() {
  const { notification, setNotification } = useContext(NotificationContext);
  const nav = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();


  const handleDeleteNotification = async (e, id) => {
    e.stopPropagation();
    const res = await deleteNotificationApi(id);
    if (res.status === 200) {
      setNotification((prev) => prev.filter((item) => item._id !== id));
      messageApi.open({
        type: "success",
        content: "Xóa thông báo thành công!"
      })
    }

  }

  return (
    <>
      {contextHolder}
      <div className="p-6 min-h-screen bg-gray-50">
        <h1 className="font-bold text-3xl mb-6 text-gray-800 flex items-center gap-3">
          <BellFilled className="text-blue-500 text-4xl" />
          Thông báo
        </h1>

        {notification.length > 0 ? (
          <div className="space-y-4">
            {notification.map((item, index) => (
              <div
                key={index}
                onClick={() => nav(`/posts/${item.post_id}`)}
                className={`flex justify-between items-start gap-4 p-4 rounded-xl border transition-all duration-200 hover:shadow-md cursor-pointer ${item.isRead ? "bg-white border-gray-200" : "bg-blue-50 border-blue-300"
                  }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`text-2xl p-2 rounded-full ${item.isRead ? "text-gray-500 bg-gray-100" : "text-blue-600 bg-blue-100"
                      }`}
                  >
                    <BellFilled />
                  </div>
                  <div>
                    <p
                      className={`font-medium ${item.isRead ? "text-gray-700" : "text-blue-600 font-semibold"
                        }`}
                    >
                      {item.message}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(item.createdAt).toLocaleDateString("vi-VN", {
                        timeZone: "Asia/Ho_Chi_Minh",
                      })}
                    </p>
                  </div>
                </div>

                {/* Icon xóa thông báo */}
                <div
                  className="text-gray-400 hover:text-red-500 transition-colors duration-200"
                  onClick={(e) => handleDeleteNotification(e, item._id)} // để không click vào post khi bấm icon
                >
                  <DeleteOutlined className="text-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center mt-20 text-gray-500">
            <span className="inline-bloc  k text-5xl mb-3 animate-bounce">🔔</span>
            <p className="text-lg font-medium">
              Không có <span className="text-blue-500 font-semibold">thông báo</span> nào 😌
            </p>
            <p className="text-sm text-gray-400 mt-1">
              <span className="text-gray-600">Mọi hoạt động mới</span> sẽ xuất hiện tại đây.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

export default Notification;

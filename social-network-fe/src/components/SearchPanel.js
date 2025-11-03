import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { findUserApi } from "../api/users.api";
import { useNavigate } from "react-router-dom";

function SearchPanel({ open, setOpen }) {

  const nav = useNavigate();
  const [listUsers, setListUsers] = useState([]);
  const handleChange = async (value) => {
    const currentValue = value; // lưu giá trị đang gõ
    const res = await findUserApi(currentValue);

    // nếu người dùng đã gõ sang giá trị khác thì bỏ qua kết quả cũ
    if (currentValue !== value) return;

    if (res.status === 404) {
      setListUsers([]);
    } else {
      setListUsers(res);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed left-[230px] top-0 h-screen w-[350px] bg-white border-r shadow-md z-50 p-4"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Tìm kiếm</h2>
            <button onClick={() => setOpen(false)}>
              <X size={22} />
            </button>
          </div>

          <input
            type="text"
            placeholder="Tìm kiếm..."
            className="w-full border rounded-md p-2 outline-none mb-4"
            onChange={(e) => { handleChange(e.target.value) }}
          />

          <div>
            <p className="text-gray-500 mb-2">Kết quả</p>
            {
              listUsers.length > 0 ? (
                <>
                  <ul className="space-y-3">
                    {
                      listUsers.map((item, index) => (<>
                        <li className="flex items-center gap-3 cursor-pointer" onClick={() => { nav(`/profile/${item._id}`); setOpen(false) }}>
                          <img
                            src={item.avatar || "https://aic.com.vn/wp-content/uploads/2024/10/avatar-fb-mac-dinh-1.jpg"}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <div>
                            <p className="font-medium">{item.fullname}</p>
                            <p className="text-sm text-gray-500">{item.followers.length} Người theo dõi</p>
                          </div>
                        </li>
                      </>))
                    }
                  </ul>
                </>) : (
                <>
                  <div className="text-gray-500 text-center py-4 italic">Không có kết quả...</div>
                </>)
            }
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SearchPanel;

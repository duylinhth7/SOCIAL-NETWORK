import { Link } from "react-router-dom";
import { HomeOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800 px-4">
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-[120px] font-extrabold text-blue-500"
      >
        404
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-3xl font-semibold mt-3"
      >
        Trang không tồn tại 😢
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-gray-500 mt-2 mb-8 text-center max-w-md"
      >
        Có thể đường dẫn sai hoặc trang đã bị xóa.  
        Hãy quay lại trang chủ để tiếp tục nhé.
      </motion.p>

      <Link
        to="/"
        className="flex items-center gap-2 bg-blue-500 text-white px-6 py-2.5 rounded-full shadow hover:bg-blue-600 transition-all"
      >
        <HomeOutlined className="text-lg" />
        Trang chủ
      </Link>
    </div>
  );
}

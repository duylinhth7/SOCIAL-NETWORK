import { useContext, useState } from "react";
import { UserOutlined, LockOutlined, EyeOutlined, HeartTwoTone } from "@ant-design/icons";
import { getInfoUser, login } from "../api/auth.api";
import { Button, Form, message } from "antd";
import { useNavigate } from "react-router-dom";
import AuthContext from "../contexts/AuthContext";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPass, setShowPass] = useState(false);
    const [messageApi, contextHolder] = message.useMessage();
    const { setUser } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);
    const nav = useNavigate();

    const handleLogin = async () => {
        setLoading(true);
        const res = await login(email, password);

        if (res.statusCode === 401) {
            setLoading(false)
            messageApi.error("Đăng nhập không thành công!");
        } else {
            const { access_token } = res;
            const resUser = await getInfoUser(access_token);
            const dataUser = await resUser.json()
            localStorage.setItem("access_token", access_token);
            setUser(dataUser);
            messageApi.success("Đăng nhập thành công!");
            setTimeout(() => nav("/"), 900);
        }
    };

    return (
        <>
            {contextHolder}

            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0A1F44] via-[#0F2B63] to-[#1A3E7D] px-4 py-6">
                <div className="max-w-md w-full bg-white p-10 rounded-2xl shadow-xl border border-gray-100">

                    {/* Logo chữ */}
                    <h1 className="text-4xl font-extrabold text-center bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent tracking-wide mb-4 drop-shadow-sm">
                        SOCIAL NETWORK
                    </h1>

                    <h2 className="text-2xl font-bold text-center text-gray-800 mb-3">
                        Chào mừng trở lại 👋
                    </h2>
                    <p className="text-center text-gray-500 mb-8">
                        Đăng nhập để kết nối với mọi người
                    </p>

                    <Form onFinish={handleLogin} className="space-y-6">

                        {/* Email */}
                        <div>
                            <label className="block text-gray-700 mb-2 font-semibold">
                                Email
                            </label>
                            <div className="flex items-center border rounded-xl px-4 py-3 bg-gray-50 hover:bg-white transition-all focus-within:ring-2 focus-within:ring-blue-400">
                                <UserOutlined className="text-gray-400 text-lg mr-3" />
                                <input
                                    type="email"
                                    placeholder="Nhập email của bạn"
                                    value={email}
                                    autoComplete="username"
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full outline-none bg-transparent text-gray-700"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-gray-700 mb-2 font-semibold">
                                Mật khẩu
                            </label>
                            <div className="flex items-center border rounded-xl px-4 py-3 bg-gray-50 hover:bg-white transition-all focus-within:ring-2 focus-within:ring-blue-400">
                                <LockOutlined className="text-gray-400 text-lg mr-3" />
                                <input
                                    type={showPass ? "text" : "password"}
                                    placeholder="Nhập mật khẩu"
                                    value={password}
                                    autoComplete="current-password"
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full outline-none bg-transparent text-gray-700"
                                    required
                                />
                                <EyeOutlined
                                    className="text-gray-400 text-lg ml-3 cursor-pointer hover:text-blue-500 transition"
                                    onClick={() => setShowPass(!showPass)}
                                />
                            </div>
                        </div>

                        {/* Submit */}
                        <Button
                            htmlType="submit"
                            loading={loading}
                            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 rounded-xl transition transform hover:scale-[1.02] shadow-md"
                        >
                            Đăng nhập
                        </Button>
                    </Form>

                    {/* Footer */}
                    <div className=" mt-6 flex justify-between">
                        <div
                            onClick={() => { nav("/forget-password") }}
                            className="text-blue-500 hover:underline text-sm font-medium"
                        >
                            Quên mật khẩu?
                        </div>
                        <div
                            onClick={() => { nav("/register") }}
                            className="text-blue-500 hover:underline text-sm font-medium"
                        >
                            Đăng ký
                        </div>
                    </div>
                    <p className="text-center text-gray-400 text-xs mt-6">
                        Made with <HeartTwoTone twoToneColor="#eb2f96" /> by <span className="font-semibold text-gray-500">Hoàng Duy Linh</span>
                    </p>
                </div>
            </div>
        </>
    );
}

export default Login;

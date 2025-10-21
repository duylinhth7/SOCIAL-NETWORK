    import { useContext, useState } from "react";
    import AuthContext from "../contexts/AuthContext";
    import { Input, Button, Upload, message } from "antd";
    import { SmileOutlined, UploadOutlined } from "@ant-design/icons";
    import EmojiPicker from "emoji-picker-react";
    import { updateProfileApi } from "../api/users.api";

    function EditProfile() {
        const { user } = useContext(AuthContext);
        const [fullname, setFullname] = useState(user.fullname);
        const [description, setDescription] = useState(user.description || "");
        const [openEmotion, setOpenEmotion] = useState(false);
        const [avatar, setAvatar] = useState(null);
        const [avatarPreview, setAvatarPreview] = useState(user.avatar || "")
        const [loading, setLoading] = useState(false);
        const [messageApi, contextHolder] = message.useMessage();


        // handleEmotion
        const handleEmotion = (e) => {
            const emoji = e.emoji;
            setDescription(prev => prev + emoji)
        }

        // Handle avatar upload
        const handleUpload = (file) => {
            setAvatar(file);          // lưu File object
            setAvatarPreview(URL.createObjectURL(file));
            return false; // prevent upload tự động
        };

        // Submit update
        const handleSubmit = async () => {
            setLoading(true);
            try {
                const data = {
                    fullname,
                    description,
                    avatar
                }
                
                const response = await updateProfileApi(data);
                if (response.status === 200) {
                    messageApi.open({
                        type: "success",
                        content: "Cập nhật thông tin thành công!"
                    });
                    setOpenEmotion(false)
                }
            } catch (err) {
                return err
            }
            setLoading(false);
        };

        return (
            <>
                {contextHolder}
                <div className=" mx-auto p-6 bg-white rounded">
                    <h2 className="text-2xl font-semibold mb-4">Chỉnh sửa profile</h2>

                    {/* Avatar */}
                    <div className="mb-4 flex flex-col items-center bg-[#EFEFEF] py-5 rounded-lg">
                        <img
                            src={avatarPreview || "https://via.placeholder.com/100"}
                            alt="avatar"
                            accept="image/*"
                            className="w-24 h-24 rounded-full object-cover mb-2"
                        />
                        <Upload beforeUpload={handleUpload} showUploadList={false}>
                            <Button icon={<UploadOutlined />}>Đổi ảnh đại diện</Button>
                        </Upload>
                    </div>

                    {/* Fullname */}
                    <div className="mb-4">
                        <label className="block mb-1 font-semibold">Họ và tên</label>
                        <Input
                            value={fullname}
                            onChange={(e) => setFullname(e.target.value)}
                            placeholder="Nhập họ và tên"
                        />
                    </div>

                    {/* Description */}
                    <div className="mb-4 relative">
                        <label className="block mb-1 font-semibold">Mô tả</label>

                        <Input.TextArea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                            placeholder="Viết mô tả về bạn..."
                            className="pr-10" // thêm padding phải để icon không chồng text
                        />

                        {/* Icon nằm góc phải trong textarea */}
                        <span
                            className="absolute bottom-0 right-2 -translate-y-1/2 text-2xl cursor-pointer"
                            onClick={() => setOpenEmotion(!openEmotion)}
                        >
                            <SmileOutlined />
                        </span>

                        {/* Emoji picker */}
                        <div className="absolute bottom-10 right-0 mb-2">
                            <EmojiPicker
                                onEmojiClick={(e) => handleEmotion(e)}
                                open={openEmotion}
                                width={300}
                                height={400}
                            />
                        </div>
                    </div>


                    <Button type="primary" loading={loading} onClick={handleSubmit}>
                        Lưu thay đổi
                    </Button>
                </div>
            </>
        );
    }

    export default EditProfile;

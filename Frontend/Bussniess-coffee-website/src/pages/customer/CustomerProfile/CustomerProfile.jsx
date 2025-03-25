import { useState, useEffect } from "react";
import { Form, Input, Upload, message } from "antd";
// import { UploadOutlined } from "@ant-design/icons";
import Cookies from "js-cookie";
import { api } from "@/untils/config";

const CustomerProfile = () => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [userData, setUserData] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    const fetchUserDetails = async () => {
      const storedUserData = Cookies.get("userData");
      if (storedUserData) {
        const parsedUserData = JSON.parse(storedUserData);
        setUserData(parsedUserData);

        try {
          const response = await api.get(`/api/authenticate/get-user-by-id`, {
            params: { id: parsedUserData.userId },
            headers: {
              Authorization: `Bearer ${parsedUserData.verificationToken}`,
            },
          });

          form.setFieldsValue({
            email: response.data.email,
            fullName: response.data.fullName,
            phoneNumber: response.data.phoneNumber,
          });

          // Set preview image if available
          if (response.data.imagePath) {
            setPreviewImage(response.data.imagePath);
          }
        } catch (error) {
          message.error("Failed to fetch user details");
          console.log(error);
        }
      }
    };

    fetchUserDetails();
  }, [form]);

  const handleFileChange = (info) => {
    let newFileList = [...info.fileList];

    // Limit to single file
    newFileList = newFileList.slice(-1);

    // Only accept image files
    newFileList = newFileList.filter(
      (file) =>
        file.type.startsWith("image/") ||
        file.originFileObj.type.startsWith("image/")
    );

    setFileList(newFileList);

    // Create preview for the first (and only) file
    const file = newFileList[0]?.originFileObj;
    if (file) {
      const reader = new FileReader();
      reader.addEventListener("load", () => setPreviewImage(reader.result));
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (values) => {
    if (!userData) {
      message.error("User data not found");
      return;
    }

    const formData = new FormData();
    formData.append("Id", userData.userId);
    formData.append("Email", values.email);
    formData.append("FullName", values.fullName);
    formData.append("PhoneNumber", values.phoneNumber);

    // Add Username if available
    const storedUserData = Cookies.get("userData");
    if (storedUserData) {
      const parsedUserData = JSON.parse(storedUserData);
      formData.append("Username", parsedUserData.username);
    }

    // Only append image if a file is selected
    if (fileList.length > 0 && fileList[0].originFileObj) {
      formData.append("imageFile", fileList[0].originFileObj);
    }

    try {
      const response = await api.put("/api/authenticate/update", formData, {
        headers: {
          Authorization: `Bearer ${userData.verificationToken}`,
          "Content-Type": "multipart/form-data",
        },
      });

      message.success("Profile updated successfully");

      // Optional: Update stored user data if response includes updated info
      if (response.data) {
        Cookies.set(
          "userData",
          JSON.stringify({
            ...JSON.parse(storedUserData),
            ...response.data,
          })
        );
      }
      window.location.reload();
    } catch (error) {
      console.error(
        "Profile update error:",
        error.response?.data || error.message
      );
      message.error(
        error.response?.data?.message || "Failed to update profile"
      );
    }
  };

  return (
    <div className="w-full flex">
      {/* Left Side - Profile Information (60% width) */}
      <div className="w-3/5 p-8">
        <h2 className="text-2xl font-bold mb-6">Update Profile</h2>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className="space-y-4"
        >
          <Form.Item
            name="email"
            label="Email"
            rules={[
              {
                required: true,
                type: "email",
                message: "Please input a valid email!",
              },
            ]}
          >
            <Input className="w-full" />
          </Form.Item>

          <Form.Item
            name="fullName"
            label="Full Name"
            rules={[
              { required: true, message: "Please input your full name!" },
            ]}
          >
            <Input className="w-full" />
          </Form.Item>

          <Form.Item
            name="phoneNumber"
            label="Phone Number"
            rules={[
              { required: true, message: "Please input your phone number!" },
            ]}
          >
            <Input className="w-full" />
          </Form.Item>

          <Form.Item>
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              Update Profile
            </button>
          </Form.Item>
        </Form>
      </div>

      {/* Right Side - Profile Image (40% width) */}
      <div className="w-2/5 p-8 flex flex-col items-center justify-center">
        <div
          className="w-64 h-64 mb-6 bg-gray-200 flex items-center justify-center"
          style={{ borderRadius: "50%" }}
        >
          {previewImage ? (
            <img
              src={previewImage}
              alt="Profile"
              className="w-full h-full object-cover"
              style={{ borderRadius: "50%" }}
            />
          ) : (
            <span className="text-gray-500">No Image</span>
          )}
        </div>

        <Upload
          listType="picture"
          fileList={fileList}
          onChange={handleFileChange}
          beforeUpload={() => false} // Prevent default upload
          maxCount={1}
          accept="image/*" // Restrict to image files
          showUploadList={false} // Hide upload list
        >
          <button className="bg-gray-100 border px-4 py-2 rounded hover:bg-gray-200">
            Update Profile Image
          </button>
        </Upload>
      </div>
    </div>
  );
};

export default CustomerProfile;

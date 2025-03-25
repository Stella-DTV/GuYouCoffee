import { Outlet, useLocation, useNavigate } from "react-router-dom";
import "./CustomerLayout.scss";
import Cookies from "js-cookie";
import { api } from "@/untils/config";
import { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { LuNotebookText } from "react-icons/lu";
import { MdOutlineLogout } from "react-icons/md";

function CustomerLayout() {
  const [userData, setUserData] = useState({});
  const user = JSON.parse(Cookies.get("userData"));
  const navigate = useNavigate();
  const location = useLocation();
  const getUserData = async () => {
    try {
      const response = await api.get(`/api/authenticate/get-user-by-id`, {
        params: { id: user.userId },
        headers: {
          Authorization: `Bearer ${user.verificationToken}`,
        },
      });
      setUserData(response.data);
    } catch (err) {
      console.error("Lỗi khi lấy dữ liệu user:", err);
    }
  };

  const handleLogout = () => {
    Cookies.remove("userData");
    localStorage.removeItem("orderId");
    navigate("/");
  };

  const pageTitle =
    location.pathname === "/customer-dashboard/profile"
      ? "Trang Cá Nhân"
      : location.pathname === "/customer-dashboard/orders"
      ? "Đơn mua hàng"
      : "Trang Cá Nhân";

  useEffect(() => {
    getUserData();
  }, []);

  return (
    <div className="customer-layout-container mt-[82px]">
      <div className="layout-container">
        <div className="sidebar">
          <div className="user-account">
            <img
              src={userData.imagePath || "/icons/user-icon.jpg"}
              alt="avatar"
            />
            <h2>{userData.fullName}</h2>
          </div>
          <div
            className={`sidebar-item ${
              location.pathname === "/customer-dashboard/profile"
                ? "sidebar-item-active"
                : ""
            }`}
            onClick={() => navigate("/customer-dashboard/profile")}
          >
            <FaUserCircle />
            <p>Tài khoản của tôi</p>
          </div>
          <div
            className={`sidebar-item ${
              location.pathname === "/customer-dashboard/orders"
                ? "sidebar-item-active"
                : ""
            }`}
            onClick={() => navigate("/customer-dashboard/orders")}
          >
            <LuNotebookText />
            <p>Lịch sử mua hàng</p>
          </div>
          <div className="sidebar-item" onClick={handleLogout}>
            <MdOutlineLogout />
            <p>Đăng xuất</p>
          </div>
        </div>
        <div className="wrapper">
          <h1 className="h1-title">{pageTitle}</h1>
          <div className="bg-outlet">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerLayout;

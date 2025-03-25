import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { FaRegUserCircle } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { MdOutlineSpaceDashboard, MdLogout } from "react-icons/md";
import { BiPurchaseTagAlt } from "react-icons/bi";
// import { IoSettingsOutline } from "react-icons/io5";
import "./Header.scss";
import { api } from "@/untils/config";

function Header() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const user = Cookies.get("userData");
  const [data, setData] = useState({});

  useEffect(() => {
    if (user) {
      try {
        setUserData(JSON.parse(user));
      } catch (error) {
        console.error("Lỗi parse userData:", error);
        setUserData(null);
      }
    }
  }, [user]);

  useEffect(() => {
    if (userData && userData.userId) {
      getUserData();
    }
  }, [userData]); // Chỉ gọi API khi `userData` thay đổi và có `userId`

  const getUserData = async () => {
    try {
      const response = await api.get(`/api/authenticate/get-user-by-id`, {
        params: { id: userData.userId },
        headers: {
          Authorization: `Bearer ${userData.verificationToken}`,
        },
      });
      setData(response.data);
    } catch (err) {
      console.error("Lỗi khi lấy dữ liệu user:", err);
    }
  };

  const handleNavigate = (path) => {
    navigate(path);
    setShowDropdown(false);
  };

  const handleLogout = () => {
    Cookies.remove("userData");
    localStorage.removeItem("orderId");
    setUserData(null);
    window.location.reload();
  };

  const renderDropdown = () => {
    if (!userData) return null;

    return (
      <div className="dropdownMenu">
        <div
          className="ddm-item"
          onClick={() => {
            if (userData.roleName === "customer") {
              navigate("/customer-dashboard/profile");
            }
          }}
          style={{
            cursor: userData.roleName === "customer" ? "pointer" : "default",
          }}
        >
          <img
            className="avatar-img"
            src={data.imagePath || "/icons/user-icon.jpg"}
            alt="avatar"
          />
          <p>{data.fullName}</p>
        </div>

        {userData.roleName === "admin" && (
          <div
            className="ddm-item"
            onClick={() => handleNavigate("/admin/dashboard")}
          >
            <MdOutlineSpaceDashboard size={26} style={{ margin: "0 12px" }} />
            <p>Dashboard</p>
          </div>
        )}

        <div
          className="ddm-item"
          onClick={() => handleNavigate("customer-dashboard/orders")}
        >
          <BiPurchaseTagAlt size={26} style={{ margin: "0 12px" }} />
          <p>Đơn mua của tôi</p>
        </div>

        {/* <div className="ddm-item" onClick={() => handleNavigate("/settings")}>
          <IoSettingsOutline size={26} style={{ margin: "0 12px" }} />
          <p>Cài đặt</p>
        </div> */}

        <div className="ddm-item" onClick={handleLogout}>
          <MdLogout size={26} style={{ margin: "0 12px" }} />
          <p>Đăng xuất</p>
        </div>
      </div>
    );
  };

  return (
    <div className="header-container">
      <div className="header-item" onClick={() => handleNavigate("/")}>
        <img src="/logo.png" alt="logo" className="logo-style" />
      </div>

      <div className="header-item">
        <span className="h-item" onClick={() => handleNavigate("/")}>
          Trang chủ
        </span>
        {userData && (
          <span className="h-item" onClick={() => handleNavigate("/custom")}>
            Mix Cà Phê
          </span>
        )}
        <span className="h-item" onClick={() => handleNavigate("/products")}>
          Sản phẩm
        </span>
        <span className="h-item" onClick={() => handleNavigate("/journey")}>
          Hành trình
        </span>
      </div>

      {userData ? (
        <div className="header-item header-user-item">
          <div
            className="user-icon"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <FaRegUserCircle
              size={39}
              color="white"
              style={{
                cursor: "pointer",
                position: "relative",
              }}
            />
            {showDropdown && renderDropdown()}
          </div>
          <button onClick={() => handleNavigate("/cart")}>
            Giỏ hàng
            <FaCartShopping size={25} color="white" />
          </button>
        </div>
      ) : (
        <div className="header-item">
          <button
            className="h-btn btn-sign-in"
            onClick={() => handleNavigate("/sign-in")}
          >
            Đăng nhập
          </button>
          <button
            className="h-btn btn-sign-up"
            onClick={() => handleNavigate("/sign-up")}
          >
            Đăng kí
          </button>
        </div>
      )}
    </div>
  );
}

export default Header;

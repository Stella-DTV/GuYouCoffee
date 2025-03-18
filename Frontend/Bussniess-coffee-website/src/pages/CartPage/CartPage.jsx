import React from "react";
import "./CartPage.scss";
import { GiCheckedShield } from "react-icons/gi";
import { RiDiscountPercentFill } from "react-icons/ri";
import { FaFacebookSquare, FaInstagramSquare, FaPhone } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import { BiSolidDiscount } from "react-icons/bi";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const navigate = useNavigate();
  return (
    <div className="mt-[82px] cart-container">
      <img src="/imgs/coffee2.jpeg" alt="img banner" className="banner" />

      <div className="cart-main">
        <h1 className="title">Giỏ hàng (3 sản phẩm)</h1>
        <div className="main">
          <div className="product-list">
            <CartItem type={"cart"} />
            <CartItem type={"cart"} />
            <CartItem type={"cart"} />
          </div>
          <div className="order-info">
            <div className="info">
              <h2>GuYou xin cam kết</h2>
              <span>
                <GiCheckedShield size={20} />
                <h1>Bảo mật & quyền riêng tư</h1>
              </span>
              <p>
                Thanh Toán An Toàn: Chúng tôi không chia sẻ thông tin cá nhân
                của bạn với bên thứ ba mà không có sự đồng ý của bạn.
              </p>
              <p>
                Bảo Vệ Thông Tin Cá Nhân: Chúng tôi bảo vệ quyền riêng tư của
                bạnhie và giữ thông tin cá nhân của bạn an toàn và bảo mật.
              </p>
            </div>
            <div className="info">
              <h1>Dịch vụ khách hàng</h1>
              <p>Bạn cần sự hỗ trợ từ chúng tôi? Hãy liên hệ ngay</p>
              <span>
                <FaPhone />
                <p>123 45678910</p>
              </span>
              <span>
                <IoMail />
                <p>GuYou@gmail.com</p>
              </span>
              <span>
                <FaFacebookSquare />
                <p>Chúng tôi trên Facebook</p>
              </span>
              <span>
                <FaInstagramSquare />
                <p>Chúng tôi trên Instragram</p>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="total-price">
        <div className="items">
          <div className="item">
            <span>
              <BiSolidDiscount size={28} />
              <p>GuYou voucher</p>
            </span>
            <h4>Chọn hoặc nhập mã &gt;</h4>
          </div>
          <div className="item">
            <p>Tạm tính:</p>
            <h3>00,00đ</h3>
          </div>
          <div className="item">
            <p>Thành tiền:</p>
            <h2>00,00đ</h2>
          </div>
        </div>
        <div className="payment-btn" onClick={() => navigate("/order")}>
          THANH TOÁN NGAY
        </div>
      </div>
    </div>
  );
}

export default CartPage;

export const CartItem = ({ type }) => {
  return (
    <div className="cart-item-container">
      <div className="item-img">
        <img
          src="https://thewoods.net.in/wp-content/uploads/2021/02/hotcofee.jpg"
          alt="item img"
        />
      </div>
      <div className="item-info">
        <div className="info">
          <h2>Espresso Blend</h2>
          <p>250g</p>
          <p>Bao bì custom</p>
          {type === "cart" ? (
            <div>
              <span>
                <button>-</button>
                <p>1</p>
                <button>+</button>
              </span>
              <h3>Xoá</h3>
            </div>
          ) : (
            ""
          )}
        </div>
        <div className="price">
          <h1>00,000đ</h1>
        </div>
      </div>
    </div>
  );
};

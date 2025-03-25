import { useEffect, useState } from "react";
import "./CartPage.scss";
import { GiCheckedShield } from "react-icons/gi";
import { FaFacebookSquare, FaInstagramSquare, FaPhone } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import { BiSolidDiscount } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import {
  getOrderById,
  updateOrderDetail,
  deleteOrderDetail,
} from "@/services/OrderService";

function CartPage() {
  const navigate = useNavigate();
  const [order, setOrder] = useState({});
  const [orderDetail, setOrderDetail] = useState([]);
  let OrderId = localStorage.getItem("orderId");

  const getOrder = async () => {
    try {
      const res = await getOrderById(OrderId);
      setOrder(res || {});
      setOrderDetail(res?.orderDetails || []);
    } catch (error) {
      console.error("Error fetching Order", error);
    }
  };

  const handleUpdateQuantity = async (orderDetailId, newQuantity) => {
    try {
      await updateOrderDetail(orderDetailId, newQuantity);
      // Refresh the order details after update
      await getOrder();
    } catch (error) {
      console.error("Error updating quantity", error);
    }
  };

  const handleDeleteOrderDetail = async (orderDetailId) => {
    try {
      await deleteOrderDetail(orderDetailId);
      // Refresh the order details after deletion
      await getOrder();
    } catch (error) {
      console.error("Error deleting order detail", error);
    }
  };

  useEffect(() => {
    getOrder();
  }, []);

  return (
    <div className="mt-[82px] cart-container">
      <img src="/imgs/coffee2.png" alt="img banner" className="banner" />

      <div className="cart-main">
        <h1 className="title">
          Giỏ hàng ({orderDetail?.length || 0} sản phẩm)
        </h1>
        <div className="main">
          <div className="product-list">
            {orderDetail && orderDetail.length > 0 ? (
              orderDetail.map((item, index) => (
                <CartItem
                  key={index}
                  type={"cart"}
                  orderItem={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onDeleteOrderDetail={handleDeleteOrderDetail}
                />
              ))
            ) : (
              <p>Không có sản phẩm trong giỏ hàng</p>
            )}
          </div>
          <div className="order-info" style={{ marginTop: "-4rem" }}>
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
            <h3>
              {order?.totalAmount
                ? order.totalAmount.toLocaleString("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  })
                : "0 ₫"}
            </h3>
          </div>
          <div className="item">
            <p>Thành tiền:</p>
            <h2>
              {order?.totalAmount
                ? order.totalAmount.toLocaleString("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  })
                : "0 ₫"}
            </h2>
          </div>
        </div>
        <div
          className={`payment-btn ${
            orderDetail.length === 0 ? "disabled" : ""
          }`}
          onClick={() => {
            if (orderDetail.length > 0) navigate("/order");
          }}
        >
          THANH TOÁN NGAY
        </div>
      </div>
    </div>
  );
}

export default CartPage;

export const CartItem = ({
  type,
  orderItem,
  onUpdateQuantity,
  onDeleteOrderDetail,
}) => {
  if (!orderItem) {
    return null; // Không render nếu không có dữ liệu
  }

  const handleQuantityChange = (change) => {
    const newQuantity = orderItem.quantity + change;
    if (newQuantity > 0) {
      onUpdateQuantity(orderItem.orderDetailId, newQuantity);
    }
  };

  return (
    <div className="cart-item-container">
      <div className="item-img">
        <img src={orderItem?.finalImagePath} alt="item img" />
      </div>
      <div className="item-info">
        <div className="info">
          <h2>{orderItem?.name}</h2>
          <p>500g</p>
          {type === "cart" ? (
            <div>
              <span>
                <button onClick={() => handleQuantityChange(-1)}>-</button>
                <p>{orderItem.quantity}</p>
                <button onClick={() => handleQuantityChange(1)}>+</button>
              </span>
              <h3 onClick={() => onDeleteOrderDetail(orderItem.orderDetailId)}>
                Xoá
              </h3>
            </div>
          ) : (
            ""
          )}
        </div>
        <div className="price">
          <h1>
            {orderItem.unitPrice
              ? orderItem.unitPrice.toLocaleString("vi-VN", {
                  style: "currency",
                  currency: "VND",
                })
              : "Đang cập nhật..."}
          </h1>
        </div>
      </div>
    </div>
  );
};

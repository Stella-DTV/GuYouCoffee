// import React, { useEffect, useState } from "react";
// import "./ConfirmOrderPage.scss";
// import { Form, Input, Radio } from "antd";
// import { CartItem } from "../CartPage/CartPage";
// import { IoReturnUpBack } from "react-icons/io5";
// import { useNavigate } from "react-router-dom";
// import { getOrderById } from "@/services/OrderService";

// function ConfirmOrderPage() {
//   const [form] = Form.useForm();
//   const navigate = useNavigate();
//   const [order, setOrder] = useState([]);
//   const [orderDetail, setOrderDetail] = useState([]);
//   const OrderId = localStorage.getItem("orderId");

//   const getOrder = async () => {
//     try {
//       const res = await getOrderById(OrderId);
//       setOrder(res);
//       setOrderDetail(res.orderDetails);
//     } catch (error) {
//       console.error("Error fetching Order", error);
//     }
//   };

//   useEffect(() => {
//     getOrder();
//   }, []);

//   return (
//     <div className="cop-container">
//       <div className="cop-wrapper">
//         <img src="/logo-ngang.png" alt="logo" />
//         <h2 className="h2-title">Thông tin nhận hàng</h2>
//         <Form form={form} layout="vertical">
//           <Form.Item
//             // label="Họ và tên"
//             name="name"
//             rules={[{ required: true, message: "Vui lòng nhập tên liên hệ!" }]}
//           >
//             <Input placeholder="Tên liên hệ" />
//           </Form.Item>
//           <Form.Item
//             name="phoneNumber"
//             rules={[
//               { required: true, message: "Vui lòng nhập số điện thoại!" },
//               {
//                 pattern: /^0\d{9}$/,
//                 message: "Số điện thoại phải có 10 chữ số và bắt đầu bằng 0!",
//               },
//             ]}
//           >
//             <Input
//               addonBefore="+84"
//               placeholder="Số điện thoại"
//               maxLength={10}
//             />
//           </Form.Item>
//           <Form.Item
//             name="address"
//             rules={[{ required: true, message: "Vui lòng nhập địa chỉ nhà!" }]}
//           >
//             <Input placeholder="Địa chỉ nhà" />
//           </Form.Item>
//           <Form.Item
//             name="city"
//             rules={[{ required: true, message: "Vui lòng nhập thành phố!" }]}
//           >
//             <Input placeholder="Thành phố" />
//           </Form.Item>
//           <Form.Item name="note">
//             <Input.TextArea
//               placeholder="Ghi chú (Tùy chọn)"
//               rows={3}
//               style={{
//                 resize: "none",
//                 overflow: "auto",
//               }}
//             />
//           </Form.Item>
//         </Form>
//         <h2 className="h2-title">Thanh toán</h2>
//         <div className="payment-type">
//           <Radio defaultChecked disabled={true} />
//           <p>Thanh toán qua ngân hàng</p>
//         </div>
//       </div>
//       <div className="cop-wrapper">
//         <h2 className="h2-title">Giỏ hàng ({orderDetail?.length} sản phẩm)</h2>
//         <div className="order-ls">
//           {orderDetail.map((item) => (
//             <CartItem type={"order"} orderItem={item} />
//           ))}
//         </div>

//         <h3>Tóm Tắt</h3>
//         <div className="bill">
//           <p>
//             <span>Tạm tính</span>
//             <span>
//               {order.totalAmount
//                 ? order.totalAmount.toLocaleString("vi-VN", {
//                     style: "currency",
//                     currency: "VND",
//                   })
//                 : "Đang cập nhật..."}
//             </span>
//           </p>
//           <p>
//             <span>Phí vận chuyển</span>
//             <span>0đ</span>
//           </p>
//           <p>
//             <span>Tổng cộng</span>
//             <span>
//               {order.totalAmount
//                 ? order.totalAmount.toLocaleString("vi-VN", {
//                     style: "currency",
//                     currency: "VND",
//                   })
//                 : "Đang cập nhật..."}
//             </span>
//           </p>
//         </div>
//         <div className="order-item">
//           <a href="/cart" onClick={(e) => navigate("/cart")}>
//             <IoReturnUpBack />
//             <span>Quay lại giỏ hàng</span>
//           </a>

//           <button>ĐẶT HÀNG NGAY</button>
//         </div>
//         <p className="policy">
//           Khi nhấn 'Đặt Hàng', tôi xác nhận rằng đã đọc và hiểu rõ tất cả các{" "}
//           <span>Điều khoản và chính sách</span>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default ConfirmOrderPage;

import React, { useEffect, useState } from "react";
import "./ConfirmOrderPage.scss";
import { Form, Input, Radio, message } from "antd";
import { CartItem } from "../CartPage/CartPage";
import { IoReturnUpBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { getOrderById } from "@/services/OrderService";
import { api } from "@/untils/config";
import Cookies from "js-cookie";

function ConfirmOrderPage() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [order, setOrder] = useState([]);
  const [orderDetail, setOrderDetail] = useState([]);
  const [loading, setLoading] = useState(false);
  const OrderId = localStorage.getItem("orderId");

  const getOrder = async () => {
    try {
      const res = await getOrderById(OrderId);
      setOrder(res);
      setOrderDetail(res.orderDetails);
    } catch (error) {
      console.error("Error fetching Order", error);
      message.error("Không thể tải thông tin đơn hàng");
    }
  };

  useEffect(() => {
    getOrder();
  }, []);

  const createShippingDetail = async (values) => {
    try {
      const user = JSON.parse(Cookies.get("userData"));
      const res = await api.post(
        "/api/shippingdetail",
        {
          orderId: Number(OrderId),
          address: values.address,
          city: values.city,
          phoneNumber: values.phoneNumber,
          name: values.name,
          note: values.note || "",
        },
        {
          headers: {
            Authorization: `Bearer ${user.verificationToken}`,
            "Content-Type": "application/json",
          },
        }
      );
      return res.data;
    } catch (error) {
      console.error("Error creating shipping detail", error);
      throw error;
    }
  };

  const createPayment = async () => {
    try {
      const user = JSON.parse(Cookies.get("userData"));
      const res = await api.post(
        "/api/payment/create-payment-payos",
        {
          orderId: Number(OrderId),
          amount: order.totalAmount,
          paymentMethod: "Online Banking",
        },
        {
          headers: {
            Authorization: `Bearer ${user.verificationToken}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.error("Error creating payment", error);
      throw error;
    }
  };

  const handlePlaceOrder = async () => {
    try {
      setLoading(true);

      // Validate form
      await form.validateFields();
      const values = form.getFieldsValue();

      // Create shipping detail
      await createShippingDetail(values);

      // Create payment
      const paymentResult = await createPayment();

      // Redirect to checkout URL
      if (paymentResult && paymentResult.checkoutUrl) {
        window.location.href = paymentResult.checkoutUrl;
      } else {
        message.error("Không thể tạo thanh toán, vui lòng thử lại sau");
      }
    } catch (error) {
      if (error.errorFields) {
        message.error("Vui lòng điền đầy đủ thông tin");
      } else {
        message.error("Đã xảy ra lỗi, vui lòng thử lại sau");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cop-container">
      <div className="cop-wrapper">
        <img src="/logo-ngang.png" alt="logo" />
        <h2 className="h2-title">Thông tin nhận hàng</h2>
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            rules={[{ required: true, message: "Vui lòng nhập tên liên hệ!" }]}
          >
            <Input placeholder="Tên liên hệ" />
          </Form.Item>
          <Form.Item
            name="phoneNumber"
            rules={[
              { required: true, message: "Vui lòng nhập số điện thoại!" },
              {
                pattern: /^0\d{9}$/,
                message: "Số điện thoại phải có 10 chữ số và bắt đầu bằng 0!",
              },
            ]}
          >
            <Input
              addonBefore="+84"
              placeholder="Số điện thoại"
              maxLength={10}
            />
          </Form.Item>
          <Form.Item
            name="address"
            rules={[{ required: true, message: "Vui lòng nhập địa chỉ nhà!" }]}
          >
            <Input placeholder="Địa chỉ nhà" />
          </Form.Item>
          <Form.Item
            name="city"
            rules={[{ required: true, message: "Vui lòng nhập thành phố!" }]}
          >
            <Input placeholder="Thành phố" />
          </Form.Item>
          <Form.Item name="note">
            <Input.TextArea
              placeholder="Ghi chú (Tùy chọn)"
              rows={3}
              style={{
                resize: "none",
                overflow: "auto",
              }}
            />
          </Form.Item>
        </Form>
        <h2 className="h2-title">Thanh toán</h2>
        <div className="payment-type">
          <Radio defaultChecked disabled={true} />
          <p>Thanh toán qua ngân hàng</p>
        </div>
      </div>
      <div className="cop-wrapper">
        <h2 className="h2-title">Giỏ hàng ({orderDetail?.length} sản phẩm)</h2>
        <div className="order-ls">
          {orderDetail.map((item, index) => (
            <CartItem key={index} type={"order"} orderItem={item} />
          ))}
        </div>

        <h3>Tóm Tắt</h3>
        <div className="bill">
          <p>
            <span>Tạm tính</span>
            <span>
              {order.totalAmount
                ? order.totalAmount.toLocaleString("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  })
                : "Đang cập nhật..."}
            </span>
          </p>
          <p>
            <span>Phí vận chuyển</span>
            <span>0đ</span>
          </p>
          <p>
            <span>Tổng cộng</span>
            <span>
              {order.totalAmount
                ? order.totalAmount.toLocaleString("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  })
                : "Đang cập nhật..."}
            </span>
          </p>
        </div>
        <div className="order-item">
          <a
            href="/cart"
            onClick={(e) => {
              e.preventDefault();
              navigate("/cart");
            }}
          >
            <IoReturnUpBack />
            <span>Quay lại giỏ hàng</span>
          </a>

          <button onClick={handlePlaceOrder} disabled={loading}>
            {loading ? "ĐANG XỬ LÝ..." : "ĐẶT HÀNG NGAY"}
          </button>
        </div>
        <p className="policy">
          Khi nhấn 'Đặt Hàng', tôi xác nhận rằng đã đọc và hiểu rõ tất cả các{" "}
          <span>Điều khoản và chính sách</span>
        </p>
      </div>
    </div>
  );
}

export default ConfirmOrderPage;

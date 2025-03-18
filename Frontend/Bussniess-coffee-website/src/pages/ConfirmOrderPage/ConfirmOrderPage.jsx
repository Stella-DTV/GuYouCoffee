import React from "react";
import "./ConfirmOrderPage.scss";
import { Form, Input, Radio } from "antd";
import { CartItem } from "../CartPage/CartPage";
import { IoReturnUpBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

function ConfirmOrderPage() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const price = 10000;

  return (
    <div className="cop-container">
      <div className="cop-wrapper">
        <img src="/logo-ngang.png" alt="logo" />
        <h2 className="h2-title">Thông tin nhận hàng</h2>
        <Form form={form} layout="vertical">
          <Form.Item
            // label="Họ và tên"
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
        <h2 className="h2-title">Giỏ hàng (3 sản phẩm)</h2>
        <div className="order-ls">
          <CartItem type={"order"} />
          <CartItem type={"order"} />
          <CartItem type={"order"} />
        </div>

        <h3>Tóm Tắt</h3>
        <div className="bill">
          <p>
            <span>Tạm tính</span>
            <span>
              {price
                ? price.toLocaleString("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  })
                : "Đang cập nhật..."}
            </span>
          </p>
          <p>
            <span>Phí vận chuyển</span>
            <span>
              {price
                ? price.toLocaleString("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  })
                : "Đang cập nhật..."}
            </span>
          </p>
          <p>
            <span>Tổng cộng</span>
            <span>
              {price
                ? price.toLocaleString("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  })
                : "Đang cập nhật..."}
            </span>
          </p>
        </div>
        <div className="order-item">
          <a href="/cart" onClick={(e) => navigate("/cart")}>
            <IoReturnUpBack />
            <span>Quay lại giỏ hàng</span>
          </a>

          <button>ĐẶT HÀNG NGAY</button>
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

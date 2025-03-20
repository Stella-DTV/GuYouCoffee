// import React, { useEffect } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import { Spin, Result, Button } from "antd";

// const PaymentCallbackPage = () => {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();

//   const code = searchParams.get("code");
//   const id = searchParams.get("id");
//   const paymentStatus = searchParams.get("status");
//   const orderCode = searchParams.get("orderCode");
//   const isCanceled = searchParams.get("cancel") === "true";

//   useEffect(() => {
//     if (!orderCode) {
//       navigate("/");
//     }

//     const submitPaymentMethod = async () => {
//       try {
//         await submitPayment(code, id, paymentStatus, orderCode, isCanceled);
//         localStorage.removeItem("orderId");
//       } catch (error) {
//         console.error("Error submitting payment", error);
//       }
//     };

//     submitPaymentMethod();
//   }, []);

//   return (
//     <div style={{ textAlign: "center", padding: "50px" }}>
//       {paymentStatus === "PAID" ? (
//         <Result
//           status="success"
//           title="Thanh toán thành công!"
//           subTitle={`Mã đơn hàng: ${orderCode}`}
//           extra={[
//             <Button type="primary" onClick={() => navigate("/")}>
//               Về trang chủ
//             </Button>,
//           ]}
//         />
//       ) : isCanceled ? (
//         <Result
//           status="warning"
//           title="Bạn đã hủy thanh toán"
//           subTitle="Vui lòng thử lại hoặc chọn phương thức thanh toán khác."
//           extra={[
//             <Button type="primary" onClick={() => navigate("/cart")}>
//               Quay lại giỏ hàng
//             </Button>,
//           ]}
//         />
//       ) : (
//         <Spin size="large" />
//       )}
//     </div>
//   );
// };

// export default PaymentCallbackPage;

import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Spin, Result, Button } from "antd";
import { api } from "@/untils/config";
import Cookies from "js-cookie";

const PaymentCallbackPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const code = searchParams.get("code");
  const id = searchParams.get("id");
  const paymentStatus = searchParams.get("status");
  const orderCode = searchParams.get("orderCode");
  const isCanceled = searchParams.get("cancel");

  // Add the missing submitPayment function
  const submitPayment = async (code, id, status, orderCode, isCanceled) => {
    try {
      const user = JSON.parse(Cookies.get("userData"));
      await api.get(
        `/api/payment/callback-payos?code=${code}&id=${id}&cancel=${isCanceled}&status=${status}&orderCode=${orderCode}`,
        {
          headers: {
            Authorization: `Bearer ${user.verificationToken}`,
          },
        }
      );
    } catch (error) {
      console.error("Error submitting payment callback", error);
      throw error;
    }
  };

  useEffect(() => {
    if (!orderCode) {
      navigate("/");
      return;
    }

    const submitPaymentMethod = async () => {
      try {
        await submitPayment(code, id, paymentStatus, orderCode, isCanceled);
        localStorage.removeItem("orderId");
      } catch (error) {
        console.error("Error submitting payment", error);
      }
    };

    submitPaymentMethod();
  }, [code, id, paymentStatus, orderCode, isCanceled, navigate]);

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      {paymentStatus === "PAID" ? (
        <Result
          status="success"
          title="Thanh toán thành công!"
          subTitle={`Mã đơn hàng: ${orderCode}`}
          extra={[
            <Button type="primary" key="home" onClick={() => navigate("/")}>
              Về trang chủ
            </Button>,
          ]}
        />
      ) : isCanceled ? (
        <Result
          status="warning"
          title="Bạn đã hủy thanh toán"
          subTitle="Vui lòng thử lại hoặc chọn phương thức thanh toán khác."
          extra={[
            <Button type="primary" key="cart" onClick={() => navigate("/cart")}>
              Quay lại giỏ hàng
            </Button>,
          ]}
        />
      ) : (
        <Spin size="large" />
      )}
    </div>
  );
};

export default PaymentCallbackPage;

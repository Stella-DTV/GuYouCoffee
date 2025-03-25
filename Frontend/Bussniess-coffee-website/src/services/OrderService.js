import { api } from "@/untils/config";
import Cookies from "js-cookie";

export const createOrder = async (order) => {
    const user = JSON.parse(Cookies.get("userData"));
       const res = await api.post('/api/order', order, {
            headers: {
                Authorization: `Bearer ${user.verificationToken}`
            }
        });
        return res.data;
};

export const createOrderDetail = async (orderDetail) => {
    const user = JSON.parse(Cookies.get("userData"));
    const res = await api.post('/api/orderdetail', orderDetail, {
        headers: {
            Authorization: `Bearer ${user.verificationToken}`
        }
    });
    return res.data;
}

export const getOrderById = async (orderId) => {
    const user = JSON.parse(Cookies.get("userData"));
        const res = await api.get(`/api/order/${orderId}`, {
            headers: {
                Authorization: `Bearer ${user.verificationToken}`
            }
        });
        return res.data;
}

export const submitPayment = async (code, id, status, orderCode,isCanceled  ) => {
    const user = JSON.parse(Cookies.get("userData"));
    const res = await api.post(`/api/payment/callback-payos?code=${code}&id=${id}&cancel=${isCanceled}&status=${status}&orderCode=${orderCode}`,{}, {
        headers: {
            Authorization: `Bearer ${user.verificationToken}`
        }
    });
    return res.data;
}

export const getAllOrders = async (pageNumber = 1, pageSize = 10) => {
    const user = JSON.parse(Cookies.get("userData"));
    const res = await api.get("/api/order/getall", {
        headers: {
            Authorization: `Bearer ${user.verificationToken}`
        },
        params: {
            pageNumber,
            pageSize
        }
    });
    return res.data;
};

export const updateOrderDetail = async (orderDetailId, quantity) => {
  try {
    const token = localStorage.getItem('token'); // Assuming token is stored in localStorage
    const response = await api.put(
      '/api/orderdetail',
      { orderDetailId, quantity },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        }
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error updating order detail:', error);
    throw error;
  }
};

export const deleteOrderDetail = async (orderDetailId) => {
  try {
    const token = localStorage.getItem('token'); // Assuming token is stored in localStorage
    const response = await api.delete(
      `/api/orderdetail/${orderDetailId}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error deleting order detail:', error);
    throw error;
  }
};
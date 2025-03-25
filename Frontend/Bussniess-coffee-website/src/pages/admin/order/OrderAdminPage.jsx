import React, { useEffect, useState } from "react";
import { ConfigProvider, Table, Tag, Modal, Button } from "antd";
// import { formatDate, formatCurrency } from "@/utils/formatters"; // Assume you have these utility functions
import Cookies from "js-cookie";

function OrderAdminPage() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10 });

  // Fetch orders
  const fetchOrders = async () => {
    try {
      const token = Cookies.get("userData")
        ? JSON.parse(Cookies.get("userData")).verificationToken
        : null;

      const response = await fetch(
        "https://guyouapiservices20250320132433.azurewebsites.net/api/order/getall",
        {
          method: "GET",
          headers: {
            accept: "text/plain",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }

      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Open detail modal
  const showOrderDetails = (order) => {
    setSelectedOrder(order);
    setIsDetailModalOpen(true);
  };

  // Status color mapping
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "orange";
      case "Complete":
        return "green";
      case "Cancelled":
        return "red";
      default:
        return "default";
    }
  };

  // Columns configuration
  const columns = [
    {
      title: "Order ID",
      dataIndex: "orderId",
      key: "orderId",
      align: "center",
    },
    {
      title: "Order Date",
      dataIndex: "orderDate",
      key: "orderDate",
      render: (date) => formatDate(date, "h:mm:ss DD/MM/YYYY"),
    },
    {
      title: "Payment Method",
      dataIndex: "paymentMethod",
      key: "paymentMethod",
    },
    {
      title: "Total Amount",
      dataIndex: "totalAmount",
      key: "totalAmount",
      render: (amount) => formatCurrency(amount),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      filters: [
        { text: "Pending", value: "Pending" },
        { text: "Complete", value: "Complete" },
        { text: "Cancelled", value: "Cancelled" },
      ],
      onFilter: (value, record) => record.status === value,
      render: (status) => <Tag color={getStatusColor(status)}>{status}</Tag>,
    },
    {
      title: "Action",
      key: "action",
      align: "center",
      render: (_, record) => (
        <Button type="link" onClick={() => showOrderDetails(record)}>
          Detail
        </Button>
      ),
    },
  ];

  return (
    <div className="order-admin-container p-4">
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#A27B5A",
          },
          components: {
            Table: {
              headerBorderRadius: 0,
              headerBg: "white",
              borderColor: "grey",
              colorPrimary: "#A27B5A",
            },
            Tag: {
              colorPrimaryBg: "#E5D5C5",
              colorPrimaryBorder: "#A27B5A",
            },
          },
        }}
      >
        <Table
          columns={columns}
          dataSource={orders}
          rowKey="orderId"
          pagination={{
            current: pagination.current,
            pageSize: pagination.pageSize,
            onChange: (page, pageSize) =>
              setPagination({ current: page, pageSize }),
          }}
        />
      </ConfigProvider>

      {/* Order Details Modal */}
      <Modal
        title={`Order Details #${selectedOrder?.orderId}`}
        open={isDetailModalOpen}
        onCancel={() => setIsDetailModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalOpen(false)}>
            Close
          </Button>,
        ]}
        width={600}
      >
        {selectedOrder && (
          <div className="order-details p-4">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="font-semibold">Order Date:</p>
                <p>
                  {formatDate(selectedOrder.orderDate, "h:mm:ss DD/MM/YYYY")}
                </p>
              </div>
              <div>
                <p className="font-semibold">Payment Method:</p>
                <p>{selectedOrder.paymentMethod}</p>
              </div>
              <div>
                <p className="font-semibold">Total Amount:</p>
                <p>{formatCurrency(selectedOrder.totalAmount)}</p>
              </div>
              <div>
                <p className="font-semibold">Status:</p>
                <Tag color={getStatusColor(selectedOrder.status)}>
                  {selectedOrder.status}
                </Tag>
              </div>
            </div>

            <h3 className="text-lg font-bold mb-2">Order Items</h3>
            <div className="order-items">
              {selectedOrder.orderDetails.length > 0 ? (
                selectedOrder.orderDetails.map((item) => (
                  <div
                    key={item.orderDetailId}
                    className="border-b py-2 flex justify-between"
                  >
                    <div>
                      <p>Coffee Mix ID: {item.coffeeMixId}</p>
                      <p>Packaging ID: {item.packagingId}</p>
                    </div>
                    <div className="text-right">
                      <p>Quantity: {item.quantity}</p>
                      <p>Unit Price: {formatCurrency(item.unitPrice)}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p>No items in this order</p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

const formatDate = (dateString, format = "h:mm:ss DD/MM/YYYY") => {
  const date = new Date(dateString);
  const pad = (num) => num.toString().padStart(2, "0");

  const formats = {
    "h:mm:ss DD/MM/YYYY": () =>
      `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
        date.getSeconds()
      )} ` +
      `${pad(date.getDate())}/${pad(
        date.getMonth() + 1
      )}/${date.getFullYear()}`,
  };

  return formats[format] ? formats[format]() : date.toLocaleString();
};

const formatCurrency = (amount, locale = "vi-VN", currency = "VND") => {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
  }).format(amount);
};

export default OrderAdminPage;

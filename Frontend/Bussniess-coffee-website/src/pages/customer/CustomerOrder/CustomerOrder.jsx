import { useState, useEffect } from "react";
import { Table, Tag, Modal, Descriptions, Image } from "antd";
import Cookies from "js-cookie";
import { api } from "@/untils/config";

const CustomerOrder = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  // Status color mapping
  const statusColorMap = {
    Complete: "green",
    Pending: "orange",
    Processing: "blue",
    Cancelled: "red",
  };

  // Fetch user orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const userData = JSON.parse(Cookies.get("userData"));
        const response = await api.get("/api/dashboard/user-orders", {
          headers: {
            Authorization: `Bearer ${userData.verificationToken}`,
          },
        });
        setOrders(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch orders", error);
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Show order details modal
  const showOrderDetails = (order) => {
    setSelectedOrder(order);
    setIsModalVisible(true);
  };

  // Table columns configuration
  const columns = [
    {
      title: "Order Date",
      dataIndex: "orderDate",
      key: "orderDate",
      render: (text) => formatDate(text),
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
      render: (text) => `${text.toLocaleString()} VND`,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      filters: [
        { text: "Complete", value: "Complete" },
        // { text: "Pending", value: "Pending" },
        // { text: "Processing", value: "Processing" },
        { text: "Cancelled", value: "Cancelled" },
      ],
      onFilter: (value, record) => record.status === value,
      render: (status) => (
        <Tag color={statusColorMap[status] || "default"}>{status}</Tag>
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <button
          onClick={() => showOrderDetails(record)}
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition-colors"
        >
          Detail
        </button>
      ),
    },
  ];

  return (
    <div className="p-6 ">
      <Table
        columns={columns}
        dataSource={orders}
        loading={loading}
        rowKey="orderId"
        // className="shadow-md"
      />

      {selectedOrder && (
        <Modal
          title={`Order #${selectedOrder.orderId} Details`}
          visible={isModalVisible}
          onCancel={() => setIsModalVisible(false)}
          footer={null}
          width={800}
        >
          <Descriptions bordered column={2} className="mb-6">
            <Descriptions.Item label="Order Date">
              {formatDate(selectedOrder.orderDate)}
            </Descriptions.Item>
            <Descriptions.Item label="Payment Method">
              {selectedOrder.paymentMethod}
            </Descriptions.Item>
            <Descriptions.Item label="Total Amount">
              {selectedOrder.totalAmount.toLocaleString()} VND
            </Descriptions.Item>
            <Descriptions.Item label="Status">
              <Tag color={statusColorMap[selectedOrder.status] || "default"}>
                {selectedOrder.status}
              </Tag>
            </Descriptions.Item>
          </Descriptions>

          <h2 className="text-xl font-semibold mb-4">Order Items</h2>
          <div className="space-y-4">
            {selectedOrder.orderDetails.map((item) => (
              <div
                key={item.orderDetailId}
                className="flex items-center border rounded-lg p-4 bg-white shadow-sm"
              >
                <Image
                  src={item.finalImagePath}
                  alt={item.name}
                  width={80}
                  height={80}
                  className="object-cover rounded mr-4"
                />
                <div className="flex-grow">
                  <h3 className="font-semibold">{item.name}</h3>
                  <div className="text-gray-600">
                    <p>Quantity: {item.quantity}</p>
                    <p>Unit Price: {item.unitPrice.toLocaleString()} VND</p>
                  </div>
                </div>
                <div className="font-bold">
                  Total: {(item.quantity * item.unitPrice).toLocaleString()} VND
                </div>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

export default CustomerOrder;

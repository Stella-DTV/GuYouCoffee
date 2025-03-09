import {
  createCoffeeBean,
  fetchAllCoffeeBean,
  updateCoffeeBean,
} from "@/services/coffeeBeanService";
import {
  Button,
  ConfigProvider,
  Form,
  Input,
  InputNumber,
  Modal,
  Switch,
  Table,
} from "antd";
import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";

function CoffeeBeanManagement() {
  // const [data, setData] = useState([
  //   {
  //     isActive: true,
  //     coffeeBeanId: 1,
  //     name: "Arabica",
  //     description: "Thơm quyến rũ, chua thanh tao.",
  //     price: 450000,
  //   },
  //   {
  //     isActive: true,
  //     coffeeBeanId: 2,
  //     name: "Robusta",
  //     description: "Đậm đà, hậu vị mạnh, caffeine cao.",
  //     price: 250000,
  //   },
  //   {
  //     isActive: true,
  //     coffeeBeanId: 3,
  //     name: "Culi Robusta",
  //     description: "Đắng đậm, bùng nổ năng lượng.",
  //     price: 300000,
  //   },
  //   {
  //     isActive: true,
  //     coffeeBeanId: 4,
  //     name: "Culi Arabica",
  //     description: "Đắng nhẹ, thơm nồng nàn.",
  //     price: 500000,
  //   },
  //   {
  //     isActive: false,
  //     coffeeBeanId: 5,
  //     name: "Moka",
  //     description: "Thơm ngọt, chua thanh sang trọng.",
  //     price: 600000,
  //   },
  //   {
  //     isActive: false,
  //     coffeeBeanId: 6,
  //     name: "Cherry",
  //     description: "Chua nhẹ, hậu vị ngọt dịu.",
  //     price: 350000,
  //   },
  // ]);

  const [data, setData] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [selectedCoffeeBean, setSelectedCoffeeBean] = useState(null);
  const [editingCoffeeBean, setEditingCoffeeBean] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [form] = Form.useForm();
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10 });

  // Lọc danh sách dựa trên từ khóa tìm kiếm
  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  // Xử lý sự kiện tìm kiếm
  const handleSearch = (e) => {
    setSearchText(e.target.value);
  };

  const handleStatusChange = (checked, coffeeBeanId) => {
    const newData = data.map((item) =>
      item.coffeeBeanId === coffeeBeanId ? { ...item, isActive: checked } : item
    );
    setData(newData);
  };

  const confirmStatusChange = (record) => {
    setSelectedCoffeeBean(record);
    setIsConfirmModalOpen(true);
    // console.log(selectedCoffeeBean.isActive);
  };

  const handleConfirmChange = () => {
    if (selectedCoffeeBean) {
      const newData = data.map((item) =>
        item.coffeeBeanId === selectedCoffeeBean.coffeeBeanId
          ? { ...item, isActive: !item.isActive }
          : item
      );
      setData(newData);
    }
    setIsConfirmModalOpen(false);
    setSelectedCoffeeBean(null);
  };

  const handleCancelConfirm = () => {
    setIsConfirmModalOpen(false);
    setSelectedCoffeeBean(null);
  };

  // Mở Modal (Tạo hoặc Chỉnh sửa)
  const showModal = (CoffeeBean = null) => {
    setEditingCoffeeBean(CoffeeBean);
    setIsModalOpen(true);
    form.setFieldsValue(
      CoffeeBean || { name: "", description: "", price: 0, isActive: true }
      // ...record,
    );
  };

  // Đóng Modal
  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingCoffeeBean(null);
    form.resetFields();
  };

  // Submit Form
  const handleSubmit = (values) => {
    form.validateFields().then(async (values) => {
      try {
        // console.log("Submitting values:", values);
        if (editingCoffeeBean) {
          // Cập nhật CoffeeBean
          const res = await updateCoffeeBean({
            ...editingCoffeeBean,
            ...values,
          });
          // console.log("Update response:", res);
          setData((prevData) =>
            prevData.map((coffee) =>
              coffee.coffeeBeanId === editingCoffeeBean.coffeeBeanId
                ? { ...editingCoffeeBean, ...values }
                : coffee
            )
          );
        } else {
          // Thêm CoffeeBean mới
          const newCoffeeBean = await createCoffeeBean(values);
          // console.log("Create response:", newCoffeeBean);
          setData((prevData) => [...prevData, newCoffeeBean]);
        }
      } catch (error) {
        console.error("Fail to save Coffee Bean", error);
      }
      handleCancel();
    });
  };

  // console.log(createCoffeeBean, updateCoffeeBean);

  const columns = [
    {
      title: <p className="text-center text-base">No</p>,
      dataIndex: "index",
      key: "index",
      align: "center",
      width: "10%",
      render: (_, __, index) =>
        (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    {
      title: <p className=" text-base">Name</p>,
      dataIndex: "name",
      key: "name",
      width: "25%",
      render: (text) => <p className="font-semibold">{text}</p>,
    },
    {
      title: <p className="text-base">Description</p>,
      key: "description",
      dataIndex: "description",
      width: "30%",
    },
    {
      title: <p className="text-base">Price</p>,
      key: "price",
      dataIndex: "price",
      render: (_, record) => (
        <p>
          {record.price.toLocaleString("vi-VN", {
            style: "currency",
            currency: "VND",
          })}
        </p>
      ),
    },
    {
      title: <p className="text-center text-base">Status</p>,
      dataIndex: "isActive",
      key: "isActive",
      align: "center",
      width: "15%",
      render: (status, record) => (
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: "#A27B5A",
            },
          }}
        >
          <Switch
            checked={record.isActive}
            onChange={() => confirmStatusChange(record)}
          />
        </ConfigProvider>
      ),
    },
    {
      title: <p className="text-center text-base">Action</p>,
      key: "action",
      align: "center",
      render: (_, record) => (
        <a
          className="text-center hover:text-[#A27B5A] hover:underline text-base cursor-pointer"
          onClick={() => showModal(record)}
        >
          Edit
        </a>
      ),
    },
  ];

  const getData = async () => {
    try {
      const res = await fetchAllCoffeeBean();
      setData(res.items.$values);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  useEffect(() => {
    getData();
  }, [data]);
  // console.log("Coffee Bean", data);

  return (
    <div className="category-container">
      <div className="wrapper">
        <div className="search">
          <input
            type="text"
            placeholder="Search"
            value={searchText}
            onChange={handleSearch}
          />
          <span>
            <IoSearch />
          </span>
        </div>
        <div className="add-category-btn" onClick={() => showModal()}>
          <FaPlus />
          Add New Coffee Bean
        </div>
      </div>
      <div className="wrapper">
        <ConfigProvider
          theme={{
            components: {
              Table: {
                headerBorderRadius: 0,
                headerBg: "white",
                borderColor: "grey",
                filterDropdownBg: "white",
                // colorText: "#A27B5A",
                colorPrimary: "#A27B5A",
              },
              Button: {
                colorPrimary: "#A27B5A", // Nút "OK"
                colorPrimaryHover: "#c0916a",
                defaultActiveBg: "#A27B5A",
              },
              Checkbox: {
                colorPrimary: "#A27B5A", // Checkbox
                colorPrimaryHover: "#8F6A4E",
              },
              Link: {
                colorLink: "#A27B5A", // Màu chữ Reset
                colorLinkHover: "#8F6A4E",
              },
              Pagination: {
                colorPrimary: "#A27B5A", // Màu chữ của trang active
                colorPrimaryHover: "#8F6A4E", // Màu hover của số trang
                itemActiveBg: "white", // Background của trang active
                itemActiveColor: "white", // Màu chữ của trang active
                itemBg: "white", // Background của các trang khác
                itemBorderColor: "#A27B5A", // Viền của các trang
                itemHoverBg: "#E5D5C5", // Background khi hover vào trang
              },
            },
          }}
        >
          <Table
            columns={columns}
            dataSource={filteredData}
            showSorterTooltip
            rowKey="coffeeBeanId"
            pagination={{
              current: pagination.current,
              pageSize: pagination.pageSize,
              onChange: (page, pageSize) =>
                setPagination({ current: page, pageSize }),
            }}
            components={{
              header: {
                cell: (props) => (
                  <th
                    {...props}
                    style={{
                      //   textAlign: "center",
                      borderTop: "2px solid #A27B5A",
                      borderBottom: "2px solid #A27B5A",
                      background: "white",
                    }}
                  />
                ),
              },
            }}
          />
        </ConfigProvider>
      </div>
      {/* Modal Create & Edit */}
      <Modal
        title={editingCoffeeBean ? "Edit CoffeeBean" : "Add New CoffeeBean"}
        open={isModalOpen}
        onCancel={handleCancel}
        // onOk={handleSubmit}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="CoffeeBean Name"
            name="name"
            rules={[
              { required: true, message: "Please enter Coffee Bean name!" },
            ]}
          >
            <Input placeholder="Enter Coffee Bean name" />
          </Form.Item>
          <Form.Item
            label="CoffeeBean Description"
            name="description"
            rules={[
              {
                required: true,
                message: "Please enter Coffee Bean description!",
              },
            ]}
          >
            <Input placeholder="Enter Coffee Bean description" />
          </Form.Item>
          <Form.Item
            label="CoffeeBean Price"
            name="price"
            // style={{ backgroundColor: "lightblue" }}
            rules={[
              { required: true, message: "Please enter Coffee Bean price!" },
              // {
              //   type: "number",
              //   min: 0,
              //   message: "Price must be greater than 0!",
              // },
              {
                validator: (_, value) => {
                  if (value === undefined || value === null || value === "") {
                    return Promise.reject(new Error("Price must be a number!"));
                  }
                  if (isNaN(value)) {
                    return Promise.reject(
                      new Error("Only numbers are allowed!")
                    );
                  }
                  if (value <= 0) {
                    return Promise.reject(
                      new Error("Price must be greater than 0!")
                    );
                  }
                  return Promise.resolve();
                },
              },
            ]}
          >
            <InputNumber
              placeholder="Enter Coffee Bean price"
              min={0}
              style={{ width: "100%" }}
              onKeyDown={(e) => {
                if (
                  e.key === "e" ||
                  e.key === "E" ||
                  e.key === "-" ||
                  e.key === "+"
                ) {
                  e.preventDefault(); // Chặn nhập ký tự không mong muốn
                }
              }}
              onPaste={(e) => {
                const pasted = e.clipboardData.getData("text");
                if (isNaN(pasted)) {
                  e.preventDefault(); // Chặn dán nội dung không phải số
                }
              }}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="bg-[#A27B5A]"
              // onClick={handleSubmit}
            >
              {editingCoffeeBean ? "Update" : "Create"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Confirm Change"
        open={isConfirmModalOpen}
        onCancel={handleCancelConfirm}
        onOk={handleConfirmChange}
        okButtonProps={{
          style: { backgroundColor: "#A27B5A", borderColor: "#A27B5A" },
        }}
      >
        <p>Are you sure you want to change the status of this Coffee Bean?</p>
      </Modal>
    </div>
  );
}

export default CoffeeBeanManagement;

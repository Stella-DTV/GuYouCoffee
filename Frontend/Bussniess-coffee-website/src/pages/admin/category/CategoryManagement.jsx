import {
  ConfigProvider,
  Table,
  Switch,
  Form,
  Modal,
  Input,
  Button,
  Select,
} from "antd";
import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import "./CategoryManagement.scss";
import {
  createCategory,
  fetchAllCategory,
  updateCategory,
} from "@/services/CategoryService";

function CategoryManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [form] = Form.useForm();
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10 });
  // const [data, setData] = useState([
  //   { key: 1, no: 1, name: "TRUYỀN THỐNG", status: true, type: "CoffeeMix" },
  //   {
  //     key: 2,
  //     no: 2,
  //     name: "NHẸ NHÀNG & THANH LỊCH",
  //     status: false,
  //     type: "Sticker",
  //   },
  //   {
  //     key: 3,
  //     no: 3,
  //     name: "CÂN BẰNG & HÀI HÒA",
  //     status: true,
  //     type: "Sticker",
  //   },
  //   { key: 4, no: 4, name: "CÀ PHÊ ĐEN", status: false, type: "Sticker" },
  //   { key: 5, no: 5, name: "CÀ PHÊ SỮA", status: true, type: "CoffeeMix" },
  //   { key: 6, no: 6, name: "ESPRESSO", status: false, type: "Sticker" },
  //   { key: 7, no: 7, name: "CAPPUCCINO", status: true, type: "CoffeeMix" },
  //   { key: 8, no: 8, name: "LATTE", status: false, type: "Packaging" },
  //   { key: 9, no: 9, name: "MOCHA", status: true, type: "Packaging" },
  //   { key: 10, no: 10, name: "MACCHIATO", status: false, type: "Sticker" },
  //   { key: 11, no: 11, name: "COLD BREW", status: true, type: "CoffeeMix" },
  //   { key: 12, no: 12, name: "CÀ PHÊ TRỨNG", status: false, type: "CoffeeMix" },
  //   { key: 13, no: 13, name: "CÀ PHÊ PHIN", status: true, type: "Packaging" },
  // ]);

  // Lọc danh sách dựa trên từ khóa tìm kiếm

  const [data, setData] = useState([]);

  const filteredData = Array.isArray(data) 
  ? data.filter((item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase())
    )
  : [];

  // Xử lý sự kiện tìm kiếm
  const handleSearch = (e) => {
    setSearchText(e.target.value);
  };

  const handleStatusChange = (checked, key) => {
    const newData = data.map((item) =>
      item.key === key ? { ...item, status: checked } : item
    );
    setData(newData);
  };

  const confirmStatusChange = (record) => {
    setSelectedCategory(record);
    setIsConfirmModalOpen(true);
  };

  const handleConfirmChange = () => {
    if (selectedCategory) {
      const newData = data.map((item) =>
        item.key === selectedCategory.key
          ? { ...item, status: !item.status }
          : item
      );
      setData(newData);
    }
    setIsConfirmModalOpen(false);
    setSelectedCategory(null);
  };

  const handleCancelConfirm = () => {
    setIsConfirmModalOpen(false);
    setSelectedCategory(null);
  };

  // Mở Modal (Tạo hoặc Chỉnh sửa)
  const showModal = (category = null) => {
    setEditingCategory(category);
    setIsModalOpen(true);
    form.setFieldsValue(
      category || { name: "", type: "CoffeeMix", isActive: true }
    );
  };

  // Đóng Modal
  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
    form.resetFields();
  };

  // Submit Form
  const handleSubmit = (values) => {
    form.validateFields().then(async (values) => {
      try {
        if (editingCategory) {
          // Cập nhật category
          await updateCategory({ ...editingCategory, ...values });
          setData((prevData) =>
            prevData.map((category) =>
              category.categoryId === editingCategory.categoryId
                ? { ...editingCategory, ...values }
                : category
            )
          );
        } else {
          const typeMapping = {
            CoffeeMix: 0,
            Sticker: 1,
            Packaging: 2,
          };
          const formattedValues = {
            ...values,
            type: typeMapping[values.type], // Gán giá trị số thay vì chuỗi
          };
          // Thêm category mới
          const newCategory = await createCategory(formattedValues);
          console.log("Create response:", newCategory);
          setData((prevData) => [...prevData, newCategory]);
        }
      } catch (error) {
        console.error("Fail to save Category", error);
      }
      handleCancel();
    });
  };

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
      width: "40%",
      render: (text) => <p className="font-semibold">{text}</p>,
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
            checked={status}
            onChange={() => confirmStatusChange(record)}
          />
        </ConfigProvider>
      ),
    },
    {
      title: <p className=" text-base">Type</p>,
      key: "categoryTypeName",
      dataIndex: "categoryTypeName",
      filters: [
        { text: "CoffeeMix", value: "CoffeeMix" },
        { text: "Sticker", value: "Sticker" },
        { text: "Packaging", value: "Packaging" },
      ],
      onFilter: (value, record) => record.categoryTypeName.includes(value),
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
      const res = await fetchAllCategory();
      setData(res);
    } catch (error) {
      console.error("Error fetching category data", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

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
          Add New Category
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
            rowKey="categoryId"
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
        title={editingCategory ? "Edit Category" : "Add New Category"}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="Category Name"
            name="name"
            rules={[{ required: true, message: "Please enter category name!" }]}
          >
            <Input placeholder="Enter category name" />
          </Form.Item>
          {!editingCategory && (
            <Form.Item label="Type" name="type">
              <Select
                // defaultValue="CoffeeMix"
                style={{ width: "100%" }}
                // onChange={handleChange}
                options={[
                  { value: "CoffeeMix", label: "Coffee Mix" },
                  { value: "Sticker", label: "Sticker" },
                  { value: "Packaging", label: "Packaging" },
                ]}
              />
            </Form.Item>
          )}

          <Form.Item>
            <Button type="primary" htmlType="submit" className="bg-[#A27B5A]">
              {editingCategory ? "Update" : "Create"}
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
        <p>Are you sure you want to change the status of this category?</p>
      </Modal>
    </div>
  );
}

export default CategoryManagement;

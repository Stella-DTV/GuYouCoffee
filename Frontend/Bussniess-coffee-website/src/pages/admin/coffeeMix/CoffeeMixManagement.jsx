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
import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { LuDot } from "react-icons/lu";

function CoffeeMixManagement() {
  const [data, setData] = useState([
    {
      coffeeMixId: 1,
      name: "Espresso Blend",
      imagePath:
        "https://bizweb.dktcdn.net/100/270/753/files/su-khac-nhau-giua-cafe-espresso-va-capuchino-2.png?v=1728701941913",
      description:
        "Arabica (70%): Chiếm ưu thế với hương vị thanh mát, chua nhẹ và hương trái cây phong phú, tạo cảm giác nhẹ nhàng, mát lành cho tách cà phê. /nRobusta (30%): Thêm vào chỉ để tăng phần đậm đà và sự 'đầy đặn' nhưng không làm lấn át hương thanh của Arabica. /nKết quả: Blend này thích hợp với những người ưu tiên sự mềm mại, tinh tế của cà phê Arabica, mong muốn một tách cà phê dễ uống với độ chua nhẹ và không quá nặng nề. /nLưu ý: Do tỷ lệ Robusta thấp, blend này có thể không đủ 'nâng đỡ' cho những người thích vị cà phê đậm hơn.",
      price: 120000,
      weightInGrams: 500,
      origin: "Brazil, Colombia",
      roastType: "Dark Roast",
      recommendBrewingMethod: "Espresso",
      taste: "Đắng, ngọt nhẹ",
      caffeinePercent: 85,
      bitterness: 80,
      recommendFor: "Người thích cà phê mạnh",
      isRecommend: true,
      categoryId: 1,
      categoryName: "Blend",
      coffeeMixDetails: [
        {
          coffeeMixDetailId: 1,
          coffeeMixId: 1,
          coffeeBeanId: 101,
          coffeBeanName: "Arabica",
          percentage: 60,
        },
        {
          coffeeMixDetailId: 2,
          coffeeMixId: 1,
          coffeeBeanId: 102,
          coffeBeanName: "Robusta",
          percentage: 40,
        },
      ],
    },
    {
      coffeeMixId: 2,
      name: "Morning Delight",
      imagePath:
        "https://lh3.googleusercontent.com/YmPAs14EpcTyCqjysTWrfxKey2ddXODyLtcE4uoMr7xSoJcSWzZtDR0uGdzj6lLPqzE9BZjkwvj7O32j7EaLPXP7mmE=w300-rw",
      description: "Hương vị nhẹ nhàng, phù hợp buổi sáng.",
      price: 95000,
      weightInGrams: 500,
      origin: "Vietnam, Ethiopia",
      roastType: "Medium Roast",
      recommendBrewingMethod: "Drip, French Press",
      taste: "Hơi chua, thơm nhẹ",
      caffeinePercent: 70,
      bitterness: 50,
      recommendFor: "Người mới bắt đầu uống cà phê",
      isRecommend: true,
      categoryId: 1,
      categoryName: "Blend",
      coffeeMixDetails: [
        {
          coffeeMixDetailId: 3,
          coffeeMixId: 2,
          coffeeBeanId: 103,
          coffeBeanName: "Arabica",
          percentage: 50,
        },
        {
          coffeeMixDetailId: 4,
          coffeeMixId: 2,
          coffeeBeanId: 104,
          coffeBeanName: "Liberica",
          percentage: 30,
        },
        {
          coffeeMixDetailId: 5,
          coffeeMixId: 2,
          coffeeBeanId: 105,
          coffeBeanName: "Excelsa",
          percentage: 20,
        },
      ],
    },
    {
      coffeeMixId: 3,
      name: "Vietnamese Strong",
      imagePath:
        "https://www.pureairemonitoring.com/wp-content/uploads/2018/02/cofee-grounds_nitrogen.jpg",
      description: "Hương vị mạnh mẽ, đậm đà, hậu vị kéo dài.",
      price: 85000,
      weightInGrams: 500,
      origin: "Vietnam",
      roastType: "Dark Roast",
      recommendBrewingMethod: "Phin",
      taste: "Đắng, đậm vị socola",
      caffeinePercent: 90,
      bitterness: 85,
      recommendFor: "Người thích cà phê truyền thống",
      isRecommend: true,
      categoryId: 2,
      categoryName: "Vietnamese Blend",
      coffeeMixDetails: [
        {
          coffeeMixDetailId: 6,
          coffeeMixId: 3,
          coffeeBeanId: 106,
          coffeBeanName: "Robusta",
          percentage: 70,
        },
        {
          coffeeMixDetailId: 7,
          coffeeMixId: 3,
          coffeeBeanId: 107,
          coffeBeanName: "Arabica",
          percentage: 30,
        },
      ],
    },
    {
      coffeeMixId: 4,
      name: "Signature House Blend",
      imagePath:
        "https://media-cdn.tripadvisor.com/media/photo-s/17/dd/80/f3/capuccino.jpg",
      description: "Sự cân bằng hoàn hảo giữa vị ngọt và đắng.",
      price: 110000,
      weightInGrams: 500,
      origin: "Colombia, Ethiopia, Guatemala",
      roastType: "Medium-Dark Roast",
      recommendBrewingMethod: "Espresso, Drip",
      taste: "Ngọt nhẹ, hương trái cây",
      caffeinePercent: 75,
      bitterness: 60,
      recommendFor: "Dành cho mọi đối tượng",
      isRecommend: true,
      categoryId: 3,
      categoryName: "House Blend",
      coffeeMixDetails: [
        {
          coffeeMixDetailId: 8,
          coffeeMixId: 4,
          coffeeBeanId: 108,
          coffeBeanName: "Arabica",
          percentage: 50,
        },
        {
          coffeeMixDetailId: 9,
          coffeeMixId: 4,
          coffeeBeanId: 109,
          coffeBeanName: "Robusta",
          percentage: 25,
        },
        {
          coffeeMixDetailId: 10,
          coffeeMixId: 4,
          coffeeBeanId: 110,
          coffeBeanName: "Liberica",
          percentage: 25,
        },
      ],
    },
    {
      coffeeMixId: 5,
      name: "Decaf Harmony",
      imagePath:
        "https://w0.peakpx.com/wallpaper/66/997/HD-wallpaper-coffee-red-cup-of-coffee-beans-cup-coffee-beans.jpg",
      description: "Cà phê không caffeine nhưng vẫn giữ trọn hương vị.",
      price: 100000,
      weightInGrams: 500,
      origin: "Ethiopia, Brazil",
      roastType: "Medium Roast",
      recommendBrewingMethod: "Pour Over, Drip",
      taste: "Dịu nhẹ, không đắng nhiều",
      caffeinePercent: 5,
      bitterness: 20,
      recommendFor: "Người không thích caffeine",
      isRecommend: false,
      categoryId: 4,
      categoryName: "Decaf",
      coffeeMixDetails: [
        {
          coffeeMixDetailId: 11,
          coffeeMixId: 5,
          coffeeBeanId: 111,
          coffeBeanName: "Decaf Arabica",
          percentage: 60,
        },
        {
          coffeeMixDetailId: 12,
          coffeeMixId: 5,
          coffeeBeanId: 112,
          coffeBeanName: "Decaf Robusta",
          percentage: 40,
        },
      ],
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [selectedCoffeeMix, setSelectedCoffeeMix] = useState(null);
  const [editingCoffeeMix, setEditingCoffeeMix] = useState(null);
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

  //   const handleStatusChange = (checked, CoffeeMixId) => {
  //     const newData = data.map((item) =>
  //       item.CoffeeMixId === CoffeeMixId ? { ...item, isActive: checked } : item
  //     );
  //     setData(newData);
  //   };

  //   const confirmStatusChange = (record) => {
  //     setSelectedCoffeeMix(record);
  //     setIsConfirmModalOpen(true);
  //     // console.log(selectedCoffeeMix.isActive);
  //   };

  //   const handleConfirmChange = () => {
  //     if (selectedCoffeeMix) {
  //       const newData = data.map((item) =>
  //         item.CoffeeMixId === selectedCoffeeMix.CoffeeMixId
  //           ? { ...item, isActive: !item.isActive }
  //           : item
  //       );
  //       setData(newData);
  //     }
  //     setIsConfirmModalOpen(false);
  //     setSelectedCoffeeMix(null);
  //   };

  //   const handleCancelConfirm = () => {
  //     setIsConfirmModalOpen(false);
  //     setSelectedCoffeeMix(null);
  //   };

  // Mở Modal (Tạo hoặc Chỉnh sửa)
  const showModal = (CoffeeMix = null) => {
    setEditingCoffeeMix(CoffeeMix);
    setIsModalOpen(true);
    form.setFieldsValue(
      CoffeeMix || {
        name: "",
        imagePath: "",
        description: "",
        price: 0,
        weightInGrams: 0,
        origin: "",
        roastType: "",
        recommendBrewingMethod: "",
        taste: "",
        caffeinePercent: 0,
        bitterness: 0,
        recommendFor: "",
        isRecommend: true,
        categoryId: null,
        categoryName: "",
        coffeeMixDetails: [],
      }
    );
  };

  // Đóng Modal
  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingCoffeeMix(null);
    form.resetFields();
  };

  // Submit Form
  const handleSubmit = (values) => {
    if (editingCoffeeMix) {
      // Cập nhật CoffeeMix
      const newData = data.map((item) =>
        item.coffeeMixId === editingCoffeeMix.coffeeMixId
          ? { ...item, ...values }
          : item
      );
      setData(newData);
    } else {
      // Thêm CoffeeMix mới

      const newCoffeeMix = {
        coffeeMixId: data.length + 1,
        // no: data.length + 1,
        isRecommend: true,
        ...values,
      };
      setData([...data, newCoffeeMix]);
    }
    handleCancel();
  };

  const columns = [
    {
      title: <p className="text-center text-base">No</p>,
      dataIndex: "index",
      key: "index",
      align: "center",
      width: "5%",
      render: (_, __, index) =>
        (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    {
      title: <p className=" text-base">Coffee Mix</p>,
      dataIndex: "coffee",
      key: "coffee",
      width: "38%",
      render: (_, record) => (
        <div className="flex items-center space-x-3">
          {/* Hình ảnh */}
          <img
            src={record.imagePath}
            alt={record.name}
            className="w-12 h-12 rounded-md object-cover"
          />
          {/* Thông tin */}
          <div>
            <p className="font-semibold text-lg">{record.name}</p>
            <p>
              {record.coffeeMixDetails
                .map(
                  (coffee) => `${coffee.percentage}% ${coffee.coffeBeanName}`
                )
                .join(" - ")}
            </p>
            <p className="text-sm text-gray-500">{record.categoryName}</p>
          </div>
        </div>
      ),
    },
    {
      title: <p className="text-base">Description</p>,
      key: "description",
      dataIndex: "description",
      width: "30%",
      render: (text) => <DescriptionCell text={text} />,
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
    // {
    //   title: <p className="text-center text-base">Status</p>,
    //   dataIndex: "isActive",
    //   key: "isActive",
    //   align: "center",
    //   width: "15%",
    //   render: (status, record) => (
    //     <ConfigProvider
    //       theme={{
    //         token: {
    //           colorPrimary: "#A27B5A",
    //         },
    //       }}
    //     >
    //       <Switch
    //         checked={record.isActive}
    //         onChange={() => confirmStatusChange(record)}
    //       />
    //     </ConfigProvider>
    //   ),
    // },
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
          Add New Coffee Mix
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
        title={editingCoffeeMix ? "Edit CoffeeBean" : "Add New CoffeeBean"}
        open={isModalOpen}
        onCancel={handleCancel}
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
            <Button type="primary" htmlType="submit" className="bg-[#A27B5A]">
              {editingCoffeeMix ? "Update" : "Create"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

const DescriptionCell = ({ text }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  return (
    <div>
      {/* Mô tả ngắn */}
      <p className="line-clamp-2 overflow-hidden">
        {text.length > 100 ? text.substring(0, 100) + "..." : text}
      </p>

      {/* Nút "View More" */}
      {text.length > 100 && (
        <button
          className="text-blue-500 hover:underline mt-1"
          onClick={showModal}
        >
          View More
        </button>
      )}

      {/* Popup hiển thị mô tả đầy đủ */}
      <Modal
        title="Full Description"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <ul className="whitespace-pre-line list-none">
          {text.split("/n").map((line, index) => (
            <li key={index} className="mb-1">
              {line} {/* Thêm dấu "·" trước mỗi dòng */}
            </li>
          ))}
        </ul>
      </Modal>
    </div>
  );
};

export default CoffeeMixManagement;

import { getCategoryByType } from "@/services/CategoryService";
import { fetchAllCoffeeBean } from "@/services/coffeeBeanService";
import {
  createCoffeeMix,
  fetchCoffeeMix,
  toggleCoffeeMix,
  updateCoffeeMix,
} from "@/services/CoffeeMixService";
import { PlusOutlined } from "@ant-design/icons";
import {
  Button,
  ConfigProvider,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  Switch,
  Table,
  Upload,
} from "antd";
import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { TiMinus, TiPlus } from "react-icons/ti";

const { Option } = Select;

function CoffeeMixManagement() {
  const [data, setData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [editingCoffeeMix, setEditingCoffeeMix] = useState(null);
  const [selectedCoffeeMix, setSelectedCoffeeMix] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [form] = Form.useForm();
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10 });
  const [coffeePercents, setCoffeePercents] = useState([]);
  const [coffeeBeanLs, setCoffeeBeanLs] = useState([]);
  const [categoryCoffeeMix, setCategoryCoffeeMix] = useState([]);
  // const [previewImage, setPreviewImage] = useState("");

  useEffect(() => {
    if (Array.isArray(coffeeBeanLs) && coffeeBeanLs.length > 0) {
      setCoffeePercents(
        coffeeBeanLs.map((_, index) => (index === 0 ? 100 : 0))
      );
    }
  }, [coffeeBeanLs]);

  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleSearch = (e) => {
    setSearchText(e.target.value);
  };

  const showModal = (CoffeeMix = null) => {
    setEditingCoffeeMix(CoffeeMix);
    setIsModalOpen(true);
    // setPreviewImage(CoffeeMix.imagePath);
    form.setFieldsValue(
      CoffeeMix || {
        name: "",
        imagePath: "",
        description: "",
        price: 0,
        weightInGrams: 1000,
        origin: "",
        roastType: "",
        recommendBrewingMethod: "",
        taste: "",
        caffeinePercent: 0,
        bitterness: 0,
        recommendFor: "",
        isRecommend: true,
        categoryId: 1,
        coffeeMixDetails: [],
      }
    );
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingCoffeeMix(null);
    form.resetFields();
  };

  // const handleSubmit = async (values) => {
  //   try {
  //     await form.validateFields();

  //     const formData = new FormData();
  //     formData.append("Name", values.name);
  //     formData.append("Description", values.description);
  //     formData.append("Price", values.price.toString());
  //     formData.append("RecommendFor", values.recommendFor);
  //     formData.append("Bitterness", (values.bitterness || 0).toString());
  //     formData.append(
  //       "CaffeinePercent",
  //       (values.caffeinePercent || 0).toString()
  //     );
  //     formData.append("Origin", values.origin || "");
  //     formData.append(
  //       "RecommendBrewingMethod",
  //       values.recommendBrewingMethod || ""
  //     );
  //     formData.append("CategoryId", (values.categoryId || 1).toString());
  //     formData.append("Taste", values.taste || "");
  //     formData.append(
  //       "IsRecommend",
  //       values.isRecommend === true ? "true" : "false"
  //     );
  //     formData.append("WeightInGrams", (values.weightInGrams || 0).toString());
  //     formData.append("RoastType", values.roastType || "");

  //     // Add CoffeeMixId if updating
  //     if (editingCoffeeMix) {
  //       formData.append("CoffeeMixId", editingCoffeeMix.coffeeMixId.toString());
  //     }

  //     // Add image if available
  //     const imageFile = values.image?.[0]?.originFileObj;
  //     if (imageFile) {
  //       formData.append("image", imageFile);
  //     }

  //     // Prepare CoffeeMixDetails
  //     const coffeeMixDetails = [];
  //     coffeeBeanLs.forEach((coffeeBean, index) => {
  //       if (coffeePercents[index] > 0) {
  //         coffeeMixDetails.push({
  //           coffeeBeanId: coffeeBean.coffeeBeanId,
  //           percentage: coffeePercents[index],
  //         });
  //       }
  //     });

  //     // Add CoffeeMixDetails to formData as a string
  //     if (coffeeMixDetails.length > 0) {
  //       formData.append("CoffeeMixDetails", JSON.stringify(coffeeMixDetails));
  //     }

  //     // Log the formData content for debugging
  //     // for (let pair of formData.entries()) {
  //     //   console.log(pair[0]+ ', ' + pair[1]);
  //     // }

  //     let response;
  //     if (editingCoffeeMix) {
  //       response = await updateCoffeeMix(formData);
  //       setData((prevData) =>
  //         prevData.map((coffee) =>
  //           coffee.coffeeMixId === editingCoffeeMix.coffeeMixId
  //             ? { ...coffee, ...response }
  //             : coffee
  //         )
  //       );
  //     } else {
  //       response = await createCoffeeMix(formData);
  //       setData((prevData) => [...prevData, response]);
  //     }

  //     handleCancel();
  //     getCoffeeMix(); // Refresh data after changes
  //   } catch (error) {
  //     console.error("Fail to save Coffee Mix", error);
  //   }
  // };

  // const handleSubmit = async (values) => {
  //   try {
  //     await form.validateFields();

  //     const formData = new FormData();

  //     // Add basic fields
  //     formData.append("Name", values.name);
  //     formData.append("Description", values.description);
  //     formData.append("Price", values.price.toString());
  //     formData.append("RecommendFor", values.recommendFor);

  //     // Add optional fields with proper conversion to string
  //     if (values.bitterness !== undefined && values.bitterness !== null)
  //       formData.append("Bitterness", values.bitterness.toString());

  //     if (
  //       values.caffeinePercent !== undefined &&
  //       values.caffeinePercent !== null
  //     )
  //       formData.append("CaffeinePercent", values.caffeinePercent.toString());

  //     if (values.origin) formData.append("Origin", values.origin);

  //     if (values.recommendBrewingMethod)
  //       formData.append(
  //         "RecommendBrewingMethod",
  //         values.recommendBrewingMethod
  //       );

  //     if (values.categoryId)
  //       formData.append("CategoryId", values.categoryId.toString());

  //     if (values.taste) formData.append("Taste", values.taste);

  //     formData.append(
  //       "IsRecommend",
  //       values.isRecommend === true ? "true" : "false"
  //     );

  //     if (values.weightInGrams !== undefined && values.weightInGrams !== null)
  //       formData.append("WeightInGrams", values.weightInGrams.toString());

  //     if (values.roastType) formData.append("RoastType", values.roastType);

  //     // Add CoffeeMixId if updating
  //     if (editingCoffeeMix) {
  //       formData.append("CoffeeMixId", editingCoffeeMix.coffeeMixId.toString());
  //     }

  //     // Add image if available
  //     const imageFile = values.image?.[0]?.originFileObj;
  //     if (imageFile) {
  //       formData.append("image", imageFile);
  //     } else if (editingCoffeeMix && editingCoffeeMix.imagePath) {
  //       // If editing and no new image selected, keep existing image path
  //       formData.append("ImagePath", editingCoffeeMix.imagePath);
  //     }

  //     // Prepare CoffeeMixDetails
  //     const coffeeMixDetails = [];
  //     coffeeBeanLs.forEach((coffeeBean, index) => {
  //       if (coffeePercents[index] > 0) {
  //         coffeeMixDetails.push({
  //           coffeeBeanId: coffeeBean.coffeeBeanId,
  //           percentage: coffeePercents[index],
  //         });
  //       }
  //     });

  //     // Add CoffeeMixDetails to formData
  //     if (coffeeMixDetails.length > 0) {
  //       formData.append("CoffeeMixDetails", JSON.stringify(coffeeMixDetails));
  //     }

  //     // Debug formData
  //     console.log("FormData contents:");
  //     for (let pair of formData.entries()) {
  //       console.log(pair[0] + ": " + pair[1]);
  //     }

  //     let response;
  //     if (editingCoffeeMix) {
  //       response = await updateCoffeeMix(formData);
  //       setData((prevData) =>
  //         prevData.map((coffee) =>
  //           coffee.coffeeMixId === editingCoffeeMix.coffeeMixId
  //             ? { ...coffee, ...response }
  //             : coffee
  //         )
  //       );
  //     } else {
  //       response = await createCoffeeMix(formData);
  //       setData((prevData) => [...prevData, response]);
  //     }

  //     handleCancel();
  //     getCoffeeMix(); // Refresh data after changes
  //   } catch (error) {
  //     console.error("Fail to save Coffee Mix", error);
  //   }
  // };

  // const handleSubmit = async (values) => {
  //   try {
  //     await form.validateFields();

  //     const formData = new FormData();

  //     // Add basic fields
  //     formData.append("Name", values.name);
  //     formData.append("Description", values.description);
  //     formData.append("Price", values.price.toString());
  //     formData.append("RecommendFor", values.recommendFor);

  //     // Add optional fields with proper conversion to string
  //     if (values.bitterness !== undefined && values.bitterness !== null)
  //       formData.append("Bitterness", values.bitterness.toString());

  //     if (
  //       values.caffeinePercent !== undefined &&
  //       values.caffeinePercent !== null
  //     )
  //       formData.append("CaffeinePercent", values.caffeinePercent.toString());

  //     if (values.origin) formData.append("Origin", values.origin);

  //     if (values.recommendBrewingMethod)
  //       formData.append(
  //         "RecommendBrewingMethod",
  //         values.recommendBrewingMethod
  //       );

  //     if (values.categoryId)
  //       formData.append("CategoryId", values.categoryId.toString());

  //     if (values.taste) formData.append("Taste", values.taste);

  //     formData.append(
  //       "IsRecommend",
  //       values.isRecommend === true ? "true" : "false"
  //     );

  //     if (values.weightInGrams !== undefined && values.weightInGrams !== null)
  //       formData.append("WeightInGrams", values.weightInGrams.toString());

  //     if (values.roastType) formData.append("RoastType", values.roastType);

  //     // Add CoffeeMixId if updating
  //     if (editingCoffeeMix) {
  //       formData.append("CoffeeMixId", editingCoffeeMix.coffeeMixId.toString());
  //     }

  //     // Add image if available
  //     const imageFile = values.image?.[0]?.originFileObj;
  //     if (imageFile) {
  //       formData.append("image", imageFile);
  //     } else if (editingCoffeeMix && editingCoffeeMix.imagePath) {
  //       // If editing and no new image selected, keep existing image path
  //       formData.append("ImagePath", editingCoffeeMix.imagePath);
  //     }

  //     // Prepare CoffeeMixDetails as individual form entries (not as JSON)
  //     let detailIndex = 0;
  //     coffeeBeanLs.forEach((coffeeBean, index) => {
  //       if (coffeePercents[index] > 0) {
  //         // Add each detail as separate form fields using array index notation
  //         formData.append(
  //           `CoffeeMixDetails[${detailIndex}].coffeeMixId`,
  //           editingCoffeeMix ? editingCoffeeMix.coffeeMixId.toString() : "0"
  //         );
  //         formData.append(
  //           `CoffeeMixDetails[${detailIndex}].coffeeBeanId`,
  //           coffeeBean.coffeeBeanId.toString()
  //         );
  //         formData.append(
  //           `CoffeeMixDetails[${detailIndex}].percentage`,
  //           coffeePercents[index].toString()
  //         );

  //         detailIndex++;
  //       }
  //     });

  //     // Debug formData
  //     console.log("FormData contents:");
  //     for (let pair of formData.entries()) {
  //       console.log(pair[0] + ": " + pair[1]);
  //     }

  //     let response;
  //     if (editingCoffeeMix) {
  //       response = await updateCoffeeMix(formData);
  //       setData((prevData) =>
  //         prevData.map((coffee) =>
  //           coffee.coffeeMixId === editingCoffeeMix.coffeeMixId
  //             ? { ...coffee, ...response }
  //             : coffee
  //         )
  //       );
  //     } else {
  //       response = await createCoffeeMix(formData);
  //       setData((prevData) => [...prevData, response]);
  //     }

  //     handleCancel();
  //     getCoffeeMix(); // Refresh data after changes
  //   } catch (error) {
  //     console.error("Fail to save Coffee Mix", error);
  //   }
  // };

  const handleSubmit = async (values) => {
    try {
      await form.validateFields();

      const formData = new FormData();

      // Add basic fields
      formData.append("Name", values.name);
      formData.append("Description", values.description);
      formData.append("Price", values.price.toString());
      formData.append("RecommendFor", values.recommendFor);

      // Add optional fields with proper conversion to string
      if (values.bitterness !== undefined && values.bitterness !== null)
        formData.append("Bitterness", values.bitterness.toString());

      if (
        values.caffeinePercent !== undefined &&
        values.caffeinePercent !== null
      )
        formData.append("CaffeinePercent", values.caffeinePercent.toString());

      if (values.origin) formData.append("Origin", values.origin);

      if (values.recommendBrewingMethod)
        formData.append(
          "RecommendBrewingMethod",
          values.recommendBrewingMethod
        );

      if (values.categoryId)
        formData.append("CategoryId", values.categoryId.toString());

      if (values.taste) formData.append("Taste", values.taste);

      formData.append("IsRecommend", "true");

      if (values.weightInGrams !== undefined && values.weightInGrams !== null)
        formData.append("WeightInGrams", values.weightInGrams.toString());

      if (values.roastType) formData.append("RoastType", values.roastType);

      // Add CoffeeMixId if updating
      if (editingCoffeeMix) {
        formData.append("CoffeeMixId", editingCoffeeMix.coffeeMixId.toString());
      }

      // Add image if available - use "imageFile" as the parameter name instead of "image"
      const imageFile = values.image?.[0]?.originFileObj;
      if (imageFile) {
        formData.append("image", imageFile);
      } else if (editingCoffeeMix && editingCoffeeMix.imagePath) {
        // If editing and no new image selected, keep existing image path
        formData.append("ImagePath", editingCoffeeMix.imagePath);
      }

      // Prepare CoffeeMixDetails as individual form entries
      let detailIndex = 0;
      coffeeBeanLs.forEach((coffeeBean, index) => {
        if (coffeePercents[index] > 0) {
          // Add each detail as separate form fields using array index notation
          formData.append(
            `CoffeeMixDetails[${detailIndex}].coffeeMixId`,
            editingCoffeeMix ? editingCoffeeMix.coffeeMixId.toString() : "0"
          );
          formData.append(
            `CoffeeMixDetails[${detailIndex}].coffeeBeanId`,
            coffeeBean.coffeeBeanId.toString()
          );
          formData.append(
            `CoffeeMixDetails[${detailIndex}].percentage`,
            coffeePercents[index].toString()
          );

          detailIndex++;
        }
      });

      // Debug formData
      console.log("FormData contents:");
      for (let pair of formData.entries()) {
        console.log(`${pair[0]}: ${pair[1] || "N/A"}`); // Log missing fields as N/A
      }
      let response;
      if (editingCoffeeMix) {
        response = await updateCoffeeMix(formData);
        setData((prevData) =>
          prevData.map((coffee) =>
            coffee.coffeeMixId === editingCoffeeMix.coffeeMixId
              ? { ...coffee, ...response }
              : coffee
          )
        );
      } else {
        response = await createCoffeeMix(formData);
        setData((prevData) => [...prevData, response]);
      }

      handleCancel();
      getCoffeeMix(); // Refresh data after changes
    } catch (error) {
      console.error("Fail to save Coffee Mix", error);
    }
  };

  const confirmStatusChange = (record) => {
    setSelectedCoffeeMix(record);
    setIsConfirmModalOpen(true);
  };

  const handleConfirmChange = async () => {
    if (selectedCoffeeMix) {
      try {
        await toggleCoffeeMix(selectedCoffeeMix.coffeeMixId); // Gọi API toggle
        const newData = data.map((item) =>
          item.coffeeMixId === selectedCoffeeMix.coffeeMixId
            ? { ...item, isActive: !item.isActive } // Cập nhật trạng thái
            : item
        );
        setData(newData);
      } catch (error) {
        console.error("Lỗi khi cập nhật trạng thái Coffee Mix:", error);
      }
    }
    setIsConfirmModalOpen(false);
    setSelectedCategory(null);
  };

  const handleCancelConfirm = () => {
    setIsConfirmModalOpen(false);
    setSelectedCoffeeMix(null);
  };

  const updatePercent = (index, change) => {
    let newPercents = [...coffeePercents];
    let newValue = newPercents[index] + change;
    let total = coffeePercents.reduce((sum, p) => sum + p, 0);

    if (newValue < 0 || newValue > 100 || total + change > 100) return;

    newPercents[index] = newValue;
    setCoffeePercents(newPercents);
  };

  const totalPercent = coffeePercents.reduce((sum, p) => sum + p, 0);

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
      width: "35%",
      render: (_, record) => (
        <div className="flex items-center space-x-3">
          <img
            src={record.imagePath}
            alt={record.name}
            className="w-12 h-12 rounded-md object-cover"
          />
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
      width: "25%",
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

  const getAllCoffeeBean = async () => {
    try {
      const res = await fetchAllCoffeeBean();
      setCoffeeBeanLs(res.items);
    } catch (error) {
      console.error("Error fetching coffee bean", error);
    }
  };

  const getCoffeeMix = async () => {
    try {
      const res = await fetchCoffeeMix();
      setData(res);
    } catch (error) {
      console.error("Error fetching coffee Mix", error);
    }
  };
  const getCategoryCoffeeMix = async () => {
    try {
      const res = await getCategoryByType("coffeeMix");
      setCategoryCoffeeMix(res);
    } catch (error) {
      console.error("Error fetching Category Coffee Mix", error);
    }
  };

  const normFile = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  useEffect(() => {
    getAllCoffeeBean();
    getCoffeeMix();
    getCategoryCoffeeMix();
  }, []);

  // console.log("coffee Mix", data);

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
                colorPrimary: "#A27B5A",
              },
              Button: {
                colorPrimary: "#A27B5A",
                colorPrimaryHover: "#c0916a",
                defaultActiveBg: "#A27B5A",
              },
              Checkbox: {
                colorPrimary: "#A27B5A",
                colorPrimaryHover: "#8F6A4E",
              },
              Link: {
                colorLink: "#A27B5A",
                colorLinkHover: "#8F6A4E",
              },
              Pagination: {
                colorPrimary: "#A27B5A",
                colorPrimaryHover: "#8F6A4E",
                itemActiveBg: "white",
                itemActiveColor: "white",
                itemBg: "white",
                itemBorderColor: "#A27B5A",
                itemHoverBg: "#E5D5C5",
              },
            },
          }}
        >
          <Table
            columns={columns}
            dataSource={filteredData}
            showSorterTooltip
            rowKey="coffeeMixId"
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
      <Modal
        title={editingCoffeeMix ? "Edit CoffeeMix" : "Add New CoffeeMix"}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="CoffeeMix Name"
            name="name"
            rules={[
              { required: true, message: "Please enter Coffee Mix name!" },
            ]}
          >
            <Input placeholder="Enter Coffee Mix name" />
          </Form.Item>

          <Form.Item
            label="CoffeeMix Description"
            name="description"
            rules={[
              {
                required: true,
                message: "Please enter Coffee Mix description!",
              },
            ]}
          >
            <Input.TextArea
              placeholder="Enter Coffee Mix description"
              rows={3}
              style={{
                resize: "none",
                overflow: "auto",
              }}
            />
          </Form.Item>

          <Form.Item
            label="Recommend For"
            name="recommendFor"
            rules={[
              {
                required: true,
                message: "Please enter Coffee Mix Recommend For!",
              },
            ]}
          >
            <Input placeholder="Enter Coffee Mix Recommend For" />
          </Form.Item>

          <Form.Item
            label="Category"
            name="categoryId"
            rules={[{ required: true, message: "Please select category" }]}
          >
            <Select placeholder="Select a category">
              {categoryCoffeeMix?.map((category) => (
                <Option key={category.categoryId} value={category.categoryId}>
                  {category.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="CoffeeMix Price"
            name="price"
            rules={[
              { required: true, message: "Please enter Coffee Mix price!" },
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
              placeholder="Enter Coffee Mix price"
              min={0}
              style={{ width: "100%" }}
              onKeyDown={(e) => {
                if (
                  e.key === "e" ||
                  e.key === "E" ||
                  e.key === "-" ||
                  e.key === "+"
                ) {
                  e.preventDefault();
                }
              }}
              onPaste={(e) => {
                const pasted = e.clipboardData.getData("text");
                if (isNaN(pasted)) {
                  e.preventDefault();
                }
              }}
            />
          </Form.Item>

          <Form.Item label="Origin" name="origin">
            <Input placeholder="Enter coffee origin" />
          </Form.Item>

          <Form.Item label="Roast Type" name="roastType">
            <Input placeholder="Enter roast type" />
          </Form.Item>

          <Form.Item
            label="Recommend Brewing Method"
            name="recommendBrewingMethod"
          >
            <Input placeholder="Enter recommended brewing methods" />
          </Form.Item>

          <Form.Item label="Taste" name="taste">
            <Input placeholder="Enter taste profile" />
          </Form.Item>

          <Form.Item label="Weight (grams)" name="weightInGrams">
            <InputNumber
              placeholder="Enter weight in grams"
              min={0}
              style={{ width: "100%" }}
            />
          </Form.Item>

          <Form.Item label="Caffeine Percentage" name="caffeinePercent">
            <InputNumber
              placeholder="Enter caffeine percentage"
              min={0}
              max={100}
              style={{ width: "100%" }}
            />
          </Form.Item>

          <Form.Item label="Bitterness" name="bitterness">
            <InputNumber
              placeholder="Enter bitterness level"
              min={0}
              max={10}
              style={{ width: "100%" }}
            />
          </Form.Item>

          <Form.Item
            name="image"
            label="Upload"
            valuePropName="fileList"
            getValueFromEvent={normFile}
            rules={[
              {
                required: !editingCoffeeMix,
                message: "Please upload an image!",
              },
            ]}
          >
            <Upload
              listType="picture-card"
              maxCount={1}
              showPreviewIcon={false}
              beforeUpload={() => false}
              customRequest={({ file, onSuccess }) => {
                setTimeout(() => {
                  onSuccess("ok");
                }, 0);
              }}
            >
              {form.getFieldValue("image")?.length > 0 ? null : (
                <button
                  style={{
                    color: "inherit",
                    cursor: "inherit",
                    border: 0,
                    background: "none",
                  }}
                  type="button"
                >
                  <PlusOutlined />
                  <div style={{ marginTop: 8 }}>Upload</div>
                </button>
              )}
            </Upload>
            {/* <div>
              {previewImage && (
                <div className="mb-3">
                  <p className="mb-1">Current Image:</p>
                  <img
                    src={previewImage}
                    alt="Current coffee mix"
                    style={{ width: 100, height: 100, objectFit: "cover" }}
                    className="rounded-md border"
                  />
                </div>
              )}
              <Upload
                listType="picture-card"
                maxCount={1}
                showPreviewIcon={false}
                beforeUpload={() => false}
                customRequest={({ file, onSuccess }) => {
                  setTimeout(() => {
                    onSuccess("ok");
                  }, 0);
                }}
              >
                {form.getFieldValue("image")?.length > 0 ? null : (
                  <button
                    style={{
                      color: "inherit",
                      cursor: "inherit",
                      border: 0,
                      background: "none",
                    }}
                    type="button"
                  >
                    <PlusOutlined />
                    <div style={{ marginTop: 8 }}>Upload</div>
                  </button>
                )}
              </Upload>
            </div> */}
          </Form.Item>

          <div className="mb-4">
            <h3 className="font-semibold mb-2">Coffee Bean Percentages</h3>
            {coffeeBeanLs.length > 0 &&
              coffeeBeanLs.map((coffee, index) => (
                <div key={coffee.coffeeBeanId} className="mb-3 border-b pb-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{coffee.name}</p>
                      <p className="text-sm text-gray-500">
                        {coffee.description}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        className="border rounded-md px-2 py-1 hover:bg-gray-100"
                        onClick={() => updatePercent(index, -5)}
                      >
                        <TiMinus />
                      </button>
                      <span className="text-lg font-bold w-12 text-center">
                        {coffeePercents[index]}%
                      </span>
                      <button
                        type="button"
                        className="border rounded-md px-2 py-1 hover:bg-gray-100"
                        onClick={() => updatePercent(index, 5)}
                      >
                        <TiPlus />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            <div className="mt-2 p-2 bg-gray-100 rounded-md">
              <h3 className="text-right font-bold">Total: {totalPercent}%</h3>
              {totalPercent !== 100 && (
                <p className="text-right text-red-500 text-sm">
                  Total percentage must be 100%
                </p>
              )}
            </div>
          </div>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="bg-[#A27B5A]"
              disabled={totalPercent !== 100}
            >
              {editingCoffeeMix ? "Update" : "Create"}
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
        <p>Are you sure you want to change the status of this Coffe Mix?</p>
      </Modal>
    </div>
  );
}

const DescriptionCell = ({ text }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <p className="line-clamp-2 overflow-hidden">
        {text.length > 100 ? text.substring(0, 100) + "..." : text}
      </p>

      {text.length > 100 && (
        <button
          className="text-blue-500 hover:underline mt-1"
          onClick={() => setIsModalOpen(true)}
        >
          View More
        </button>
      )}

      <Modal
        title="Full Description"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <ul className="whitespace-pre-line list-none">{text}</ul>
      </Modal>
    </div>
  );
};

export default CoffeeMixManagement;

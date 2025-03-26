import { useRef, useState, useEffect } from "react";
import "./CustomPage.scss";
import { fetchAllCoffeeBean } from "@/services/coffeeBeanService";
import { TiMinus, TiPlus } from "react-icons/ti";
import { CgCloseO } from "react-icons/cg";
import { LuLayoutDashboard, LuSticker } from "react-icons/lu";
import { ConfigProvider, Modal, Select } from "antd";
import { layout1, layout2, layout3, layout4 } from "./CustomLayout";
import { FaRegCheckCircle } from "react-icons/fa";
import piedmontFontUrl from "../../assets/font/DFVN ED Piedmont.otf";
import lavoniaFontUrl from "../../assets/font/DFVN ED Lavonia.otf";
import { api } from "@/untils/config";
import { createCustomCoffeeMix } from "@/services/CoffeeMixService";
import { createOrder, createOrderDetail } from "@/services/OrderService";

const CustomPage = () => {
  const order = { paymentMethod: "Online Banking" };
  // Canvas and UI state
  const canvasRef = useRef(null);
  const [openDropdown, setOpenDropdown] = useState(1);
  const [quantity, setQuantity] = useState(1);

  // Coffee data state
  const [coffeeBeanLs, setCoffeeBeanLs] = useState([]);
  const [coffeePercents, setCoffeePercents] = useState([]);
  const [totalPercent, setTotalPercent] = useState(0);

  // Package selection state
  const [selectedPackage, setSelectedPackage] = useState("default");
  const [showColors, setShowColors] = useState(false);

  // Pattern state
  const [selectedPattern, setSelectedPattern] = useState("none");
  const [selectedPatternStyle, setSelectedPatternStyle] = useState("pattern1");
  const [selectedPatternColor, setSelectedPatternColor] = useState(null);

  // Sticker state
  const [selectedSticker, setSelectedSticker] = useState("none");
  const [selectedStickerCategory, setSelectedStickerCategory] =
    useState("valentine");

  // Text customization state
  const [text, setText] = useState("");
  const [textColor, setTextColor] = useState("#FFFFFF");
  const [textSize, setTextSize] = useState(30);
  const [textFont, setTextFont] = useState("Arial, sans-serif");

  const [coffeeCustomData, setCoffeeCustomData] = useState({});
  const [packagingData, setPackagingData] = useState({});

  // Image selection state
  const [selectedImages, setSelectedImages] = useState({
    layout1: [layout1[0].imgPath],
    layout2: [],
    layout3: [],
    layout4: [],
  });

  const [isCompleted, setIsCompleted] = useState(false);
  const [stepsCompleted, setStepsCompleted] = useState({
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
  });

  const [isLoading, setIsLoading] = useState(true);

  // Initialize coffee percentages
  useEffect(() => {
    if (Array.isArray(coffeeBeanLs) && coffeeBeanLs.length > 0) {
      setCoffeePercents(
        coffeeBeanLs.map((_, index) => (index === 0 ? 100 : 0))
      );
    }
  }, [coffeeBeanLs]);

  // Calculate total percent whenever coffee percents change
  useEffect(() => {
    setTotalPercent(coffeePercents.reduce((sum, p) => sum + p, 0));
  }, [coffeePercents]);

  // Fetch coffee beans on component mount
  useEffect(() => {
    const getAllCoffeeBean = async () => {
      try {
        setIsLoading(true);
        const res = await fetchAllCoffeeBean();
        setCoffeeBeanLs(res.items);

        const initialPercents = res.items.map((_, index) =>
          index === 0 ? 100 : 0
        );
        setCoffeePercents(initialPercents);

        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching coffee bean", error);
        setIsLoading(false);
      }
    };

    getAllCoffeeBean();
  }, []);

  // Set default pattern when pattern selection changes
  useEffect(() => {
    if (selectedPattern === "pattern") {
      const defaultPatternImg = layout3[selectedPatternStyle][0].imgPath;
      setSelectedPatternColor(layout3[selectedPatternStyle][0].color);
      handleSelectImage("layout3", defaultPatternImg);
    } else {
      setSelectedImages((prev) => ({ ...prev, layout3: [] }));
      setSelectedPatternColor(null);
    }
  }, [selectedPattern, selectedPatternStyle]);

  // Set default sticker when sticker category changes
  useEffect(() => {
    if (selectedSticker === "sticker") {
      const defaultStickerImg = layout4[selectedStickerCategory][0].imgPath;
      handleSelectImage("layout4", defaultStickerImg);
    } else {
      setSelectedImages((prev) => ({ ...prev, layout4: [] }));
    }
  }, [selectedSticker, selectedStickerCategory]);

  // Reset customization options when default package is selected
  useEffect(() => {
    if (selectedPackage === "default") {
      resetCustomizations();
    }
  }, [selectedPackage]);

  // Draw images on canvas when selections change
  useEffect(() => {
    drawImages();
  }, [selectedImages, text, textColor, textSize, textFont]);

  const resetCustomizations = () => {
    setSelectedPattern("none");
    setSelectedSticker("none");
    setText("");
    setTextColor("#FFFFFF");
    setTextSize(30);
    setTextFont("Arial, sans-serif");
    setSelectedImages({
      layout1: [layout1[0].imgPath],
      layout2: [],
      layout3: [],
      layout4: [],
    });
  };

  // const handleComplete = () => {
  //   // Make sure step 1 is marked as completed if totalPercent is 100%
  //   if (totalPercent === 100) {
  //     setStepsCompleted((prev) => ({ ...prev, 1: true }));
  //   }
  //   setIsCompleted(true);
  //   toggleDropdown(6);
  // };

  const handleAddToCart = async () => {
    try {
      let currentOrderId = localStorage.getItem("orderId");

      if (!currentOrderId) {
        const res = await createOrder(order);
        currentOrderId = res.orderId;
        localStorage.setItem("orderId", currentOrderId);
        console.log("Order created:", res);
      }

      let orderDetail = {
        orderId: currentOrderId,
        coffeeMixId: coffeeCustomData.coffeeMixId,
        quantity: quantity,
        packagingId:
          selectedPackage === "default" ? 1 : packagingData.packagingId,
      };

      const createOrderItem = await createOrderDetail(orderDetail);
      console.log("Order Item created:", createOrderItem);

      Modal.success({
        title: "Thêm vào giỏ hàng thành công",
        content: "Sản phẩm đã được thêm vào đơn hàng của bạn.",
      });
    } catch (e) {
      console.error("Error adding to cart", e);
      Modal.error({
        title: "Lỗi thêm vào giỏ hàng",
        content: e.message || "Không thể thêm sản phẩm vào đơn hàng.",
      });
    }
  };

  const handleComplete = async () => {
    // Make sure step 1 is marked as completed if totalPercent is 100%
    if (totalPercent === 100) {
      setStepsCompleted((prev) => ({ ...prev, 1: true }));
    }
    setIsCompleted(true);
    toggleDropdown(6);

    try {
      // First API call - Create CoffeeMix
      const coffeeMixFormData = new FormData();
      coffeeMixFormData.append("WeightInGrams", "500");

      // Add coffee bean selections
      coffeeBeanLs.forEach((coffeeBean, index) => {
        if (coffeePercents[index] > 0) {
          coffeeMixFormData.append(
            `CoffeeMixDetails[${index}].coffeeBeanId`,
            coffeeBean.coffeeBeanId
          );
          coffeeMixFormData.append(
            `CoffeeMixDetails[${index}].percentage`,
            coffeePercents[index]
          );
        }
      });

      const res = await createCustomCoffeeMix(coffeeMixFormData);

      console.log("CoffeeMix created successfully:", res);
      setCoffeeCustomData(res);

      // If custom packaging is selected (not default), make the second API call
      if (selectedPackage !== "default") {
        // Create image from canvas
        const canvas = canvasRef.current;
        const blob = await new Promise((resolve) =>
          canvas.toBlob(resolve, "image/png")
        );
        const imageFile = new File([blob], "custom-coffee-package.png", {
          type: "image/png",
        });

        const packagingFormData = new FormData();

        // Add form data based on selections
        packagingFormData.append(
          "Shape",
          selectedPackage === "box" ? "Box" : "Zip"
        );

        // Add color if selected
        if (selectedImages.layout2.length > 0) {
          // Find the color name from layout2 data
          const colorPath = selectedImages.layout2[0];
          const colorObj =
            selectedPackage === "box"
              ? layout2.box.find((item) => item.imgPath === colorPath)
              : layout2.zip.find((item) => item.imgPath === colorPath);

          if (colorObj) {
            packagingFormData.append("Color", colorObj.name);
          }
        }

        // Add pattern if selected
        if (selectedImages.layout3.length > 0) {
          const patternPath = selectedImages.layout3[0];
          // Find the pattern name by searching through layout3
          let patternName = "";
          Object.keys(layout3).forEach((patternStyle) => {
            const pattern = layout3[patternStyle].find(
              (item) => item.imgPath === patternPath
            );
            if (pattern) {
              patternName = pattern.name;
            }
          });

          if (patternName) {
            packagingFormData.append("Pattern", patternName);
          }
        }

        // Add sticker if selected
        if (selectedImages.layout4.length > 0) {
          const stickerPath = selectedImages.layout4[0];
          // Find the sticker name
          let stickerName = "";
          Object.keys(layout4).forEach((category) => {
            const sticker = layout4[category].find(
              (item) => item.imgPath === stickerPath
            );
            if (sticker) {
              stickerName = sticker.name;
            }
          });

          if (stickerName) {
            packagingFormData.append("StickerName", stickerName);
          }
        }

        // Add price based on package type
        packagingFormData.append(
          "Price",
          selectedPackage === "box" ? "70000" : "50000"
        );

        // Add text message if any
        if (text) {
          packagingFormData.append("TextMessage", text);
        }

        // Add the image from canvas
        packagingFormData.append("image", imageFile);

        const packagingResponse = await api.post(
          "/api/packaging",
          packagingFormData
        );

        console.log("Packaging created successfully:", packagingResponse.data);
        setPackagingData(packagingResponse.data);
      }
    } catch (error) {
      console.error("Error creating custom coffee:", error);
      // Handle error - you could set an error state here to show to the user
    }
  };

  // Cập nhật function toggleDropdown để xử lý trạng thái hoàn thiện
  const toggleDropdown = (index) => {
    if (isCompleted && index < 6) {
      return; // Không cho thay đổi 5 step đầu sau khi hoàn thiện
    }

    // Add check for step 1 to step 2 transition
    if (index === 2 && totalPercent !== 100) {
      // Don't allow proceeding if totalPercent is not 100%
      return;
    }

    setOpenDropdown(openDropdown === index ? null : index);

    // Đánh dấu step này đã hoàn thành
    if (index <= 5) {
      setStepsCompleted((prev) => ({ ...prev, [index]: true }));

      // When completing step 1, ensure totalPercent is 100%
      if (index === 1 && totalPercent === 100) {
        setStepsCompleted((prev) => ({ ...prev, 1: true }));
      }
    }
  };

  const getPriceCustom = (selectedPackage) => {
    switch (selectedPackage) {
      case "default":
        return "0đ";
      case "box":
        return "70.000đ";
      case "zip":
        return "50.000đ";
      default:
        return "Không xác định";
    }
  };

  const getTotalPrice = () => {
    const coffeePrice = coffeeCustomData.price || 0;
    const extraPrice =
      selectedPackage === "default"
        ? 0
        : selectedPackage === "box"
        ? 70000
        : selectedPackage === "zip"
        ? 50000
        : 0;

    return (coffeePrice + extraPrice) * quantity;
  };

  const updatePercent = (index, change) => {
    const newPercents = [...coffeePercents];

    // Calculate the total current percentage
    const currentTotal = newPercents.reduce((sum, p) => sum + p, 0);

    // If changing the last item
    if (index === newPercents.length - 1) {
      // Adjust the first item in the opposite direction
      const firstItemChange = -change;
      const firstItemNewValue = newPercents[0] + firstItemChange;

      // Validate first item change
      if (firstItemNewValue >= 0 && firstItemNewValue <= 100) {
        newPercents[0] = firstItemNewValue;
        newPercents[index] += change;
      }
    }
    // If changing any other item
    else {
      // Find the next index to adjust (circular)
      const nextIndex = (index + 1) % newPercents.length;

      // Calculate new values
      const newValue = newPercents[index] + change;
      const nextNewValue = newPercents[nextIndex] - change;

      // Validate changes
      if (
        newValue >= 0 &&
        newValue <= 100 &&
        nextNewValue >= 0 &&
        nextNewValue <= 100
      ) {
        newPercents[index] = newValue;
        newPercents[nextIndex] = nextNewValue;
      }
    }

    setCoffeePercents(newPercents);
  };

  const handleSelectImage = (layout, image) => {
    setSelectedImages((prev) => ({
      ...prev,
      [layout]: [image],
    }));
  };

  const handlePackageSelection = (packageType, imgPath) => {
    setSelectedPackage(packageType);
    handleSelectImage("layout1", imgPath);

    if (packageType === "default") {
      resetCustomizations();

      // If totalPercent is 100%, prepare to complete
      if (totalPercent === 100) {
        setStepsCompleted((prev) => ({ ...prev, 1: true }));
      }
    } else {
      setSelectedImages((prev) => ({
        ...prev,
        layout2: [],
      }));
    }

    setShowColors(packageType === "box" || packageType === "zip");
  };

  const handleColorSelection = (imgPath) => {
    handleSelectImage("layout2", imgPath);
  };

  const handlePatternColorSelection = (imgPath, color) => {
    setSelectedPatternColor(color);
    handleSelectImage("layout3", imgPath);
  };

  const handleStickerSelection = (imgPath) => {
    handleSelectImage("layout4", imgPath);
  };

  const handleStickerCategoryChange = (category) => {
    setSelectedStickerCategory(category);
    const firstStickerImg = layout4[category][0].imgPath;
    handleSelectImage("layout4", firstStickerImg);
  };

  const drawImages = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const imagesToDraw = [
      ...selectedImages.layout1,
      ...selectedImages.layout2,
      ...selectedImages.layout3,
      ...selectedImages.layout4,
    ].filter((img) => img);

    if (imagesToDraw.length === 0) return;

    let loadedImages = 0;
    const imgObjects = imagesToDraw.map((src) => {
      const img = new Image();
      img.src = src;
      img.crossOrigin = "Anonymous";
      img.onload = () => {
        loadedImages++;
        if (loadedImages === imagesToDraw.length) {
          renderImages(imgObjects);
        }
      };
      img.onerror = () => {
        console.error("Failed to load image:", src);
        loadedImages++;
        if (loadedImages === imagesToDraw.length) {
          renderImages(imgObjects.filter((img) => img.complete));
        }
      };
      return img;
    });

    function renderImages(imgs) {
      if (imgs.length === 0) return;

      canvas.width = imgs[0].naturalWidth || 710;
      canvas.height = imgs[0].naturalHeight || 696;

      imgs.forEach((img) => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      });

      if (text) {
        addTextToImage(ctx, canvas, text);
      }
    }

    function addTextToImage(ctx, canvas, text) {
      ctx.font = `${textSize}px ${textFont}`;
      ctx.fillStyle = textColor;
      ctx.textAlign = "center";

      const maxWidth = canvas.width * 0.35;
      const lineHeight = textSize * 1.2;
      const lines = wrapText(ctx, text, maxWidth);

      const x = canvas.width / 2;
      const y =
        (canvas.height - lines.length * lineHeight) / 2 + lineHeight / 2;

      lines.forEach((line, index) => {
        ctx.fillText(line, x, y + index * lineHeight);
      });
    }

    function wrapText(ctx, text, maxWidth) {
      const words = text.split(" ");
      let lines = [];
      let currentLine = words[0];

      for (let i = 1; i < words.length; i++) {
        const word = words[i];
        const width = ctx.measureText(currentLine + " " + word).width;

        if (width < maxWidth) {
          currentLine += " " + word;
        } else {
          lines.push(currentLine);
          currentLine = word;
        }
      }
      lines.push(currentLine);

      // Handle case where a single word is wider than maxWidth
      const finalLines = [];
      for (const line of lines) {
        if (ctx.measureText(line).width > maxWidth) {
          // Split the line character by character
          let currentSubLine = "";
          for (let i = 0; i < line.length; i++) {
            const char = line[i];
            const subLineWidth = ctx.measureText(currentSubLine + char).width;

            if (subLineWidth < maxWidth) {
              currentSubLine += char;
            } else {
              finalLines.push(currentSubLine);
              currentSubLine = char;
            }
          }
          if (currentSubLine) {
            finalLines.push(currentSubLine);
          }
        } else {
          finalLines.push(line);
        }
      }

      return finalLines;
    }
  };

  const isCustomizationDisabled = selectedPackage === "default";

  // Component rendering helpers
  const renderCoffeeSelection = () => (
    <div>
      <p className="custom-p">
        Bạn có thể chọn tỉ lệ 1 loại hạt bất kì 100%, hoặc kết hợp tỉ lệ 2 loại
        hạt, hoặc tỉ lệ 3 loại hạt dựa vào nhu cầu của bạn miễn tổng là 100%
      </p>

      <div className="choose-coffee-ls">
        {coffeePercents.length > 0 &&
          coffeeBeanLs.map((coffee, index) => (
            <div className="coffee-bean-wrapper" key={coffee.coffeeBeanId}>
              <h3>
                {coffee.name} - {coffee.description}
              </h3>
              <p>Tỉ lệ pha trộn</p>
              <div className="coffee-percent">
                <button onClick={() => updatePercent(index, 5)}>
                  <TiPlus />
                </button>
                <h1>{coffeePercents[index]}%</h1>
                <button onClick={() => updatePercent(index, -5)}>
                  <TiMinus />
                </button>
              </div>
            </div>
          ))}
        <h1 className="percent-result">Tổng: {totalPercent}%</h1>
      </div>

      <button
        className={`btn-custom-page ${
          totalPercent !== 100 ? "cursor-not-allowed opacity-50" : "btn-active"
        }`}
        disabled={totalPercent !== 100}
        onClick={() => toggleDropdown(2)}
      >
        TIẾP TỤC
      </button>
    </div>
  );

  const renderPackageSelection = () => (
    <div>
      <div className="type-custom">
        <div
          className={`type-item ${
            selectedPackage === "default" ? "selected" : ""
          }`}
          onClick={() => handlePackageSelection("default", layout1[0].imgPath)}
        >
          <span>
            <CgCloseO size={90} />
          </span>
          <h1>Để bao bì mặc định</h1>
        </div>
        <div
          className={`type-item ${selectedPackage === "box" ? "selected" : ""}`}
          onClick={() => handlePackageSelection("box", layout1[1].imgPath)}
        >
          <span>
            <img
              src="/icons/box icon.png"
              alt="Hộp"
              style={{ width: "100%" }}
            />
          </span>
          <h1>Hộp chữ nhật đứng</h1>
        </div>
        <div
          className={`type-item ${selectedPackage === "zip" ? "selected" : ""}`}
          onClick={() => handlePackageSelection("zip", layout1[2].imgPath)}
        >
          <span>
            <img src="/icons/zip icon.png" alt="Túi" style={{ width: "80%" }} />
          </span>
          <h1>Túi đáy đứng</h1>
        </div>
      </div>

      {showColors && (
        <div className="color-selection mt-4">
          <h3 style={{ color: "#BA0000" }}>Chọn màu Background*</h3>
          <div className="color-grid mt-2">
            {selectedPackage === "box" &&
              layout2.box.map((item) => (
                <div
                  key={item.id}
                  className="color-item"
                  onClick={() => handleColorSelection(item.imgPath)}
                  style={{
                    backgroundColor: item.color,
                    width: "30px",
                    height: "30px",
                    borderRadius: "50%",
                    border:
                      selectedImages.layout2[0] === item.imgPath
                        ? "1px solid #000"
                        : "1px solid #ccc",
                  }}
                />
              ))}

            {selectedPackage === "zip" &&
              layout2.zip.map((item) => (
                <div
                  key={item.id}
                  className="color-item"
                  onClick={() => handleColorSelection(item.imgPath)}
                  style={{
                    backgroundColor: item.color,
                    width: "30px",
                    height: "30px",
                    borderRadius: "50%",
                    border:
                      selectedImages.layout2[0] === item.imgPath
                        ? "1px solid #000"
                        : "1px solid #ccc",
                  }}
                />
              ))}
          </div>
        </div>
      )}

      <button
        className="btn-custom-page btn-active"
        onClick={() => {
          if (selectedPackage === "default") {
            setIsCompleted(true);
            toggleDropdown(6);
            handleComplete();
          } else {
            toggleDropdown(3);
          }
        }}
      >
        {selectedPackage === "default" ? "HOÀN THIỆN" : "TIẾP TỤC"}
      </button>
    </div>
  );

  const renderPatternSelection = () => (
    <div>
      <div className="type-custom">
        <div
          className={`type-item ${
            selectedPattern === "none" ? "selected" : ""
          }`}
          onClick={() => setSelectedPattern("none")}
        >
          <span>
            <CgCloseO size={90} />
          </span>
          <h1>Bỏ qua</h1>
        </div>
        <div
          className={`type-item ${
            selectedPattern === "pattern" ? "selected" : ""
          }`}
          onClick={() => setSelectedPattern("pattern")}
        >
          <span>
            <LuLayoutDashboard size={90} />
          </span>
          <h1>Thêm pattern</h1>
        </div>
      </div>

      {selectedPattern === "pattern" && (
        <div className="pattern-selection" style={{ color: "#ba0000" }}>
          <h3>Chọn mẫu pattern</h3>
          <div className="pattern-stylels-ls">
            {["pattern1", "pattern2", "pattern3"].map((pattern, index) => (
              <div
                key={pattern}
                className={`pattern-style-item ${
                  selectedPatternStyle === pattern ? "selected" : ""
                }`}
                onClick={() => setSelectedPatternStyle(pattern)}
              >
                <img
                  src={`/icons/pattern ${index + 1}.png`}
                  alt={`pattern ${index + 1}`}
                />
              </div>
            ))}
          </div>

          <h3 style={{ color: "#BA0000", marginTop: "10px" }}>
            Chọn màu Pattern
          </h3>
          <div className="color-grid mt-2">
            {layout3[selectedPatternStyle].map((item) => (
              <div
                key={item.id}
                className="color-item"
                onClick={() =>
                  handlePatternColorSelection(item.imgPath, item.color)
                }
                style={{
                  backgroundColor: item.color,
                  width: "30px",
                  height: "30px",
                  borderRadius: "50%",
                  border:
                    selectedPatternColor === item.color
                      ? "1px solid #000"
                      : "1px solid #ccc",
                }}
              />
            ))}
          </div>
        </div>
      )}

      <button
        className="btn-custom-page btn-active"
        onClick={() => toggleDropdown(4)}
      >
        TIẾP TỤC
      </button>
    </div>
  );

  const renderStickerSelection = () => (
    <div>
      <div className="type-custom">
        <div
          className={`type-item ${
            selectedSticker === "none" ? "selected" : ""
          }`}
          onClick={() => setSelectedSticker("none")}
        >
          <span>
            <CgCloseO size={90} />
          </span>
          <h1>Bỏ qua</h1>
        </div>
        <div
          className={`type-item ${
            selectedSticker === "sticker" ? "selected" : ""
          }`}
          onClick={() =>
            !isCustomizationDisabled && setSelectedSticker("sticker")
          }
          style={{
            opacity: isCustomizationDisabled ? 0.5 : 1,
            pointerEvents: isCustomizationDisabled ? "none" : "auto",
          }}
        >
          <span>
            <LuSticker size={90} />
          </span>
          <h1>Thêm sticker</h1>
        </div>
      </div>

      {selectedSticker === "sticker" && !isCustomizationDisabled && (
        <div className="sticker-selection">
          <h3 style={{ color: "#BA0000", marginTop: "10px" }}>
            Chọn loại sticker
          </h3>
          <ConfigProvider
            theme={{
              components: {
                Select: {
                  activeBorderColor: "#ba0000",
                  hoverBorderColor: "#ba0000",
                  optionSelectedBg: "#ffc5c58a",
                },
              },
            }}
          >
            <Select
              value={selectedStickerCategory}
              onChange={handleStickerCategoryChange}
              style={{
                width: "40%",
                marginLeft: 15,
                marginTop: 6,
                marginBottom: 15,
              }}
              options={[
                { value: "valentine", label: "Valentine" },
                { value: "birthday", label: "Birthday" },
                { value: "thanks", label: "Thanks Giving" },
                { value: "halloween", label: "Halloween" },
                { value: "lunar", label: "Lunar New Year" },
                { value: "christmas", label: "Christmas" },
                { value: "woman", label: "Woman Day" },
              ]}
            />
          </ConfigProvider>

          <div className="sticker-grid">
            {layout4[selectedStickerCategory].map((item) => (
              <div
                key={item.id}
                className={`sticker-item ${
                  selectedImages.layout4[0] === item.imgPath ? "selected" : ""
                }`}
                onClick={() => handleStickerSelection(item.imgPath)}
              >
                <img
                  src={item.icon}
                  alt={item.name}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "contain",
                    padding: "5px",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        className="btn-custom-page btn-active"
        onClick={() => toggleDropdown(5)}
      >
        TIẾP TỤC
      </button>
    </div>
  );

  const renderTextInput = () => (
    <div>
      <div className="text-input-container" style={{ margin: "15px 0" }}>
        <label
          htmlFor="custom-text"
          className="text-label"
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600",
            color: "#BA0000",
          }}
        >
          Thêm lời nhắn cá nhân
        </label>
        <textarea
          id="custom-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nhập lời nhắn của bạn..."
          className="text-input"
          style={{
            width: "100%",
            minHeight: "80px",
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "4px",
            fontSize: "14px",
            fontFamily: "Arial, sans-serif",
            color: "black",
          }}
        />

        <div className="text-customization" style={{ marginTop: "15px" }}>
          <h3
            style={{ color: "#BA0000", fontSize: "14px", marginBottom: "8px" }}
          >
            Màu chữ
          </h3>
          <div
            className="color-grid"
            style={{ display: "flex", gap: "10px", marginBottom: "15px" }}
          >
            {[
              "#FFFFFF",
              "#000000",
              "#BA0000",
              "#078130",
              "#FFD04E",
              "#F8BBD0",
              "#FF9800",
            ].map((color) => (
              <div
                key={color}
                className="color-item"
                onClick={() => setTextColor(color)}
                style={{
                  backgroundColor: color,
                  width: "30px",
                  height: "30px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  border:
                    textColor === color ? "2px solid #000" : "1px solid #ccc",
                  boxShadow:
                    textColor === color ? "0 0 5px rgba(0,0,0,0.3)" : "none",
                }}
              />
            ))}
          </div>

          <div style={{ marginBottom: "15px" }}>
            <h3
              style={{
                color: "#BA0000",
                fontSize: "14px",
                marginBottom: "8px",
              }}
            >
              Font chữ
            </h3>
            <ConfigProvider
              theme={{
                components: {
                  Select: {
                    activeBorderColor: "#ba0000",
                    hoverBorderColor: "#ba0000",
                    optionSelectedBg: "#ffc5c58a",
                  },
                },
              }}
            >
              <Select
                value={textFont}
                onChange={setTextFont}
                style={{ width: "100%", marginBottom: "10px" }}
                options={[
                  { value: "Arial, sans-serif", label: "Arial" },
                  { value: "Times New Roman, serif", label: "Times New Roman" },
                  { value: "Courier New, monospace", label: "Courier New" },
                  { value: "Georgia, serif", label: "Georgia" },
                  { value: "Verdana, sans-serif", label: "Verdana" },
                  { value: "Impact, sans-serif", label: "Impact" },
                  {
                    value: "DFVN ED Piedmont, sans-serif",
                    label: "DFVN ED Piedmont Font",
                  },
                  {
                    value: "DFVN ED Lavonia, sans-serif",
                    label: "Font việt hóa DFVN ED Lavonia",
                  },
                ]}
              />
            </ConfigProvider>
          </div>

          <div>
            <h3
              style={{
                color: "#BA0000",
                fontSize: "14px",
                marginBottom: "8px",
              }}
            >
              Kích thước chữ
            </h3>
            <div style={{ display: "flex", alignItems: "center" }}>
              <span
                style={{
                  marginRight: "10px",
                  fontWeight: "bold",
                  color: "black",
                }}
              >
                {textSize}px
              </span>
              <div style={{ flex: 1 }}>
                <input
                  type="range"
                  min="16"
                  max="60"
                  value={textSize}
                  onChange={(e) => setTextSize(parseInt(e.target.value))}
                  style={{ width: "100%" }}
                />
              </div>
              <div style={{ display: "flex", marginLeft: "10px" }}>
                <button
                  onClick={() => setTextSize(Math.max(16, textSize - 2))}
                  style={{
                    width: "30px",
                    height: "30px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                    marginRight: "5px",
                    cursor: "pointer",
                    background: "#f5f5f5",
                  }}
                >
                  <TiMinus color="#ba0000" />
                </button>
                <button
                  onClick={() => setTextSize(Math.min(48, textSize + 2))}
                  style={{
                    width: "30px",
                    height: "30px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                    cursor: "pointer",
                    background: "#f5f5f5",
                  }}
                >
                  <TiPlus color="#ba0000" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <p style={{ fontSize: "12px", color: "#666", margin: "15px 0" }}>
          Gợi ý: Viết lời chúc, lời nhắn hoặc thông điệp đặc biệt
        </p>
      </div>

      <button className="btn-custom-page btn-active" onClick={handleComplete}>
        HOÀN THIỆN
      </button>
    </div>
  );

  const renderDownloadSection = () => (
    <div style={{ padding: "10px 0" }}>
      {/* <p style={{ marginBottom: "20px", color: "#666" }}>
        Bao bì cà phê của bạn đã được tùy chỉnh thành công!
      </p> */}
      <div className="customm-price">
        {/* <div className="price-item"> */}
        <span>
          <p>GIÁ CÀ PHÊ</p>
          <h2>
            {coffeeCustomData.price
              ? coffeeCustomData.price.toLocaleString("vi-VN", {
                  style: "currency",
                  currency: "VND",
                })
              : "..."}
            /hộp
          </h2>
        </span>
        <span>
          <p>TỔNG PHỤ</p>
          <h2>{getPriceCustom(selectedPackage)}/hộp</h2>
        </span>
        <span>
          <p>SỐ LƯỢNG</p>
          <div className="item">
            <button
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              disabled={quantity === 1}
            >
              -
            </button>
            <p style={{ width: 25, textAlign: "center" }}>{quantity}</p>
            <button onClick={() => setQuantity((prev) => prev + 1)}>+</button>
          </div>
        </span>
        <span className="total">
          <p>TỔNG CỘNG</p>
          <h2>
            {getTotalPrice().toLocaleString("vi-VN", {
              style: "currency",
              currency: "VND",
            })}
          </h2>
        </span>
        {/* </div> */}
      </div>
      <button
        className="btn-custom-page btn-active"
        style={{
          background: "#BA0000",
          color: "white",
          padding: "12px 25px",
          fontSize: "16px",
          fontWeight: "600",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        onClick={handleAddToCart}
      >
        THÊM VÀO GIỎ HÀNG
      </button>
    </div>
  );

  useEffect(() => {
    // Create style element for custom fonts
    const fontFaces = document.createElement("style");
    fontFaces.innerHTML = `
    @font-face {
      font-family: 'DFVN ED Piedmont';
      src: url(${piedmontFontUrl}) format('opentype');
      font-weight: normal;
      font-style: normal;
    }
    
    @font-face {
      font-family: 'DFVN ED Lavonia';
      src: url(${lavoniaFontUrl}) format('opentype');
      font-weight: normal;
      font-style: normal;
    }
  `;
    document.head.appendChild(fontFaces);

    return () => {
      document.head.removeChild(fontFaces);
    };
  }, []);

  return (
    <div
      className="mt-[82px] custom-container"
      style={{ display: "flex", position: "relative" }}
    >
      <div
        className="custom-wrapper"
        style={{ width: "50%", overflow: "auto", paddingRight: "20px" }}
      >
        {/* Step 1: Coffee Selection */}
        <div className="custom-item">
          <h1
            className={`custom-h1 ${isCompleted ? "opacity-50" : ""}`}
            onClick={() => toggleDropdown(1)}
            style={{ display: "flex", justifyContent: "space-between" }}
          >
            1. Chọn loại hạt cà phê
            {stepsCompleted[1] && isCompleted && (
              <FaRegCheckCircle
                color="green"
                size={30}
                style={{ marginTop: 5 }}
              />
            )}
          </h1>
          {openDropdown === 1 && renderCoffeeSelection()}
        </div>

        {/* Step 2: Package Selection */}
        <div className="custom-item">
          <h1
            className={`custom-h1 ${isCompleted ? "opacity-50" : ""}`}
            onClick={() => toggleDropdown(2)}
            style={{ display: "flex", justifyContent: "space-between" }}
          >
            2. Chọn loại bao bì cà phê
            {stepsCompleted[2] && isCompleted && (
              <FaRegCheckCircle
                color="green"
                size={30}
                style={{ marginTop: 5 }}
              />
            )}
          </h1>
          {openDropdown === 2 && renderPackageSelection()}
        </div>

        {/* Step 3: Pattern Selection */}
        <div className="custom-item">
          <h1
            className={`custom-h1 ${
              isCustomizationDisabled || isCompleted ? "opacity-50" : ""
            }`}
            onClick={() => !isCustomizationDisabled && toggleDropdown(3)}
            style={{ display: "flex", justifyContent: "space-between" }}
          >
            3. Chọn mẫu pattern
            {stepsCompleted[3] && isCompleted && (
              <FaRegCheckCircle
                color="green"
                size={30}
                style={{ marginTop: 5 }}
              />
            )}
          </h1>
          {openDropdown === 3 &&
            !isCustomizationDisabled &&
            renderPatternSelection()}
        </div>

        {/* Step 4: Sticker Selection */}
        <div className="custom-item">
          <h1
            className={`custom-h1 ${
              isCustomizationDisabled || isCompleted ? "opacity-50" : ""
            }`}
            onClick={() => !isCustomizationDisabled && toggleDropdown(4)}
            style={{ display: "flex", justifyContent: "space-between" }}
          >
            4. Thêm sticker
            {stepsCompleted[4] && isCompleted && (
              <FaRegCheckCircle
                color="green"
                size={30}
                style={{ marginTop: 5 }}
              />
            )}
          </h1>
          {openDropdown === 4 &&
            !isCustomizationDisabled &&
            renderStickerSelection()}
        </div>

        {/* Step 5: Text Input */}
        <div className="custom-item">
          <h1
            className={`custom-h1 ${
              isCustomizationDisabled || isCompleted ? "opacity-50" : ""
            }`}
            onClick={() => !isCustomizationDisabled && toggleDropdown(5)}
            style={{ display: "flex", justifyContent: "space-between" }}
          >
            5. Thêm text
            {stepsCompleted[5] && isCompleted && (
              <FaRegCheckCircle
                color="green"
                size={30}
                style={{ marginTop: 5 }}
              />
            )}
          </h1>
          {openDropdown === 5 && !isCustomizationDisabled && renderTextInput()}
        </div>

        {/* Step 6: Download Section - Chỉ hiển thị khi đã hoàn thiện */}
        {isCompleted && (
          <div className="custom-item">
            <h1 className="custom-h1" onClick={() => toggleDropdown(6)}>
              6. Giá
            </h1>
            {openDropdown === 6 && renderDownloadSection()}
          </div>
        )}
      </div>

      <div
        className="custom-wrapper"
        style={{
          width: "50%",
          top: 0,
          bottom: 0,
          position: "sticky",
          // top: "100px",
          height: "fit-content",
          alignSelf: "flex-start",
        }}
      >
        <canvas
          ref={canvasRef}
          width="710"
          height="696"
          style={{
            // marginTop: "10px",
            width: "100%",
            height: "696px",
            boxSizing: "border-box",
          }}
        />
      </div>
    </div>
  );
};

export default CustomPage;

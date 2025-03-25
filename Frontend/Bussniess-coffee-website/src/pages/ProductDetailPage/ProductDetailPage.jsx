import { useEffect, useState } from "react";
import "./ProductDetailPage.scss";
import { useNavigate, useParams } from "react-router-dom";
import { Modal } from "antd";
import { CoffeeCard } from "@/components/CoffeeCard/CoffeeCard";
import {
  getCoffeeMixByCategory,
  getCoffeeMixById,
} from "@/services/CoffeeMixService";
import { getCategoriesByType } from "@/services/CategoryService";
import Cookies from "js-cookie";
import { createOrder, createOrderDetail } from "@/services/OrderService";

function ProductDetailPage() {
  const { productID } = useParams();
  const navigate = useNavigate();
  const [filterList, setFilterList] = useState([]);
  const options = [500];
  const [selected, setSelected] = useState(500);
  const [coffee, setCoffee] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [coffeeList, setCoffeeList] = useState([]);
  const [loading, setLoading] = useState(true);
  const order = { paymentMethod: "Online Banking" };

  const handleCategoryClick = (category) => {
    if (category === "All") {
      navigate("/products");
    } else {
      navigate(`/products?category=${category}`);
    }
  };

  const getCoffeeMix = async () => {
    setLoading(true);
    try {
      const res = await getCoffeeMixById(productID);
      setCoffee(res);
    } catch (error) {
      console.error("Error fetching Coffee Mix by ID", error);
      throw error;
    } finally {
      setLoading(false); // Kết thúc loading
    }
  };

  const getfilterList = async () => {
    try {
      const res = await getCategoriesByType("coffeeMix");
      setFilterList(res);
    } catch (e) {
      console.error("Lỗi lấy danh sách Filter", e);
      throw e;
    }
  };

  const getCoffeeList = async () => {
    try {
      const res = await getCoffeeMixByCategory("", 3);
      setCoffeeList(res);
    } catch (e) {
      console.error("Lỗi lấy danh sách Coffee", e);
      throw e;
    }
  };

  const handleAddToCart = async () => {
    try {
      const user = JSON.parse(Cookies.get("userData"));
      if (!user) {
        Modal.warning({
          title: "Yêu cầu đăng nhập",
          content: "Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng.",
          onOk: () => navigate("/sign-in"),
        });
        return;
      }

      let currentOrderId = localStorage.getItem("orderId");

      if (!currentOrderId) {
        const res = await createOrder(order);
        currentOrderId = res.orderId;
        localStorage.setItem("orderId", currentOrderId);
        console.log("Order created:", res);
      }

      let orderDetail = {
        orderId: currentOrderId,
        coffeeMixId: productID,
        quantity: quantity,
        packagingId: 1,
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
        content: "Không thể thêm sản phẩm vào đơn hàng. Vui lòng đăng nhập!",
      });
    }
  };

  useEffect(() => {
    getCoffeeMix();
    getfilterList();
    getCoffeeList();
  }, []);

  // console.log(coffee.price);

  return (
    <div className="mt-[82px] pp-container">
      <div className="pp-div">
        <div className="pp-wrapper filter-wrapper">
          <h3>TẤT CẢ</h3>
          <p className="filter-item" onClick={() => handleCategoryClick("All")}>
            All
          </p>
          {filterList.map((item) => (
            <p
              className="filter-item"
              key={item.categoryId}
              onClick={() => handleCategoryClick(item.name)}
            >
              {item.name}
            </p>
          ))}
        </div>
        <div className="pp-wrapper pdp-wrapper">
          {loading ? (
            <p className="loading">Đang tải dữ liệu...</p>
          ) : (
            <div>
              <h3 className="pdp-title">{coffee.categoryName}</h3>
              <div className="pdp-product-item">
                <div className="pdp-item">
                  <div className="pi-img">
                    <img src={coffee.imagePath} alt="coffee img" />
                  </div>
                  <div className="pi-div">
                    <h1>{coffee.name}</h1>
                    <h2>
                      {coffee.price
                        ? coffee.price.toLocaleString("vi-VN", {
                            style: "currency",
                            currency: "VND",
                          })
                        : "Đang cập nhật..."}
                    </h2>
                    <div className="items">
                      <h5>ĐỊNH LƯỢNG</h5>
                      <div className="flex gap-3">
                        {options.map((option, index) => (
                          <button
                            key={index}
                            className={`px-4 py-2 rounded-[5px] border border-black transition-all duration-300
                                ${
                                  selected === option
                                    ? "bg-[#ba0000] border  border-[#ba0000] text-white"
                                    : ""
                                }
                            `}
                            onClick={() => setSelected(option)}
                          >
                            {option}g
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="items mt-3">
                      <h5>SỐ LƯỢNG</h5>
                      <div className="item">
                        <button
                          onClick={() =>
                            setQuantity((prev) => Math.max(1, prev - 1))
                          }
                          disabled={quantity === 1}
                        >
                          -
                        </button>
                        <p>{quantity}</p>
                        <button onClick={() => setQuantity((prev) => prev + 1)}>
                          +
                        </button>
                      </div>
                    </div>
                    {/* <a href="">Bạn có muốn custom bao bì?</a> */}
                    <button
                      className="btn-add-to-cart"
                      onClick={handleAddToCart}
                    >
                      THÊM VÀO GIỎ HÀNG
                    </button>
                  </div>
                </div>

                <h2 className="pdp-h2">Mô tả sản phẩm</h2>
                <div className="pi-script">
                  {/* <h4>{coffee.description}</h4> */}
                  {coffee.description ? (
                    coffee.description.split("\r\n").map((line, index) => {
                      const parts = line.split(":");
                      return (
                        <h4 key={index}>
                          <strong>{parts[0]}:</strong>{" "}
                          {parts.slice(1).join(":")}
                        </h4>
                      );
                    })
                  ) : (
                    <p>Đang cập nhật mô tả...</p>
                  )}

                  <h3>
                    <strong>Phù hợp với:</strong> {coffee.recommendFor}
                  </h3>
                  {/* <br /> */}
                  <h1>Hướng dẫn sử dụng: </h1>
                  <span>
                    <h2>1. Pha phin</h2>
                    <ul>
                      <li>
                        Dùng 20g bột cà phê chất lượng, cho vào bình phin.
                      </li>
                      <li>
                        Rót 30ml nước sôi (nhiệt độ khoảng 92-96°C) và chờ trong
                        30 giây để cà phê “nở”.
                      </li>
                      <li>
                        Tiếp tục đổ 100ml nước sôi từ từ, để cà phê chiết xuất
                        trong khoảng 5-7 phút.
                      </li>
                    </ul>
                    <h2>2. Pha máy</h2>
                    <ul>
                      <li>Sử dụng 20g bột cà phê xay mịn, cho vào tay pha.</li>
                      <li>
                        Chiết xuất trong khoảng 30 giây với áp suất 9 bar.
                      </li>
                    </ul>
                  </span>
                  {/* <br /> */}
                  <h1>Hướng dẫn bảo quản:</h1>
                  <span>
                    <ul>
                      <li>
                        Đóng kín sau khi mở: Sau mỗi lần sử dụng, nhớ siết chặt
                        túi zip để hạn chế tiếp xúc với không khí.
                      </li>
                      <li>
                        Bảo quản nơi khô ráo: Để túi cà phê ở nơi khô ráo,
                        thoáng mát và tránh ánh sáng trực tiếp.
                      </li>
                      <li>
                        Không để trong tủ lạnh: Tránh bảo quản trong tủ lạnh vì
                        độ ẩm và mùi lạnh có thể ảnh hưởng đến chất lượng cà
                        phê.
                      </li>
                    </ul>
                  </span>
                  {/* <br /> */}
                  <h1>Nơi sản xuất</h1>
                  <span>
                    <p>
                      Cafe được trồng trọt tại tỉnh Đăk Lăk , trung tâm cà phê
                      danh tiếng tại Việt Nam. Nơi bồi đắp truyền thống và mang
                      đến hương vị đặc trưng, đậm đà.
                    </p>
                  </span>
                </div>

                {/* <h2 className="pdp-h2">Đánh giá của khách hàng</h2>
                <div className="pdp-review-list">
                  <ReviewCard />
                  <ReviewCard />
                  <ReviewCard />
                </div> */}

                <h2 className="pdp-h2">Sản phẩm liên quan</h2>
                <div className="pdp-coffee-ls">
                  {coffeeList.map((coffee) => (
                    <CoffeeCard key={coffee.coffeeMixId} coffee={coffee} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// const ReviewCard = () => {
//   // const urlImg = 'https://image-2.uhdpaper.com/wallpaper/anime-girl-flower-4k-wallpaper-uhdpaper.com-732@2@b.jpg';
//   return (
//     <div className="review-container">
//       <img
//         src="https://laban.edu.vn/wp-content/uploads/2024/02/11.2_Emma_Watson-768x960.jpg?x87650"
//         className="avatar-img"
//       />
//       <div className="review-info">
//         <p>Stella Melanie</p>
//         <Rate allowHalf disabled defaultValue={4.5} style={{ fontSize: 13 }} />
//         <p>10/22/2024 9:30</p>
//         <p>Cafe thật sự rất thơm, bao bì rất đẹp. Sẽ quay lại nhiều lần</p>
//       </div>
//     </div>
//   );
// };

export default ProductDetailPage;

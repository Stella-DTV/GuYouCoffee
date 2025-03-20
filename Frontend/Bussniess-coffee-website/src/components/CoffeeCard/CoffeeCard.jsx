import { useNavigate } from "react-router-dom";

export const CoffeeCard = ({ coffee }) => {
  const navigate = useNavigate();
  const handleProductDetail = () => navigate(`/products/${coffee.coffeeMixId}`);
  if (!coffee) {
    return null;
  }
  return (
    <div className="coffee-card-container" onClick={handleProductDetail}>
      {coffee.imagePath ? (
        <img src={coffee.imagePath} alt="coffee img" />
      ) : (
        <img src="/imgs/coffee3.png" alt="coffee img" />
      )}
      <h2>{coffee.name}</h2>
      <p>
        {coffee.coffeeMixDetails
          .map((coffee) => `${coffee.percentage}% ${coffee.coffeBeanName}`)
          .join(" - ")}
      </p>
      <h3>
        Từ{" "}
        {coffee.price
          ? coffee.price.toLocaleString("vi-VN", {
              style: "currency",
              currency: "VND",
            })
          : "Đang cập nhật"}
      </h3>
    </div>
  );
};

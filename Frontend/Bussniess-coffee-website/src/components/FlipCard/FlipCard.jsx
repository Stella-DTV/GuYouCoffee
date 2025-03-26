import React, { useState } from "react";
import "./FlipCard.scss";
import { useNavigate } from "react-router-dom";

function FlipCard({ coffee }) {
  const [flipped, setFlipped] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="flip-card"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div className={`flip-card-inner ${flipped ? "flipped" : ""}`}>
        {/* Front Side */}
        <div className="flip-card-front">
          <div className="img-coffee">
            <img
              className="deco-img"
              src="/icons/decorations/deco1.png"
              alt="deco1"
            />
            <img
              className="deco-img"
              src="/icons/decorations/deco2.png"
              alt="deco2"
            />
            <img
              className="deco-img"
              src="/icons/decorations/deco3.png"
              alt="deco3"
            />
            <img
              className="deco-img"
              src="/icons/decorations/deco4.png"
              alt="deco4"
            />
            <img
              className="deco-img"
              src="/icons/decorations/deco5.png"
              alt="deco5"
            />
            <img
              className="deco-img"
              src="/icons/decorations/deco6.png"
              alt="deco6"
            />
            <img
              src={coffee?.imagePath || "/imgs/coffee3.png"}
              alt="coffee img"
              className="coffee-img"
            />
          </div>
          <h3>{coffee?.name || "Đang tải ..."}</h3>
          <span>
            {/* <p>70% Arabica</p>
            <p>30% Robusta</p> */}
            {coffee?.coffeeMixDetails
              .map((coffee) => `${coffee.percentage}% ${coffee.coffeBeanName}`)
              .join(" - ")}
            {/* <p>30% Robusta</p> */}
          </span>
        </div>
        {/* Back Side */}
        <div className="flip-card-back">
          <span>
            <p>
              {(() => {
                if (coffee.description.includes("Hương vị:")) {
                  return (
                    coffee.description.split("Hương vị: ")[1].split(".")[0] +
                    "."
                  );
                } else if (coffee.description.includes("Kết quả:")) {
                  return coffee.description.split("Kết quả: ")[1];
                }
                return "";
              })()}
            </p>
          </span>

          <h2>{coffee?.name || "Đang tải ..."}</h2>

          <button
            onClick={(pre) => navigate(`/products/${coffee.coffeeMixId}`)}
          >
            Thử ngay
          </button>
        </div>
      </div>
    </div>
  );
}

export default FlipCard;

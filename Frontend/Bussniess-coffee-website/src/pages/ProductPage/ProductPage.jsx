import React, { useEffect, useState } from "react";
import "./ProductPage.scss";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CoffeeCard } from "@/components/CoffeeCard/CoffeeCard";
import { getCategories } from "@/services/CategoryService";
import { getCoffeeMixByCategory } from "@/services/CoffeeMixService";
// import { get } from "http";

function ProductPage() {
  const [filterList, setFilterList] = useState([]);
  const [coffeeList, setCoffeeList] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const selectedCategory = searchParams.get("category") || "";

  const handleCategoryClick = (category) => {
    if (category === "All") {
      navigate("/products");
    } else {
      setSearchParams({ category });
    }
  };

  useEffect(() => {
    const getfilterList = async () => {
      try {
        const res = await getCategories();
        setFilterList(res);
      } catch (e) {
        console.error("Lỗi lấy danh sách Filter", e);
        throw e;
      }
    };
    getfilterList();
  }, []);

  useEffect(() => {
    const getCoffeeList = async () => {
      try {
        const res = await getCoffeeMixByCategory(selectedCategory, 100);
        setCoffeeList(res);
      } catch (e) {
        console.error("Lỗi lấy danh sách Coffee", e);
        throw e;
      }
    };

    getCoffeeList();
  }, [selectedCategory]);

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
        <div className="pp-wrapper">
          {coffeeList.map((coffee) => (
            <CoffeeCard key={coffee.coffeeMixId} coffee={coffee} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductPage;

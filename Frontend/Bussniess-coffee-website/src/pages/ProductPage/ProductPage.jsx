import React, { useEffect, useState } from "react";
import "./ProductPage.scss";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CoffeeCard } from "@/components/CoffeeCard/CoffeeCard";
import { getCategories, getCategoriesByType } from "@/services/CategoryService";
import { getCoffeeMixByCategory } from "@/services/CoffeeMixService";
// import { get } from "http";

// import { CoffeeCard } from "@/components/CoffeeCard/CoffeeCard";

// function ProductPage() {
//   const [filterList, setFilterList] = useState([]);
//   const [coffeeList, setCoffeeList] = useState([]);
//   const [searchParams, setSearchParams] = useSearchParams();
//   const navigate = useNavigate();

//   const selectedCategory = searchParams.get("category") || "";

//   const handleCategoryClick = (category) => {
//     if (category === "All") {
//       navigate("/products");
//     } else {
//       setSearchParams({ category });
//     }
//   };

//   useEffect(() => {
//     const getfilterList = async () => {
//       try {
//         const res = await getCategoriesByType("coffeeMix");
//         setFilterList(res);
//       } catch (e) {
//         console.error("Lỗi lấy danh sách Filter", e);
//         throw e;
//       }
//     };
//     getfilterList();
//   }, []);

//   useEffect(() => {
//     const getCoffeeList = async () => {
//       try {
//         const res = await getCoffeeMixByCategory(selectedCategory, 100);
//         setCoffeeList(res);
//       } catch (e) {
//         console.error("Lỗi lấy danh sách Coffee", e);
//         throw e;
//       }
//     };

//     getCoffeeList();
//   }, [selectedCategory]);

//   return (
//     <div className="mt-[82px] pp-container">
//       <div className="pp-div">
//         <div className="pp-wrapper filter-wrapper">
//           <h3>TẤT CẢ</h3>
//           <p className="filter-item" onClick={() => handleCategoryClick("All")}>
//             All
//           </p>
//           {filterList.map((item) => (
//             <p
//               className="filter-item"
//               key={item.categoryId}
//               onClick={() => handleCategoryClick(item.name)}
//             >
//               {item.name}
//             </p>
//           ))}
//         </div>
//         <div className="pp-wrapper">
//           {coffeeList.map((coffee) =>
//             coffee ? (
//               <CoffeeCard key={coffee.coffeeMixId} coffee={coffee} />
//             ) : null
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductPage;

function ProductPage() {
  const [filterList, setFilterList] = useState([]);
  const [coffeeList, setCoffeeList] = useState([]);
  const [loading, setLoading] = useState(true); // Thêm trạng thái loading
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
    const getFilterList = async () => {
      try {
        const res = await getCategoriesByType("coffeeMix");
        setFilterList(res);
      } catch (e) {
        console.error("Lỗi lấy danh sách Filter", e);
      }
    };
    getFilterList();
  }, []);

  useEffect(() => {
    const getCoffeeList = async () => {
      setLoading(true); // Bắt đầu loading khi fetch data
      try {
        const res = await getCoffeeMixByCategory(selectedCategory, 100);
        setCoffeeList(res);
      } catch (e) {
        console.error("Lỗi lấy danh sách Coffee", e);
      } finally {
        setLoading(false); // Kết thúc loading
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
          {loading ? (
            <p className="loading">Đang tải dữ liệu...</p>
          ) : (
            coffeeList.map((coffee) =>
              coffee ? (
                <CoffeeCard key={coffee.coffeeMixId} coffee={coffee} />
              ) : null
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductPage;

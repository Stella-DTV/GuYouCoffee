// import { useState } from "react";
// import "./AdminDashboard.scss";
// import {
//   Bar,
//   BarChart,
//   CartesianGrid,
//   Cell,
//   Legend,
//   Pie,
//   PieChart,
//   Rectangle,
//   // ResponsiveContainer,
//   Tooltip as ChartTooltip,
//   XAxis,
//   YAxis,
// } from "recharts";
// import { LiaFileInvoiceDollarSolid, LiaMoneyBillSolid } from "react-icons/lia";
// import { BsBoxSeam } from "react-icons/bs";
// import { Avatar, ConfigProvider, Select, Tooltip } from "antd";
// import { LuExternalLink } from "react-icons/lu";
// import { FiInbox } from "react-icons/fi";

// function AdminDashboard() {
//   const [newOrderList, setNewOrderList] = useState([
//     {
//       id: 1,
//       numProduct: 3,
//       totalPrice: 620000,
//       imgProduct:
//         "https://marketplace.canva.com/EAE3ZQEPq2I/2/0/900w/canva-simple-aesthetic-coffee-time-instagram-instagram-BTsdS_U4hE4.jpg",
//       orderDate: "01/03/2025",
//     },
//     {
//       id: 2,
//       numProduct: 2,
//       totalPrice: 450000,
//       imgProduct:
//         "https://mediaen.vietnamplus.vn/images/cc571c067c64d4f85fb35f04673bf29659e35aa06f65e242fcab18f8829aec169374890883a9c2451658eb77954ea20603a91f0e635241d876a9b173ce529224/coffee.jpg",
//       orderDate: "05/03/2025",
//     },
//     {
//       id: 3,
//       numProduct: 5,
//       totalPrice: 980000,
//       imgProduct:
//         "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLevD4edy8cD0uhbm2e_HKfkVY2iHmH6iygQ&s",
//       orderDate: "10/03/2025",
//     },
//     {
//       id: 4,
//       numProduct: 1,
//       totalPrice: 220000,
//       imgProduct:
//         "https://i.guim.co.uk/img/media/45f1be3d8992f27c63bd0a6ea604c9febe073e44/0_326_5568_3341/master/5568.jpg?width=1200&height=900&quality=85&auto=format&fit=crop&s=21d191a883b430c2d3b70b10fac91903",
//       orderDate: "15/03/2025",
//     },
//     {
//       id: 5,
//       numProduct: 4,
//       totalPrice: 750000,
//       imgProduct:
//         "https://www.allrecipes.com/thmb/gk1cHP21-syS3M_dz1cr6DWxhfE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1165807395-2000-28ea3eaf72f34ddaa97d9a54ca0c6025.jpg",
//       orderDate: "20/03/2025",
//     },
//   ]);
//   const [selectedItem, setSelectedItem] = useState("week1");

//   const [barChartData, setBarChartData] = useState([
//     { name: "01", "Số giao dịch": 12, "Doanh thu": 15000000 },
//     { name: "02", "Số giao dịch": 8, "Doanh thu": 9800000 },
//     { name: "03", "Số giao dịch": 15, "Doanh thu": 17500000 },
//     { name: "04", "Số giao dịch": 7, "Doanh thu": 8000000 },
//     { name: "05", "Số giao dịch": 10, "Doanh thu": 12000000 },
//     { name: "06", "Số giao dịch": 9, "Doanh thu": 11000000 },
//     { name: "07", "Số giao dịch": 11, "Doanh thu": 14000000 },
//     { name: "08", "Số giao dịch": 14, "Doanh thu": 16000000 },
//     { name: "09", "Số giao dịch": 6, "Doanh thu": 7500000 },
//     { name: "10", "Số giao dịch": 13, "Doanh thu": 15500000 },
//     { name: "11", "Số giao dịch": 5, "Doanh thu": 6900000 },
//     { name: "12", "Số giao dịch": 8, "Doanh thu": 9300000 },
//     { name: "13", "Số giao dịch": 16, "Doanh thu": 19000000 },
//     { name: "14", "Số giao dịch": 9, "Doanh thu": 11200000 },
//     { name: "15", "Số giao dịch": 12, "Doanh thu": 14800000 },
//     { name: "16", "Số giao dịch": 10, "Doanh thu": 13000000 },
//     { name: "17", "Số giao dịch": 7, "Doanh thu": 8200000 },
//     { name: "18", "Số giao dịch": 14, "Doanh thu": 16500000 },
//     { name: "19", "Số giao dịch": 11, "Doanh thu": 13800000 },
//     { name: "20", "Số giao dịch": 9, "Doanh thu": 11000000 },
//     { name: "21", "Số giao dịch": 13, "Doanh thu": 15700000 },
//     { name: "22", "Số giao dịch": 10, "Doanh thu": 12900000 },
//     { name: "23", "Số giao dịch": 8, "Doanh thu": 9500000 },
//     { name: "24", "Số giao dịch": 14, "Doanh thu": 16200000 },
//     { name: "25", "Số giao dịch": 12, "Doanh thu": 14500000 },
//     { name: "26", "Số giao dịch": 10, "Doanh thu": 12700000 },
//     { name: "27", "Số giao dịch": 15, "Doanh thu": 17600000 },
//     { name: "28", "Số giao dịch": 9, "Doanh thu": 11300000 },
//     { name: "29", "Số giao dịch": 11, "Doanh thu": 13600000 },
//     { name: "30", "Số giao dịch": 13, "Doanh thu": 15500000 },
//   ]);

//   const [topSellProduct, setTopSellProduct] = useState([
//     {
//       id: 1,
//       productImg:
//         "https://enjoycoffee.vn/wp-content/uploads/2020/01/coffee.2-810x524-1.jpg",
//       quantity: 20,
//       productName: "Ristretto Bianco",
//     },
//     {
//       id: 2,
//       productImg:
//         "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLevD4edy8cD0uhbm2e_HKfkVY2iHmH6iygQ&s",
//       quantity: 15,
//       productName: "Espresso",
//     },
//     {
//       id: 3,
//       productImg:
//         "https://www.datocms-assets.com/20941/1663775498-best-coffee-drinks-red-eye-coffee.png?auto=compress&fm=jpg&w=850",
//       quantity: 25,
//       productName: "Cappuccino",
//     },
//     {
//       id: 4,
//       productImg:
//         "https://images.unsplash.com/photo-1509042239860-f550ce710b93?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29mZmVlfGVufDB8fDB8fHww",
//       quantity: 18,
//       productName: "ĐẬM HƯƠNG CHOCO - RUTTY",
//     },
//     // {
//     //   id: 5,
//     //   productImg:
//     //     "https://www.seriouseats.com/thmb/hs6uscmu6tgAYiiVCTrwCSdxq44=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/20230621-SEA-DalognaCoffee-LorenaMasso-hedenote4-0f3ebf5c8ed24b51beaf1524f145bf3d.jpg",
//     //   quantity: 12,
//     //   productName: "Mocha",
//     // },
//   ]);

//   const [selectTimeChart, setSelectTimeChart] = useState("week");

//   return (
//     <div className="ad-container">
//       <div className="ad-data">
//         <div className="data-items">
//           <h3 className="text-gray-500 font-semibold text-lg">
//             Lựa chọn custom bao bì
//           </h3>
//           <PieChartDataCustom />
//         </div>
//         {/* <div className="ad-general-data"> */}
//         <div className="data-items">
//           <div className="data-item" style={{ backgroundColor: "#D3F7ED" }}>
//             <h3>Tổng đơn hàng</h3>
//             <div className="item-info">
//               <h1>5</h1>
//               <div className="item-icon bg-[#20D6A5]">
//                 <LiaFileInvoiceDollarSolid />
//               </div>
//             </div>
//           </div>
//           <div className="data-item" style={{ backgroundColor: "#D0EBFF" }}>
//             <h3>Tổng doanh thu</h3>
//             <div className="item-info">
//               <h1>230.000đ</h1>
//               <div className="item-icon bg-[#119AFB]">
//                 <LiaMoneyBillSolid />
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="data-items">
//           <div className="data-item" style={{ backgroundColor: "#FEEECD" }}>
//             <h3>Tổng số sản phẩm bán ra</h3>
//             <div className="item-info">
//               <h1>8</h1>
//               <div className="item-icon bg-[#FEAA09]">
//                 <BsBoxSeam />
//               </div>
//             </div>
//           </div>
//           <div
//             className="data-item last-data-item"
//             style={{ backgroundColor: "#3F4F4F" }}
//           >
//             <h3>Tổng khách hàng</h3>
//             <div className="item-info">
//               <h1>10</h1>
//               <div className="item-icon">
//                 <ConfigProvider
//                   theme={{
//                     components: {
//                       Avatar: {
//                         groupOverlapping: -12,
//                       },
//                     },
//                   }}
//                 >
//                   <Avatar.Group size={46}>
//                     <Avatar src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNvZCqz4-PBWDi5iG5yJ7LHJKD8HtCskVg1A&s" />
//                     <Avatar src="https://img.cand.com.vn/resize/800x800/NewFiles/Images/2022/06/21/image_6487327-1655781685213.JPG" />
//                     <Avatar src="https://gcs.tripi.vn/public-tripi/tripi-feed/img/473769Wrn/son-tung-m-tp-59477.jpg" />
//                     <Avatar src="https://vnn-imgs-f.vgcloud.vn/2021/08/21/10/10-ngoi-sao-noi-tieng-nhat-trung-quoc-2021-3.jpg?width=260&s=sfkaYXeFk-r4EjTxUscZaw" />
//                     <Avatar src="https://gcs.tripi.vn/public-tripi/tripi-feed/img/473732ZDl/trieu-le-dinh-540132.jpg" />
//                     <Avatar
//                       style={{
//                         backgroundColor: "#f56a00",
//                       }}
//                     >
//                       +N
//                     </Avatar>
//                   </Avatar.Group>
//                 </ConfigProvider>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* </div> */}
//       </div>
//       <div className="ad-data">
//         <div className="data-new-order">
//           <h1>Đơn hàng mới</h1>
//           {newOrderList.map((order) => (
//             <div className="order-wrapper" key={order.id}>
//               <div className="order-item">
//                 <img src={order.imgProduct} alt="order img" />
//               </div>
//               <div className="order-item">
//                 <p>#{order.id}</p>
//                 <p>{order.numProduct} sản phẩm</p>
//                 <p>
//                   <span>{order.orderDate}</span>
//                   &nbsp;&middot;&nbsp;
//                   <span>
//                     {order.totalPrice.toLocaleString("vi-VN", {
//                       style: "currency",
//                       currency: "VND",
//                     })}
//                   </span>
//                 </p>
//               </div>
//               <div className="order-item">
//                 <span>
//                   <LuExternalLink />
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//         <div className="data-orther">
//           <div className="ad-bar-chart">
//             <div className="bar-chart-wrapper">
//               <div className="wrapper-items">
//                 <div className="wrapper-item">
//                   <h2>Thống kê tuần này</h2>
//                   <h1>23.450.000đ</h1>
//                 </div>
//                 <div className="wrapper-item">
//                   <span
//                     className={selectTimeChart === "week" ? "active" : ""}
//                     onClick={() => setSelectTimeChart("week")}
//                   >
//                     Tuần
//                   </span>
//                   <span
//                     className={selectTimeChart === "month" ? "active" : ""}
//                     onClick={() => setSelectTimeChart("month")}
//                   >
//                     Tháng
//                   </span>
//                 </div>
//               </div>
//               <div className="wrapper-items">
//                 <div className="chart-info">
//                   <p>
//                     <span className="bg-[#F7D78E]"></span>Số giao dịch
//                   </p>
//                   <p>
//                     <span className="bg-[#A27B5A]"></span>Doanh thu
//                   </p>
//                 </div>
//                 <div className="chart-select">
//                   <Select
//                     showSearch
//                     optionFilterProp="label"
//                     onChange={(value) => setSelectedItem(value)}
//                     defaultValue={selectedItem}
//                     style={{ width: 300, height: 40 }}
//                     options={[
//                       {
//                         value: "week1",
//                         label: "Week 1",
//                       },
//                       {
//                         value: "week2",
//                         label: "Week 2",
//                       },
//                       {
//                         value: "week3",
//                         label: "Week 3",
//                       },
//                     ]}
//                   />
//                 </div>
//               </div>
//             </div>
//             <BarChartDataSale data={barChartData} />
//           </div>
//           <div className="ad-data-top-selling">
//             <h1>Top sản phẩm bán chạy nhất</h1>
//             <div className="top-sell-list">
//               {topSellProduct.map((product) => (
//                 <div className="top-sell-item" key={product.id}>
//                   <img src={product.productImg} alt="product img" />
//                   <h2>{product.productName}</h2>
//                   <span>
//                     <FiInbox />
//                     <p>{product.quantity}kg</p>
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// const BarChartDataSale = ({ data }) => {
//   const formatCurrency = (value) => {
//     return new Intl.NumberFormat("vi-VN").format(value / 1000) + "k";
//   };
//   return (
//     // <ResponsiveContainer width="100%" height="100%">
//     <BarChart
//       width={820}
//       height={360}
//       data={data}
//       margin={{
//         top: 5,
//         right: 30,
//         left: 0,
//         bottom: 5,
//       }}
//     >
//       <CartesianGrid strokeDasharray="3 3" />
//       <XAxis dataKey="name" />
//       {/* <YAxis /> */}
//       {/* Trục Y cho Doanh thu */}
//       <YAxis yAxisId="left" orientation="left" />

//       {/* Trục Y riêng cho Số giao dịch */}
//       <YAxis
//         yAxisId="right"
//         orientation="right"
//         tickFormatter={(value) => (value === 0 ? "0" : formatCurrency(value))}
//       />
//       {/* <ChartTooltip formatter={formatCurrency} /> */}
//       <ChartTooltip
//         formatter={(value, name) =>
//           name === "Doanh thu" ? formatCurrency(value) : value
//         }
//       />
//       {/* <Legend /> */}
//       <Bar
//         yAxisId="left"
//         dataKey="Số giao dịch"
//         fill="#F7D78E"
//         activeBar={<Rectangle fill="#F7D78E" stroke="#F7D78E" />}
//       />
//       <Bar
//         yAxisId="right"
//         dataKey="Doanh thu"
//         fill="#A27B5A"
//         activeBar={<Rectangle fill="#A27B5A" stroke="#A27B5A" />}
//       />
//     </BarChart>
//     // </ResponsiveContainer>
//   );
// };

// const PieChartDataCustom = () => {
//   const data = [
//     { name: "Custom bao bì", value: 400 },
//     { name: "Bao bì mặc định", value: 300 },
//     // { name: "Group C", value: 300 },
//     // { name: "Group D", value: 200 },
//   ];

//   const COLORS = [
//     "#F7D78E",
//     "#A27B5A",
//     "#0088FE",
//     "#00C49F",
//     "#FFBB28",
//     "#FF8042",
//   ];

//   const RADIAN = Math.PI / 180;
//   const renderCustomizedLabel = (props) => {
//     const { cx, cy, midAngle, innerRadius, outerRadius, percent, index } =
//       props;
//     const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
//     const x = cx + radius * Math.cos(-midAngle * RADIAN);
//     const y = cy + radius * Math.sin(-midAngle * RADIAN);

//     return (
//       <text
//         x={x}
//         y={y}
//         fill="white"
//         textAnchor={x > cx ? "start" : "end"}
//         dominantBaseline="central"
//       >
//         {`${(percent * 100).toFixed(0)}%`}
//       </text>
//     );
//   };
//   return (
//     <PieChart
//       width={370}
//       height={250}
//       // style={{BackgroundColor}}
//     >
//       <Legend />
//       <Pie
//         data={data}
//         cx={180}
//         cy={100}
//         labelLine={false}
//         label={renderCustomizedLabel}
//         outerRadius={95}
//         fill="#8884d8"
//         dataKey="value"
//       >
//         {data.map((entry, index) => (
//           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//         ))}
//       </Pie>
//     </PieChart>
//   );
// };

// export default AdminDashboard;

import { useState, useEffect } from "react";
import "./AdminDashboard.scss";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  Rectangle,
  Tooltip as ChartTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { LiaFileInvoiceDollarSolid, LiaMoneyBillSolid } from "react-icons/lia";
import { BsBoxSeam } from "react-icons/bs";
import { Avatar, ConfigProvider, Select } from "antd";
// import { LuExternalLink } from "react-icons/lu";
import { FiInbox } from "react-icons/fi";
import axios from "axios";

function AdminDashboard() {
  const [newOrderList, setNewOrderList] = useState([]);
  const [packageStatistics, setPackageStatistics] = useState(null);
  const [totalSoldOrders, setTotalSoldOrders] = useState(0);
  const [totalSoldProducts, setTotalSoldProducts] = useState(0);
  const [topSellProduct, setTopSellProduct] = useState([]);
  const [monthlyStatistics, setMonthlyStatistics] = useState([]);
  const [selectedItem, setSelectedItem] = useState("3");
  // const [selectTimeChart, setSelectTimeChart] = useState("month");

  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJJZCI6IjE0NjhlZDY5LWE3NjAtNDZjZC05ODUwLWE2YjBhZWUyNDMzMiIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWVpZGVudGlmaWVyIjoiMTQ2OGVkNjktYTc2MC00NmNkLTk4NTAtYTZiMGFlZTI0MzMyIiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoiY3VzdG9tZXIiLCJqdGkiOiJmMjQ1MjdmNC1hNGJjLTQxMDMtOGMyZi02YmMwMWEwOTQyYjAiLCJleHAiOjE3NDU0ODcyMTksImlzcyI6IkNvZmZlU2hvcF9CRV9sb2NhbGhvc3QiLCJhdWQiOiJDb2ZmZVNob3BfQkVfbG9jYWxob3N0In0.T22rdgG9bd0ImszNYWJ9lXSr5edpFWVVrdpE7oEroVg";

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch new orders
        const newOrdersResponse = await axios.get(
          "https://guyouapiservices20250320132433.azurewebsites.net/api/dashboard/nearby",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setNewOrderList(newOrdersResponse.data);

        // Fetch packaging statistics
        const packagingResponse = await axios.get(
          "https://guyouapiservices20250320132433.azurewebsites.net/api/dashboard/packaging-statistics",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setPackageStatistics(packagingResponse.data);

        // Fetch total sold orders
        const totalOrdersResponse = await axios.get(
          "https://guyouapiservices20250320132433.azurewebsites.net/api/dashboard/total-sold-order",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setTotalSoldOrders(totalOrdersResponse.data);

        // Fetch total sold products
        const totalProductsResponse = await axios.get(
          "https://guyouapiservices20250320132433.azurewebsites.net/api/dashboard/total-sold-product",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setTotalSoldProducts(totalProductsResponse.data);

        // Fetch top hot sales products
        const topProductsResponse = await axios.get(
          "https://guyouapiservices20250320132433.azurewebsites.net/api/dashboard/top-hot-sales-product",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setTopSellProduct(topProductsResponse.data);

        // Fetch monthly statistics
        const monthlyStatsResponse = await axios.get(
          "https://guyouapiservices20250320132433.azurewebsites.net/api/dashboard/statistics?month=3",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setMonthlyStatistics(monthlyStatsResponse.data.data);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchDashboardData();
  }, []);

  const TotalRevenue = monthlyStatistics
    .reduce((total, day) => total + day.totalProfit, 0)
    .toLocaleString("vi-VN", { style: "currency", currency: "VND" });

  const processedBarChartData = monthlyStatistics
    .map((day) => ({
      name: day.day.toString().padStart(2, "0"),
      "Số giao dịch": day.totalOrders,
      "Doanh thu": day.totalProfit,
    }))
    .filter((item) => item["Số giao dịch"] > 0 || item["Doanh thu"] > 0);

  return (
    <div className="ad-container">
      <div className="ad-data">
        <div className="data-items">
          <h3 className="text-gray-500 font-semibold text-lg">
            Lựa chọn custom bao bì
          </h3>
          <PieChartDataCustom data={packageStatistics} />
        </div>
        <div className="data-items">
          <div className="data-item" style={{ backgroundColor: "#D3F7ED" }}>
            <h3>Tổng đơn hàng</h3>
            <div className="item-info">
              <h1>{totalSoldOrders}</h1>
              <div className="item-icon bg-[#20D6A5]">
                <LiaFileInvoiceDollarSolid />
              </div>
            </div>
          </div>
          <div className="data-item" style={{ backgroundColor: "#D0EBFF" }}>
            <h3>Tổng doanh thu</h3>
            <div className="item-info">
              <h1>{TotalRevenue}</h1>
              <div className="item-icon bg-[#119AFB]">
                <LiaMoneyBillSolid />
              </div>
            </div>
          </div>
        </div>

        <div className="data-items">
          <div className="data-item" style={{ backgroundColor: "#FEEECD" }}>
            <h3>Tổng số sản phẩm bán ra</h3>
            <div className="item-info">
              <h1>{totalSoldProducts}</h1>
              <div className="item-icon bg-[#FEAA09]">
                <BsBoxSeam />
              </div>
            </div>
          </div>
          <div
            className="data-item last-data-item"
            style={{ backgroundColor: "#3F4F4F" }}
          >
            <h3>Tổng khách hàng</h3>
            <div className="item-info">
              <h1>{newOrderList.length}</h1>
              <div className="item-icon">
                <ConfigProvider
                  theme={{
                    components: {
                      Avatar: {
                        groupOverlapping: -12,
                      },
                    },
                  }}
                >
                  <Avatar.Group size={46}>
                    <Avatar src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNvZCqz4-PBWDi5iG5yJ7LHJKD8HtCskVg1A&s" />
                    <Avatar src="https://img.cand.com.vn/resize/800x800/NewFiles/Images/2022/06/21/image_6487327-1655781685213.JPG" />
                    <Avatar src="https://gcs.tripi.vn/public-tripi/tripi-feed/img/473769Wrn/son-tung-m-tp-59477.jpg" />
                    <Avatar src="https://vnn-imgs-f.vgcloud.vn/2021/08/21/10/10-ngoi-sao-noi-tieng-nhat-trung-quoc-2021-3.jpg?width=260&s=sfkaYXeFk-r4EjTxUscZaw" />
                    <Avatar src="https://gcs.tripi.vn/public-tripi/tripi-feed/img/473732ZDl/trieu-le-dinh-540132.jpg" />
                    <Avatar
                      style={{
                        backgroundColor: "#f56a00",
                      }}
                    >
                      +N
                    </Avatar>
                  </Avatar.Group>
                </ConfigProvider>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="ad-data">
        <div className="data-new-order">
          <h1>Đơn hàng mới</h1>
          {newOrderList.map((order) => (
            <div className="order-wrapper" key={order.orderId}>
              <div className="order-item">
                <img src="/imgs/coffee3.png" alt="order img" />
              </div>
              <div className="order-item">
                <p>#{order.orderId}</p>
                <p>{order.orderDetails?.length || 0} sản phẩm</p>
                <p>
                  <span>
                    {new Date(order.orderDate).toLocaleDateString("vi-VN")}
                  </span>
                  &nbsp;&middot;&nbsp;
                  <span>
                    {order.totalAmount.toLocaleString("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    })}
                  </span>
                </p>
              </div>
              <div className="order-item">
                {/* <span>
                  <LuExternalLink />
                </span> */}
              </div>
            </div>
          ))}
        </div>
        <div className="data-orther">
          <div className="ad-bar-chart">
            <div className="bar-chart-wrapper">
              <div className="wrapper-items">
                <div className="wrapper-item">
                  <h2>Thống kê tháng này</h2>
                  <h1>{TotalRevenue}</h1>
                </div>
                {/* <div className="wrapper-item">
                  <span
                    className={selectTimeChart === "week" ? "active" : ""}
                    onClick={() => setSelectTimeChart("week")}
                  >
                    Tuần
                  </span>
                  <span
                    className={selectTimeChart === "month" ? "active" : ""}
                    onClick={() => setSelectTimeChart("month")}
                  >
                    Tháng
                  </span>
                </div> */}
              </div>
              <div className="wrapper-items">
                <div className="chart-info">
                  <p>
                    <span className="bg-[#F7D78E]"></span>Số giao dịch
                  </p>
                  <p>
                    <span className="bg-[#A27B5A]"></span>Doanh thu
                  </p>
                </div>
                <div className="chart-select">
                  <Select
                    showSearch
                    optionFilterProp="label"
                    onChange={(value) => setSelectedItem(value)}
                    defaultValue={selectedItem}
                    style={{ width: 300, height: 40 }}
                    options={[
                      {
                        value: "3",
                        label: "Tháng 3",
                      },
                    ]}
                  />
                </div>
              </div>
            </div>
            <BarChartDataSale data={processedBarChartData} />
          </div>
          <div className="ad-data-top-selling">
            <h1>Top sản phẩm bán chạy nhất</h1>
            <div className="top-sell-list">
              {topSellProduct.map((product) => (
                <div className="top-sell-item" key={product.coffeeMixId}>
                  <img src={product.imagePath} alt="product img" />
                  <h2>{product.name}</h2>
                  {/* <span>
                    <FiInbox />
                    <p>{product.totalSales}kg</p>
                  </span> */}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const BarChartDataSale = ({ data }) => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("vi-VN").format(value / 1000) + "k";
  };
  return (
    <BarChart
      width={820}
      height={360}
      data={data}
      margin={{
        top: 5,
        right: 30,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis yAxisId="left" orientation="left" />
      <YAxis
        yAxisId="right"
        orientation="right"
        tickFormatter={(value) => (value === 0 ? "0" : formatCurrency(value))}
      />
      <ChartTooltip
        formatter={(value, name) =>
          name === "Doanh thu" ? formatCurrency(value) : value
        }
      />
      <Bar
        yAxisId="left"
        dataKey="Số giao dịch"
        fill="#F7D78E"
        activeBar={<Rectangle fill="#F7D78E" stroke="#F7D78E" />}
      />
      <Bar
        yAxisId="right"
        dataKey="Doanh thu"
        fill="#A27B5A"
        activeBar={<Rectangle fill="#A27B5A" stroke="#A27B5A" />}
      />
    </BarChart>
  );
};

const PieChartDataCustom = ({ data }) => {
  if (!data) return null;

  const pieData = [
    { name: "Custom bao bì", value: data.totalPackagingSold },
    { name: "Bao bì mặc định", value: data.totalDefaultPackagingSold },
  ];

  const COLORS = ["#F7D78E", "#A27B5A"];

  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = (props) => {
    const { cx, cy, midAngle, innerRadius, outerRadius, percent, index } =
      props;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <PieChart width={370} height={250}>
      <Legend />
      <Pie
        data={pieData}
        cx={180}
        cy={100}
        labelLine={false}
        label={renderCustomizedLabel}
        outerRadius={95}
        fill="#8884d8"
        dataKey="value"
      >
        {pieData.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
    </PieChart>
  );
};

export default AdminDashboard;

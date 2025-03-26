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
import axios from "axios";
import { api } from "@/untils/config";
import Cookies from "js-cookie";

function AdminDashboard() {
  const [newOrderList, setNewOrderList] = useState([]);
  const [packageStatistics, setPackageStatistics] = useState(null);
  const [totalSoldOrders, setTotalSoldOrders] = useState(0);
  const [totalSoldProducts, setTotalSoldProducts] = useState(0);
  const [topSellProduct, setTopSellProduct] = useState([]);
  const [monthlyStatistics, setMonthlyStatistics] = useState([]);
  const [selectedItem, setSelectedItem] = useState("3");
  const [totalCustomer, setTotalCustomer] = useState(0);
  // const [selectTimeChart, setSelectTimeChart] = useState("month");

  const user = JSON.parse(Cookies.get("userData"));
  const token = user.verificationToken;

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const totalCustomerResponse = await api.get(
          "/api/dashboard/total-customer",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setTotalCustomer(totalCustomerResponse.data);

        // Fetch new orders
        const newOrdersResponse = await api.get("/api/dashboard/nearby", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setNewOrderList(newOrdersResponse.data);

        // Fetch packaging statistics
        const packagingResponse = await api.get(
          "/api/dashboard/packaging-statistics",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setPackageStatistics(packagingResponse.data);

        // Fetch total sold orders
        const totalOrdersResponse = await api.get(
          "/api/dashboard/total-sold-order",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setTotalSoldOrders(totalOrdersResponse.data);

        // Fetch total sold products
        const totalProductsResponse = await api.get(
          "/api/dashboard/total-sold-product",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setTotalSoldProducts(totalProductsResponse.data);

        // Fetch top hot sales products
        const topProductsResponse = await api.get(
          "/api/dashboard/top-hot-sales-product",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setTopSellProduct(topProductsResponse.data);

        // Fetch monthly statistics
        const monthlyStatsResponse = await api.get(
          "/api/dashboard/statistics?month=3",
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
              <h1>{totalCustomer}</h1>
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

import { Outlet } from "react-router-dom";
import "./CustomerLayout.scss";

function CustomerLayout() {
  return (
    <div className="customer-layout-container">
      <div className="sidebar">sidebar</div>
      <div className="wrapper">
        <Outlet />
      </div>
    </div>
  );
}

export default CustomerLayout;

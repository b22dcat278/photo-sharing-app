import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation, useParams } from "react-router-dom";
import models from "../../modelData/models";  // import dữ liệu mẫu
import "./styles.css";

/**
 * TopBar component hiển thị thanh tiêu đề
 * - Bên trái: tên sinh viên
 * - Bên phải: thông tin ngữ cảnh (user list / user detail / photos)
 */
function TopBar() {
  const location = useLocation();  // lấy đường dẫn hiện tại
  const { userId } = useParams();  // lấy userId từ URL nếu có
  let rightText = "";               // nội dung hiển thị bên phải

  // Xác định context dựa vào route hiện tại
  if (location.pathname === "/users") {
    rightText = "User List";
  } else if (location.pathname.startsWith("/users/") && !location.pathname.includes("/photos")) {
    const user = models.userModel(userId);
    if (user) rightText = `${user.first_name} ${user.last_name}`;
  } else if (location.pathname.startsWith("/photos/")) {
    const user = models.userModel(userId);
    if (user) rightText = `Photos of ${user.first_name} ${user.last_name}`;
  }

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar style={{ display: "flex", justifyContent: "space-between" }}>
        {/* BÊN TRÁI: tên bạn */}
        <Typography variant="h6" color="inherit">
          DoHongThai - B22DCAT278 
        </Typography>

        {/* BÊN PHẢI: nội dung theo ngữ cảnh */}
        <Typography variant="h6" color="inherit">
          {rightText}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;

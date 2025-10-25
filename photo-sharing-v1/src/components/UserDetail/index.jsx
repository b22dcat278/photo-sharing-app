import React from "react";
import { Typography } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import models from "../../modelData/models"; // import dữ liệu mẫu
import "./styles.css";

/**
 * UserDetail component: hiển thị thông tin chi tiết của người dùng
 */
function UserDetail() {
  const { userId } = useParams();             // Lấy userId từ URL
  const user = models.userModel(userId);      // Lấy thông tin user từ dữ liệu mẫu

  if (!user) {
    return <Typography variant="body1">User not found.</Typography>;
  }

  return (
    <div className="user-detail-container">
      <Typography variant="h5">
        {user.first_name} {user.last_name}
      </Typography>

      <Typography variant="body1">
        <strong>Location:</strong> {user.location}
      </Typography>

      <Typography variant="body1">
        <strong>Occupation:</strong> {user.occupation}
      </Typography>

      <Typography variant="body1">
        <strong>Description:</strong> {user.description}
      </Typography>

      <Typography variant="body1" sx={{ marginTop: "10px" }}>
        <Link to={`/photos/${user._id}`}>
          View Photos of {user.first_name} {user.last_name}
        </Link>
      </Typography>
    </div>
  );
}

export default UserDetail;

import React from "react";
import { Divider, List, ListItem, ListItemButton, ListItemText, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import models from "../../modelData/models";
import "./styles.css";

/**
 * UserList component: hiển thị danh sách tất cả người dùng
 */
function UserList() {
  const users = models.userListModel();

  return (
    <div className="user-list-container">
      <Typography variant="h6" sx={{ marginBottom: "10px" }}>
        Users
      </Typography>

      <List component="nav">
        {users.map((user, index) => (
          <React.Fragment key={user._id}>
            <ListItem disablePadding>
              {/* ListItemButton để click vào chuyển hướng */}
              <ListItemButton component={Link} to={`/users/${user._id}`}>
                <ListItemText primary={`${user.first_name} ${user.last_name}`} />
              </ListItemButton>
            </ListItem>
            {index < users.length - 1 && <Divider />} {/* Divider giữa các user */}
          </React.Fragment>
        ))}
      </List>
    </div>
  );
}

export default UserList;

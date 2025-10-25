import React from "react";
import { Typography } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import models from "../../modelData/models";

// Import tất cả ảnh trong src/images
const importAll = (r) => {
  let images = {};
  r.keys().forEach((item) => {
    images[item.replace("./", "")] = r(item);
  });
  return images;
};
const images = importAll(require.context("../../images", false, /\.(png|jpe?g|svg)$/));

function UserPhotos() {
  const { userId } = useParams();
  const user = models.userModel(userId);
  const photos = models.photoOfUserModel(userId) || [];

  return (
    <div>
      <Typography variant="h6">
        Photos of {user ? `${user.first_name} ${user.last_name}` : `User ${userId}`}
      </Typography>
      {photos.length === 0 && <Typography>No photos found.</Typography>}
      {photos.map((photo) => (
        <div key={photo._id} style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "10px" }}>
          <img
            src={images[photo.file_name]}
            alt={`Photo ${photo._id}`}
            style={{ maxWidth: "100%", borderRadius: "8px" }}
          />
          <Typography variant="body2">
            Created at: {new Date(photo.date_time).toLocaleString()}
          </Typography>
          {(photo.comments || []).map((comment) => (
            <Typography variant="body2" key={comment._id}>
              {new Date(comment.date_time).toLocaleString()} -{" "}
              <Link to={`/users/${comment.user._id}`}>
                {comment.user.first_name} {comment.user.last_name}
              </Link>
              : {comment.comment}
            </Typography>
          ))}
        </div>
      ))}
    </div>
  );
}

export default UserPhotos;

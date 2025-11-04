import React from "react";
import { Box, Card, CardContent, CardHeader, CardMedia, Divider, Typography, Link as MUILink, Grid } from "@mui/material";
import models from "../../modelData/models";

import "./styles.css";
import {Link, useParams} from "react-router-dom";

/**
 * Define UserPhotos, a React component of Project 4.
 */
const formatTime = (s) => {
  if (!s) return "";
  const d = new Date(String(s)); // tránh lỗi Safari
  return isNaN(d.getTime())
    ? String(s)
    : d.toLocaleString("en-EN", {
        hour12: false,
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit"
      });
};

function UserPhotos () {
    const { userId } = useParams();
    const photos = models.photoOfUserModel(userId) || [];
    const user = models.userModel(userId);
    return (
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Typography variant="h4">
            Photos of {user.first_name} {user.last_name}
          </Typography>
        </Grid>
        {photos.map((photo) => (
          <Grid item xs={12} key={photo._id}>
            <Card>
              <CardHeader title={formatTime(`${photo.date_time}`)}/>
              <CardMedia component='img' image={`/images/${photo.file_name}`} alt={`${photo.file_name}`} sx={{ width: 'auto', height: 'auto', maxWidth: '100%', display: 'block', mx: 'auto' }}/>
              <CardContent sx={{paddingBottom: '0'}}>
                <Divider />
              </CardContent>
              {photo.comments && photo.comments.length > 0 ? (
                <Box>
                  {photo.comments.map((comment) => (
                    <CardContent key={comment._id}>
                      <Typography variant="body2">{formatTime(`${comment.date_time}`)}</Typography>
                      <MUILink component={Link} to={`/users/${comment.user._id}`} underline="hover">{comment.user.first_name} {comment.user.last_name}</MUILink>
                      <Typography variant="body2">{comment.comment}</Typography>
                    </CardContent>
                  ))}
                </Box>
              ) : (
                <CardContent>
                  <Typography variant="body2">No comments.</Typography>
                </CardContent>
              )}
            </Card>
          </Grid>
        ))}
      </Grid>
    );
}

export default UserPhotos;

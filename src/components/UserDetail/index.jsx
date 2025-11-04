import React from "react";
import {Divider, Link as MUILink, Typography} from "@mui/material";
import { Link } from "react-router-dom";

import "./styles.css";
import {useParams} from "react-router-dom";
import models from "../../modelData/models";

/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
    const userURL = useParams();
    const user = models.userModel(userURL.userId);
    return (
        <>
          <Typography variant="h4">{`${user.first_name} ${user.last_name}`}</Typography>
          <Typography variant="body1">Location: {user.location}</Typography>
          <Typography variant="body1">Occupation: {user.occupation}</Typography>
          <Typography variant="body1">Description: {user.description}</Typography>
          <Divider />
          <MUILink component={Link} to={`/photos/${user._id}`} underline="hover">Photos of {user.first_name} {user.last_name}</MUILink>
        </>
    );
}

export default UserDetail;

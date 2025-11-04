import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import models from "../../modelData/models";

import "./styles.css";
import { useMatch } from "react-router-dom";

/**
 * Define TopBar, a React component of Project 4.
 */
function TopBar () {
    const matchUser = useMatch("/users/:userId");
    const matchPhotos = useMatch("/photos/:userId");

    let topRight = ""
    
    if(matchUser) {
      const { userId } = matchUser.params;
      const user = models.userModel(userId);
      if(user) topRight = user.first_name;
    } else if(matchPhotos) {
      const { userId } = matchPhotos.params;
      const user = models.userModel(userId);
      if(user) topRight = `Photos of ${user.first_name}`;
    }

    return (
      <AppBar className="topbar-appBar" position="absolute">
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h5" color="inherit">
            Nguyen Duc Hai
          </Typography>
          <Typography variant="h6" color="inherit">{topRight}</Typography>
        </Toolbar>
      </AppBar>
    );
}

export default TopBar;

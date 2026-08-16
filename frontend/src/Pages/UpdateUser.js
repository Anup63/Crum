import React, { Component } from "react";
import CrudServices from "../Services/CrudServices";

import {
  Button,
  TextField,
  MenuItem,
  Switch,
  FormControlLabel
} from "@mui/material";

const crud = new CrudServices();

export default class UpdateUser extends Component {

  constructor() {

    super();

    this.state = {

      userId: localStorage.getItem("userId"),

      username: localStorage.getItem("username"),

      fullName: localStorage.getItem("fullName"),

      email: localStorage.getItem("email"),

      role: localStorage.getItem("role"),

      isActive: localStorage.getItem("isActive") === "true"

    };

  }

  handleChange = (e) => {

    this.setState({

      [e.target.name]: e.target.value

    });

  };

  handleSwitch = (e) => {

    this.setState({

      isActive: e.target.checked

    });

  };

  handleUpdate = () => {

    const data = {

      UserId: Number(this.state.userId),

      Username: this.state.username,

      FullName: this.state.fullName,

      Email: this.state.email,

      Role: this.state.role,

      IsActive: this.state.isActive

    };

    crud.UpdateRecord(data)

      .then(() => {

        alert("User Updated Successfully");

        window.location.href = "/users";

      })

      .catch((error) => {

        console.log(error);

        alert("Update Failed");

      });

  };

  render() {

    return (

      <div>

        <h1>Update User</h1>

        <TextField
          fullWidth
          label="Username"
          name="username"
          value={this.state.username}
          onChange={this.handleChange}
        />

        <br /><br />

        <TextField
          fullWidth
          label="Full Name"
          name="fullName"
          value={this.state.fullName}
          onChange={this.handleChange}
        />

        <br /><br />

        <TextField
          fullWidth
          label="Email"
          name="email"
          value={this.state.email}
          onChange={this.handleChange}
        />

        <br /><br />

        <TextField
          select
          fullWidth
          label="Role"
          name="role"
          value={this.state.role}
          onChange={this.handleChange}
        >
          <MenuItem value="Admin">Admin</MenuItem>
          <MenuItem value="Manager">Manager</MenuItem>
          <MenuItem value="User">User</MenuItem>
        </TextField>

        <br /><br />

        <FormControlLabel
          control={
            <Switch
              checked={this.state.isActive}
              onChange={this.handleSwitch}
            />
          }
          label="Active User"
        />

        <br /><br />

        <Button
          variant="contained"
          onClick={this.handleUpdate}
        >
          Update User
        </Button>

      </div>

    );

  }

}
import React, { Component } from 'react';
import CrudServices from '../Services/CrudServices';

import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

const crud = new CrudServices();

export default class CreateUser extends Component {

  constructor() {
    super();

   this.state = {
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "User",
    isActive: true
};
  }

  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value
    });
  };

  handleSave = () => {

    const data = {

        FullName: this.state.fullName,

        Username: this.state.username,

        Email: this.state.email,

        Password: this.state.password,

        ConfirmPassword: this.state.confirmPassword,

        Role: this.state.role,

        IsActive: this.state.isActive

    };

    crud.CreateRecord(data)

        .then((response) => {

            alert(response.data.message);

            window.location.href = "/users";

        })

        .catch((error) => {

            console.log(error);

            alert("Failed to Create User");

        });

};
  render() {

    return (
      <div>

        <h1>Create User</h1>

        <TextField
label="Full Name"
name="fullName"
value={this.state.fullName}
onChange={this.handleChange}
fullWidth
/>

<br /><br />

<TextField
label="Username"
name="username"
value={this.state.username}
onChange={this.handleChange}
fullWidth
/>

<br /><br />

<TextField
label="Email"
name="email"
value={this.state.email}
onChange={this.handleChange}
fullWidth
/>

<br /><br />

<TextField
label="Password"
type="password"
name="password"
value={this.state.password}
onChange={this.handleChange}
fullWidth
/>

<br /><br />

<TextField
label="Confirm Password"
type="password"
name="confirmPassword"
value={this.state.confirmPassword}
onChange={this.handleChange}
fullWidth
/>

<br /><br />

<select
name="role"
value={this.state.role}
onChange={this.handleChange}
style={{
    width: "100%",
    height: "56px",
    fontSize: "16px"
}}
>
    <option value="User">User</option>
    <option value="Manager">Manager</option>
    <option value="Admin">Admin</option>
</select>

<br /><br />

<label>

<input
type="checkbox"
name="isActive"
checked={this.state.isActive}
onChange={(e)=>this.setState({isActive:e.target.checked})}
/>

&nbsp;Active User

</label>

<br /><br />

<Button
variant="contained"
onClick={this.handleSave}
>
Create User
</Button>

      </div>
    );
  }
}
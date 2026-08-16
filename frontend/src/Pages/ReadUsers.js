import React, { Component } from "react";
import CrudServices from "../Services/CrudServices";

import "./ReadUsers.scss";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const crud = new CrudServices();

class ReadUsers extends Component {

  constructor(props) {

    super(props);

    this.state = {

      users: [],

      role: localStorage.getItem("role"),

      username: localStorage.getItem("username")

    };

  }

  componentDidMount() {

    this.getUsers();

  }

  getUsers = async () => {

    try {

      const response = await crud.GetRecord();

      console.log(response.data);

      this.setState({

        users: response.data.readRecordData || []

      });

    }
    catch (error) {

      console.log(error);

    }

  };

  handleAddUser = () => {

    window.location.href = "/create";

  };

  handleEdit = (user) => {

    localStorage.setItem("userId", user.userId);
    localStorage.setItem("username", user.username);
    localStorage.setItem("fullName", user.fullName);
    localStorage.setItem("email", user.email);
    localStorage.setItem("role", user.role);
    localStorage.setItem("isActive", user.isActive);

    window.location.href = "/update";

  };

  handleDelete = async (userId) => {

    if (!window.confirm("Are you sure you want to delete this user?")) {

      return;

    }

    try {

      const response = await crud.DeleteRecord(userId);

      console.log(response.data);

      if (response.data.isSuccess) {

        alert("User Deleted Successfully");

        this.getUsers();

      }
      else {

        alert(response.data.message);

      }

    }
    catch (error) {

      console.log(error);

      alert("Delete Failed");

    }

  };

  handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("username");

    window.location.href = "/";

  };

  render() {

    return (

      <div className="user-container">

        <div className="header-section">

          <div>

            <h1 className="title">User Management</h1>

            <h3>Welcome {this.state.username}</h3>

            <h4>Role : {this.state.role}</h4>

          </div>

          <div>

            {

              this.state.role === "Admin" && (

                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={this.handleAddUser}
                >
                  Add User
                </Button>

              )

            }

            &nbsp;&nbsp;

            <Button
              variant="contained"
              color="error"
              onClick={this.handleLogout}
            >
              Logout
            </Button>

          </div>

        </div>

        <TableContainer component={Paper} className="table-container">

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><b>ID</b></TableCell>

                <TableCell><b>Username</b></TableCell>

                <TableCell><b>Full Name</b></TableCell>

                <TableCell><b>Email</b></TableCell>

                <TableCell><b>Role</b></TableCell>

                <TableCell><b>Status</b></TableCell>

                <TableCell><b>Actions</b></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {

                this.state.users.length > 0 ?

                  this.state.users.map((user) => (

                    <TableRow key={user.userId}>

                      <TableCell>{user.userId}</TableCell>

                      <TableCell>{user.username}</TableCell>

                      <TableCell>{user.fullName}</TableCell>

                      <TableCell>{user.email}</TableCell>

                      <TableCell>{user.role}</TableCell>

                      <TableCell>

                        {

                          user.isActive

                            ?

                            "Active"

                            :

                            "Inactive"

                        }

                      </TableCell>

                      <TableCell>

                        {

                          this.state.role === "Admin" &&

                          <Button
                            variant="outlined"
                            startIcon={<EditIcon />}
                            onClick={() => this.handleEdit(user)}
                          >
                            Edit
                          </Button>

                        }

                        &nbsp;

                        {

                          this.state.role === "Admin" &&

                          <Button
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteIcon />}
                            onClick={() => this.handleDelete(user.userId)}
                          >
                            Delete
                          </Button>

                        }

                      </TableCell>

                    </TableRow>

                  ))

                  :

                  <TableRow>

                    <TableCell
                      colSpan={7}
                      align="center"
                    >
                      No Users Found
                    </TableCell>

                  </TableRow>

              }

            </TableBody>

          </Table>

        </TableContainer>

      </div>

    );

  }

}

export default ReadUsers;
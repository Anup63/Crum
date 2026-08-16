import React, { Component } from "react";
import CrudServices from "../Services/CrudServices";
import "./ChangePassword.scss";

const crud = new CrudServices();

export default class ChangePassword extends Component {

    constructor(props) {
        super(props);

        this.state = {
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""
        };
    }

    handleChange = (e) => {
        this.setState({
            [e.target.name]: e.target.value
        });
    };

    handleSubmit = async () => {

        if (this.state.currentPassword === "") {
            alert("Please enter Current Password.");
            return;
        }

        if (this.state.newPassword === "") {
            alert("Please enter New Password.");
            return;
        }

        if (this.state.confirmPassword === "") {
            alert("Please enter Confirm Password.");
            return;
        }

        if (this.state.newPassword !== this.state.confirmPassword) {
            alert("New Password and Confirm Password do not match.");
            return;
        }

        const model = {

            userId: localStorage.getItem("userId"),

            currentPassword: this.state.currentPassword,

            newPassword: this.state.newPassword,

            confirmPassword: this.state.confirmPassword

        };

        try {

            const response = await crud.ChangePassword(model);

            if (response.data.isSuccess) {

                alert("Password Changed Successfully.");

                localStorage.clear();

                window.location.href = "/";
            }
            else {

                alert(response.data.message);

            }

        }
        catch (error) {

            console.log(error);

            alert("Password Change Failed.");

        }

    };

    render() {

        return (

            <div className="change-password-container">

                <h2>Change Password</h2>

                <div className="form-group">

                    <label>Current Password</label>

                    <input
                        type="password"
                        name="currentPassword"
                        placeholder="Enter Current Password"
                        value={this.state.currentPassword}
                        onChange={this.handleChange}
                    />

                </div>

                <div className="form-group">

                    <label>New Password</label>

                    <input
                        type="password"
                        name="newPassword"
                        placeholder="Enter New Password"
                        value={this.state.newPassword}
                        onChange={this.handleChange}
                    />

                </div>

                <div className="form-group">

                    <label>Confirm Password</label>

                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm New Password"
                        value={this.state.confirmPassword}
                        onChange={this.handleChange}
                    />

                </div>

                <button
                    className="btn-change"
                    onClick={this.handleSubmit}
                >
                    Change Password
                </button>

                <div className="note">
                    This is your first login. Please change your temporary password to continue.
                </div>

            </div>

        );
    }
}
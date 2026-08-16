import React, { Component } from "react";
import CrudServices from "../Services/CrudServices";
import "./ForgotPassword.scss";

const crud = new CrudServices();

export default class ForgotPassword extends Component {

    constructor(props) {
        super(props);

        this.state = {
            email: ""
        };
    }

    handleChange = (e) => {
        this.setState({
            email: e.target.value
        });
    };

    handleSubmit = async () => {

        if (this.state.email === "") {
            alert("Please enter Email.");
            return;
        }

        try {

            const response = await crud.ForgotPassword({

                email: this.state.email

            });

            if (response.data.isSuccess) {

                alert(response.data.message);

                window.location.href = "/";

            }
            else {

                alert(response.data.message);

            }

        }
        catch (error) {

            console.log(error);

            alert("Something went wrong.");

        }

    };

    render() {

        return (

            <div className="forgot-password-container">

                <h2>Forgot Password</h2>

                <div className="form-group">

                    <label>Email</label>

                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={this.state.email}
                        onChange={this.handleChange}
                    />

                </div>

                <button
                    className="btn-submit"
                    onClick={this.handleSubmit}
                >
                    Send Reset Link
                </button>

            </div>

        );
    }
}
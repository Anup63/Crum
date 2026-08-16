import React, { Component } from "react";
import AuthServices from "../Services/AuthServices";
import "./Login.scss";

const auth = new AuthServices();

export default class Login extends Component {

    constructor(props) {
        super(props);

        this.state = {
            username: "",
            password: "",
            showForgotPassword: false
        };
    }

    handleChange = (event) => {
        this.setState({
            [event.target.name]: event.target.value
        });
    };

    handleLogin = async () => {

        try {

            const loginData = {
                username: this.state.username,
                password: this.state.password
            };

            const response = await auth.login(loginData);

            console.log(response.data);

            if (response.data.isSuccess) {

                this.setState({
                    showForgotPassword: false
                });

                localStorage.setItem("token", response.data.token);
                localStorage.setItem("role", response.data.role);
                localStorage.setItem("username", response.data.username);
                localStorage.setItem("userId", response.data.userId);

                // First Login
                if (response.data.isFirstLogin) {

                    alert("Please change your password before continuing.");

                    window.location.href = "/change-password";

                    return;
                }

                // Redirect based on Role
                if (response.data.role === "Manager") {

                    window.location.href = "/manager";

                }
                else if (response.data.role === "User") {

                    window.location.href = "/user";

                }
                else {

                    window.location.href = "/users";

                }

            }
            else {

                this.setState({
                    showForgotPassword: true
                });

                alert(response.data.message);

            }

        }
        catch (error) {

            console.log(error);

            this.setState({
                showForgotPassword: true
            });

            alert("Login Failed");

        }

    };

    render() {

        return (

            <div className="login-container">

                <h2>Login</h2>

                <div>

                    <label>Username</label>

                    <br />

                    <input
                        type="text"
                        name="username"
                        value={this.state.username}
                        onChange={this.handleChange}
                        placeholder="Enter Username"
                    />

                </div>

                <br />

                <div>

                    <label>Password</label>

                    <br />

                    <input
                        type="password"
                        name="password"
                        value={this.state.password}
                        onChange={this.handleChange}
                        placeholder="Enter Password"
                    />

                </div>

                <br />

                <button onClick={this.handleLogin}>
                    Login
                </button>

                {
                    this.state.showForgotPassword &&

                    <>
                        <br />
                        <br />

                        <p
                            style={{
                                textAlign: "center",
                                color: "#1976d2",
                                cursor: "pointer",
                                fontWeight: "bold",
                                textDecoration: "underline"
                            }}
                            onClick={() => window.location.href = "/forgot-password"}
                        >
                            Forgot Password?
                        </p>
                    </>
                }

            </div>

        );

    }

}
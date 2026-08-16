import React, { Component } from "react";
import CrudServices from "../Services/CrudServices";
import "./ChangePassword.scss";

const crud = new CrudServices();

export default class ResetPassword extends Component {

    constructor(props) {

        super(props);

        const params = new URLSearchParams(window.location.search);

        this.state = {

            token: params.get("token"),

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

        if (this.state.newPassword !== this.state.confirmPassword) {

            alert("Passwords do not match.");

            return;

        }

        try {

            const response = await crud.ResetPassword({

                token: this.state.token,

                newPassword: this.state.newPassword,

                confirmPassword: this.state.confirmPassword

            });

            if (response.data.isSuccess) {

                alert(response.data.message);

                window.location.href="/";

            }
            else{

                alert(response.data.message);

            }

        }
        catch(error){

            console.log(error);

            alert("Something went wrong.");

        }

    };

    render(){

        return(

<div className="change-password-container">

<h2>Reset Password</h2>

<div className="form-group">

<label>New Password</label>

<input
type="password"
name="newPassword"
onChange={this.handleChange}
/>

</div>

<div className="form-group">

<label>Confirm Password</label>

<input
type="password"
name="confirmPassword"
onChange={this.handleChange}
/>

</div>

<button
className="btn-change"
onClick={this.handleSubmit}
>

Reset Password

</button>

</div>

        );

    }

}
import React, { Component } from "react";
import CrudServices from "../Services/CrudServices";
import "./UpdateTaskStatus.scss";

const crud = new CrudServices();

export default class UpdateTaskStatus extends Component {

    constructor() {

        super();

        const params = new URLSearchParams(window.location.search);

        this.state = {

            taskId: params.get("id"),
            status: "",
            employeeRemarks: ""

        };

    }

    handleChange = (e) => {

        this.setState({

            [e.target.name]: e.target.value

        });

    }

    updateTask = async () => {

        const model = {

            taskId: this.state.taskId,
            status: this.state.status,
            employeeRemarks: this.state.employeeRemarks

        };

        const response = await crud.UpdateTaskStatus(model);

        alert(response.data.message);

        if (response.data.isSuccess) {

            window.location.href="/myTasks";

        }

    }

    render() {

        return (

            <div className="updateTask">

                <h2>Update Task</h2>

                <select
                    name="status"
                    value={this.state.status}
                    onChange={this.handleChange}
                >

                    <option value="">Select Status</option>

                    <option value="In Progress">In Progress</option>

                    <option value="Completed">Completed</option>

                </select>

                <br/><br/>

                <textarea

                    rows="5"

                    name="employeeRemarks"

                    placeholder="Remarks"

                    value={this.state.employeeRemarks}

                    onChange={this.handleChange}

                />

                <br/><br/>

                <button onClick={this.updateTask}>

                    Update

                </button>

            </div>

        );

    }

}
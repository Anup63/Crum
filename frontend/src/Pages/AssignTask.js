import React, { Component } from "react";
import CrudServices from "../Services/CrudServices";
import "./AssignTask.scss";

const crud = new CrudServices();

export default class AssignTask extends Component {

    constructor(props) {
        super(props);

        this.state = {
            assignedTo: "",
            title: "",
            description: "",
            priority: "Medium",
            dueDate: "",
            message: "",
            employees: [],
            excelFile: null
        };
    }

    componentDidMount() {
        this.loadEmployees();
    }

    loadEmployees = async () => {

        try {

            const response = await crud.GetEmployees();

            if (response.data.isSuccess) {

                this.setState({
                    employees: response.data.employeeData
                });

            }

        }
        catch (error) {

            console.log(error);

        }

    };

    handleChange = (e) => {

        this.setState({
            [e.target.name]: e.target.value
        });

    };

    handleFileChange = (e) => {

        this.setState({
            excelFile: e.target.files[0]
        });

    };

    uploadExcel = async () => {

        if (!this.state.excelFile) {

            alert("Please select an Excel file.");

            return;

        }

        try {

            const response =
                await crud.UploadTaskExcel(this.state.excelFile);

            const result = response.data;

            let message =
                `${result.message}\n\n`;

            message +=
                `Total Rows : ${result.totalRows}\n`;

            message +=
                `Imported : ${result.successRows}\n`;

            message +=
                `Failed : ${result.failedRows}\n\n`;

            if (result.errors &&
                result.errors.length > 0) {

                message +=
                    result.errors.join("\n");

            }

            alert(message);

            this.setState({

                excelFile: null

            });

            document.getElementById("excelFile").value = "";

        }
        catch (error) {

            console.log(error);

            alert("Upload Failed");

        }

    };

    assignTask = async () => {

        const model = {

            assignedTo: parseInt(this.state.assignedTo),

            title: this.state.title,

            description: this.state.description,

            priority: this.state.priority,

            dueDate: this.state.dueDate

        };

        try {

            const result =
                await crud.AssignTask(model);

            this.setState({

                message: result.data.message

            });

            if (result.data.isSuccess) {

                this.setState({

                    assignedTo: "",

                    title: "",

                    description: "",

                    priority: "Medium",

                    dueDate: "",

                    message: result.data.message

                });

            }

        }
        catch (error) {

            console.log(error);

            this.setState({

                message: "Failed to assign task."

            });

        }

    };

    render() {

        return (

            <div className="assignTask">

                <div className="assignCard">

                    <h2>Assign Task</h2>

                    <label>Employee</label>

                    <select
                        name="assignedTo"
                        value={this.state.assignedTo}
                        onChange={this.handleChange}
                    >

                        <option value="">Select Employee</option>

                        {

                            this.state.employees.map(employee => (

                                <option
                                    key={employee.userId}
                                    value={employee.userId}
                                >
                                    {employee.fullName}
                                </option>

                            ))

                        }

                    </select>

                    <input
                        type="text"
                        name="title"
                        placeholder="Task Title"
                        value={this.state.title}
                        onChange={this.handleChange}
                    />

                    <textarea
                        name="description"
                        placeholder="Task Description"
                        value={this.state.description}
                        onChange={this.handleChange}
                    />

                    <select
                        name="priority"
                        value={this.state.priority}
                        onChange={this.handleChange}
                    >

                        <option>High</option>

                        <option>Medium</option>

                        <option>Low</option>

                    </select>

                    <input
                        type="datetime-local"
                        name="dueDate"
                        value={this.state.dueDate}
                        onChange={this.handleChange}
                    />

                    <button
                        className="assignBtn"
                        onClick={this.assignTask}
                    >

                        Assign Task

                    </button>

                    {

                        this.state.message &&

                        <h3>

                            {this.state.message}

                        </h3>

                    }

                </div>

                <div className="uploadCard">

                    <h2>Bulk Assign Tasks</h2>

                    <p>

                        Upload an Excel file to assign multiple tasks.

                    </p>

                    <input
                        id="excelFile"
                        type="file"
                        accept=".xlsx,.xls"
                        onChange={this.handleFileChange}
                    />

                    <button
                        className="uploadBtn"
                        onClick={this.uploadExcel}
                    >

                        Upload Excel

                    </button>

                </div>

            </div>

        );

    }

}
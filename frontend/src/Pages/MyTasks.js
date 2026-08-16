import React, { Component } from "react";
import CrudServices from "../Services/CrudServices";
import "./MyTasks.scss";

const crud = new CrudServices();

export default class MyTasks extends Component {

    constructor() {
        super();

        this.state = {
            tasks: []
        };
    }

    componentDidMount() {
        this.loadTasks();
    }

    loadTasks = async () => {
        try {

            const response = await crud.GetMyTasks();

            console.log(response.data);

            if (response.data.isSuccess) {

                this.setState({
                    tasks: response.data.taskData
                });

            }
            else {

                alert(response.data.message);

            }

        }
        catch (error) {

            console.log(error);

        }
    };

    updateStatus = (taskId) => {

        window.location.href = "/updateTaskStatus?id=" + taskId;

    }

    render() {

        return (

            <div className="mytasks">

                <h2>My Tasks</h2>

                <table>

                    <thead>

                        <tr>

                            <th>Title</th>
                            <th>Description</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Due Date</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            this.state.tasks.map(task => (

                                <tr key={task.taskId}>

                                    <td>{task.title}</td>

                                    <td>{task.description}</td>

                                    <td>{task.priority}</td>

                                    <td>{task.status}</td>

                                    <td>{task.dueDate.substring(0,10)}</td>

                                    <td>

                                        <button
                                            onClick={() => this.updateStatus(task.taskId)}
                                        >
                                            Update Status
                                        </button>

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        );

    }

}
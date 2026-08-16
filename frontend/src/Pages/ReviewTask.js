import React, { Component } from "react";
import CrudServices from "../Services/CrudServices";
import "./ReviewTask.scss";

const crud = new CrudServices();

export default class ReviewTask extends Component {

    constructor(props) {
        super(props);

        const taskId =
            window.history.state?.usr?.taskId || "";

        this.state = {
            taskId: taskId,
            rating: "",
            managerRemarks: ""
        };
    }

    handleChange = (event) => {
        this.setState({
            [event.target.name]: event.target.value
        });
    };

    submitReview = async () => {

        if (!this.state.rating) {
            alert("Please select a rating.");
            return;
        }

        if (this.state.managerRemarks.trim() === "") {
            alert("Please enter manager remarks.");
            return;
        }

        const model = {
            taskId: parseInt(this.state.taskId),
            rating: parseInt(this.state.rating),
            managerRemarks: this.state.managerRemarks
        };

        try {

            const response = await crud.ReviewTask(model);

            if (response.data.isSuccess) {

                alert(response.data.message);

                window.location.href = "/completedTasks";

            }
            else {

                alert(response.data.message);

            }

        }
        catch (error) {

            console.log(error);

            alert("Review Failed");

        }

    };

    render() {

        return (

            <div className="review-task">

                <h2>Review Task</h2>

                <p>
                    <b>Task ID :</b> {this.state.taskId}
                </p>

                <label>Rating</label>

                <select
                    name="rating"
                    value={this.state.rating}
                    onChange={this.handleChange}
                >
                    <option value="">Select Rating</option>
                    <option value="1">1 - Poor</option>
                    <option value="2">2 - Fair</option>
                    <option value="3">3 - Good</option>
                    <option value="4">4 - Very Good</option>
                    <option value="5">5 - Excellent</option>
                </select>

                <br /><br />

                <label>Manager Remarks</label>

                <textarea
                    name="managerRemarks"
                    rows="5"
                    placeholder="Enter Remarks"
                    value={this.state.managerRemarks}
                    onChange={this.handleChange}
                />

                <br /><br />

                <button onClick={this.submitReview}>
                    Submit Review
                </button>

            </div>

        );

    }

}
import React from "react";
import { useNavigate } from "react-router-dom";
import "./ManagerDashboard.scss";

export default function ManagerDashboard() {

    const navigate = useNavigate();

    return (

        <div className="manager-dashboard">

            <h1>Manager Dashboard</h1>

            <p>Welcome Sir</p>

            <div className="dashboard-grid">

                <div className="dashboard-card">

                    <h2>Assign Task</h2>

                    <button onClick={() => navigate("/assignTask")}>
                        Open
                    </button>

                </div>

                <div className="dashboard-card">

                    <h2>Completed Tasks</h2>

                    <button onClick={() => navigate("/completedTasks")}>
                        Open
                    </button>

                </div>

                <div className="dashboard-card">

                    <h2>Employee Statistics</h2>

                    <button onClick={() => navigate("/employeeStatistics")}>
                        Open
                    </button>

                </div>
                <div className="dashboard-card">
    <h2>Upload Task Excel</h2>

    <button onClick={() => navigate("/uploadTaskExcel")}>
        Open
    </button>
</div>

                <div className="dashboard-card">

                    <h2>Logout</h2>

                    <button
                        className="logout-btn"
                        onClick={() => {

                            localStorage.clear();
                            navigate("/");

                        }}
                    >
                        Logout
                    </button>

                </div>

            </div>

        </div>

    );

}
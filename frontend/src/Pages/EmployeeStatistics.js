import React, { useState, useEffect } from "react";
import CrudServices from "../Services/CrudServices";
import "./EmployeeStatistics.scss";

import AssignmentIcon from "@mui/icons-material/Assignment";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import InsightsIcon from "@mui/icons-material/Insights";
import TimerIcon from "@mui/icons-material/Timer";
import DownloadIcon from "@mui/icons-material/Download";

const crud = new CrudServices();

export default function EmployeeStatistics() {

    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState("");
    const [stats, setStats] = useState(null);

    useEffect(() => {

        loadEmployees();

    }, []);

    const loadEmployees = async () => {

        try {

            const response = await crud.GetEmployees();

            if (response.data.isSuccess) {

                setEmployees(

                    response.data.employeeData ||

                    response.data.userData ||

                    []

                );

            }

        }

        catch (error) {

            console.log(error);

        }

    };

    const loadEmployeeStats = async (employeeId) => {

        try {

            const response = await crud.GetEmployeeTaskStats({

                employeeId: parseInt(employeeId)

            });

            if (response.data.isSuccess) {

                setStats(response.data.data);

            }

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleEmployeeChange = (e) => {

        const id = e.target.value;

        setSelectedEmployee(id);

        if (id !== "") {

            loadEmployeeStats(id);

        }

        else {

            setStats(null);

        }

    };

    const downloadStatistics = async () => {

        if (selectedEmployee === "") {

            alert("Please select an employee.");

            return;

        }

        try {

            const response =
                await crud.DownloadEmployeeStatistics(selectedEmployee);

            const url =
                window.URL.createObjectURL(
                    new Blob([response.data])
                );

            const link =
                document.createElement("a");

            link.href = url;

            link.download = "EmployeeStatistics.xlsx";

            document.body.appendChild(link);

            link.click();

            link.remove();

        }

        catch {

            alert("Download Failed");

        }

    };

    return (

        <div className="employee-statistics">

            <div className="top-header">

                <h1>Employee Statistics</h1>

                <button
                    className="download-btn"
                    onClick={downloadStatistics}
                >

                    <DownloadIcon />

                    Download Excel

                </button>

            </div>

            <div className="employee-selector">

                <label>Select Employee</label>

                <select

                    value={selectedEmployee}

                    onChange={handleEmployeeChange}

                >

                    <option value="">

                        Select Employee

                    </option>

                    {(employees || []).map(employee => (

                        <option

                            key={employee.userId}

                            value={employee.userId}

                        >

                            {employee.fullName}

                        </option>

                    ))}

                </select>

            </div>

            {

                stats &&

                <div className="stats-grid">

                    <div className="stat-card total-card">

                        <div className="card-header">

                            <AssignmentIcon className="card-icon"/>

                            <span>Total Tasks</span>

                        </div>

                        <h1>{stats.totalTasks}</h1>

                    </div>

                    <div className="stat-card pending-card">

                        <div className="card-header">

                            <PendingActionsIcon className="card-icon"/>

                            <span>Pending</span>

                        </div>

                        <h1>{stats.pendingTasks}</h1>

                    </div>

                    <div className="stat-card progress-card">

                        <div className="card-header">

                            <AutorenewIcon className="card-icon"/>

                            <span>In Progress</span>

                        </div>

                        <h1>{stats.inProgressTasks}</h1>

                    </div>

                    <div className="stat-card completed-card">

                        <div className="card-header">

                            <TaskAltIcon className="card-icon"/>

                            <span>Completed</span>

                        </div>

                        <h1>{stats.completedTasks}</h1>

                    </div>

                    <div className="stat-card rate-card">

                        <div className="card-header">

                            <InsightsIcon className="card-icon"/>

                            <span>Completion %</span>

                        </div>

                        <h1>

                            {

                                stats.totalTasks === 0

                                    ? 0

                                    :

                                    Math.round(

                                        stats.completedTasks /

                                        stats.totalTasks *

                                        100

                                    )

                            }%

                        </h1>

                    </div>

                    <div className="stat-card time-card">

                        <div className="card-header">

                            <TimerIcon className="card-icon"/>

                            <span>Avg Days</span>

                        </div>

                        <h1>

                            {stats.avgCompletionTime} Days

                        </h1>

                    </div>

                </div>

            }

        </div>

    );

}
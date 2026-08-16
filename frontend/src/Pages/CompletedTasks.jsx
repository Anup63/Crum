import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CrudServices from "../Services/CrudServices";
import "./CompletedTasks.scss";

const crud = new CrudServices();

export default function CompletedTasks() {

    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [filteredTasks, setFilteredTasks] = useState([]);

    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState("");

    useEffect(() => {

        loadEmployees();
        loadCompletedTasks();

    }, []);

    const loadEmployees = async () => {

        try {

            const response = await crud.GetEmployees();

            if (response.data.isSuccess) {

                setEmployees(response.data.employeeData || []);

            }

        }
        catch (error) {

            console.log(error);

        }

    };

    const loadCompletedTasks = async () => {

        try {

            const response = await crud.GetCompletedTasks();

            if (response.data.isSuccess) {

                setTasks(response.data.taskData || []);
                setFilteredTasks([]);

            }

        }
        catch (error) {

            console.log(error);

        }

    };

    const handleEmployeeChange = (e) => {

        const employeeName = e.target.value;

        setSelectedEmployee(employeeName);

        if (employeeName === "") {

            setFilteredTasks([]);
            return;

        }

        const data = tasks.filter(task =>
            task.employeeName === employeeName
        );

        setFilteredTasks(data);

    };

    const downloadExcel = async () => {

        try {

            const response =
                await crud.DownloadCompletedTasksExcel();

            const blob = new Blob(
                [response.data],
                {
                    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                }
            );

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;
            link.download = "CompletedTasks.xlsx";

            document.body.appendChild(link);

            link.click();

            link.remove();

            window.URL.revokeObjectURL(url);

        }
        catch (error) {

            console.log(error);

            alert("Download Failed");

        }

    };

    return (

        <div className="completedTasks">

            <div className="topBar">

                <h2>Completed Tasks</h2>

                {/* <button onClick={downloadExcel}>
                    Download Excel
                </button> */}

            </div>

            <select
                value={selectedEmployee}
                onChange={handleEmployeeChange}
            >

                <option value="">
                    Select Employee
                </option>

                {

                    employees.map(employee => (

                        <option
                            key={employee.userId}
                            value={employee.fullName}
                        >

                            {employee.fullName}

                        </option>

                    ))

                }

            </select>

            {

                selectedEmployee !== "" && (

                    <table>

                        <thead>

                            <tr>

                                <th>Employee</th>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Priority</th>
                                <th>Rating</th>
                                <th>Employee Remarks</th>
                                <th>Manager Remarks</th>
                                <th>Completed Date</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                filteredTasks.length > 0 ?

                                    filteredTasks.map(task => (

                                        <tr key={task.taskId}>

                                            <td>{task.employeeName}</td>

                                            <td>{task.title}</td>

                                            <td>{task.description}</td>

                                            <td>{task.priority}</td>

                                            <td>{task.rating}</td>

                                            <td>{task.employeeRemarks}</td>

                                            <td>{task.managerRemarks}</td>

                                            <td>

                                                {

                                                    task.completedDate

                                                        ?

                                                        new Date(task.completedDate).toLocaleDateString()

                                                        :

                                                        "-"

                                                }

                                            </td>

                                            <td>

                                                {

                                                    task.reviewedDate ?

                                                        <span
                                                            style={{
                                                                color: "green",
                                                                fontWeight: "bold"
                                                            }}
                                                        >
                                                            Reviewed ✔
                                                        </span>

                                                        :

                                                        <button
                                                            onClick={() =>
                                                                navigate("/reviewTask", {
                                                                    state: {
                                                                        taskId: task.taskId
                                                                    }
                                                                })
                                                            }
                                                            style={{
                                                                backgroundColor: "#1976d2",
                                                                color: "#fff",
                                                                border: "none",
                                                                padding: "8px 14px",
                                                                borderRadius: "5px",
                                                                cursor: "pointer"
                                                            }}
                                                        >
                                                            Review
                                                        </button>

                                                }

                                            </td>

                                        </tr>

                                    ))

                                    :

                                    <tr>

                                        <td
                                            colSpan="9"
                                            style={{
                                                textAlign: "center",
                                                padding: "20px"
                                            }}
                                        >
                                            No Completed Tasks Found
                                        </td>

                                    </tr>

                            }

                        </tbody>

                    </table>

                )

            }

        </div>

    );

}
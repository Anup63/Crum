import React from "react";
import { useNavigate } from "react-router-dom";
import "./UserDashboard.scss";

export default function UserDashboard(){

    const navigate = useNavigate();

    return(

        <div className="user-dashboard">

            <h1>User Dashboard</h1>

            <p>
                Welcome {localStorage.getItem("username")}
            </p>

            <div className="user-grid">

                <div className="user-card">

                    <h2>My Tasks</h2>

                    <button onClick={()=>navigate("/myTasks")}>
                        Open
                    </button>

                </div>

                <div className="user-card">

                    <h2>Logout</h2>

                    <button
                    className="logout"
                    onClick={()=>{
                        localStorage.clear();
                        navigate("/");
                    }}>
                        Logout
                    </button>

                </div>

            </div>

        </div>

    );

}
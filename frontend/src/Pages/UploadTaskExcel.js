import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CrudServices from "../Services/CrudServices";
import "./UploadTaskExcel.scss";

const crud = new CrudServices();

export default function UploadTaskExcel() {

    const navigate = useNavigate();

    const [file, setFile] = useState(null);

    const uploadExcel = async () => {

        if (!file) {

            alert("Please select an Excel file.");

            return;

        }

        try {

            const response = await crud.UploadTaskExcel(file);

            if (response.data.isSuccess) {

                alert(response.data.message);

                setFile(null);

            }
            else {

                alert(response.data.message);

            }

        }
        catch (error) {

            console.log(error);

            alert("Upload Failed.");

        }

    };

    return (

        <div className="upload-excel-page">

            <div className="upload-card">

                <h1>Upload Task Excel</h1>

                <p>
                    Upload an Excel file to assign tasks to employees.
                </p>

                <input
                    type="file"
                    accept=".xlsx,.xls"
                    onChange={(e) => setFile(e.target.files[0])}
                />

                {

                    file &&

                    <h4>

                        Selected File :

                        <span>{file.name}</span>

                    </h4>

                }

                <button
                    className="upload-btn"
                    onClick={uploadExcel}
                >

                    <CloudUploadIcon />

                    Upload Excel

                </button>

                <button
                    className="back-btn"
                    onClick={() => navigate("/managerDashboard")}
                >

                    <ArrowBackIcon />

                    Back

                </button>

            </div>

        </div>

    );

}
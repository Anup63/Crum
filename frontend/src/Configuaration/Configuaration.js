const baseUrl = "https://localhost:7038/api/";

const Configuaration = {

    // ============================
    // CRUD APIs
    // ============================

    CreateRecord: baseUrl + "Crum/CreateRecord",

    GetRecord: baseUrl + "Crum/ReadRecord",

    UpdateRecord: baseUrl + "Crum/UpdateRecord",

    DeleteRecord: baseUrl + "Crum/DeleteRecord",

    ChangePassword: baseUrl + "Crum/ChangePassword",

    ForgotPassword: baseUrl + "Crum/ForgotPassword",

ResetPassword: baseUrl + "Crum/ResetPassword",

    // ============================
    // TASK APIs
    // ============================

    AssignTask: baseUrl + "Task/AssignTask",

    GetMyTasks: baseUrl + "Task/GetMyTasks",

    UpdateTaskStatus: baseUrl + "Task/UpdateTaskStatus",

    ReviewTask: baseUrl + "Task/ReviewTask",

    GetCompletedTasks: baseUrl + "Task/GetCompletedTasks",

    GetEmployees: baseUrl + "Task/GetEmployees",

    GetEmployeeTaskStats: baseUrl + "Task/GetEmployeeTaskStats",

    // ============================
    // EXCEL APIs
    // ============================

    UploadTaskExcel: baseUrl + "Excel/UploadTaskExcel",

    DownloadCompletedTasksExcel:
        baseUrl + "Excel/DownloadCompletedTasksExcel",

    DownloadEmployeeStatistics:
        baseUrl + "Excel/DownloadEmployeeStatistics",

    DownloadSampleTemplate:
        baseUrl + "Excel/DownloadSampleTemplate"

};

export default Configuaration;
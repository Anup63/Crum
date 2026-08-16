import Configuaration from "../Configuaration/Configuaration";
import AxiosServices from "./AxiosServices";

const Axios = new AxiosServices();
const config = Configuaration;

export default class CrudServices {

    // ============================
    // CRUD APIs
    // ============================

    CreateRecord(data) {
        return Axios.post(config.CreateRecord, data, true);
    }

    GetRecord() {
        return Axios.get(config.GetRecord, true);
    }

    UpdateRecord(data) {
        return Axios.put(config.UpdateRecord, data, true);
    }

   DeleteRecord(userId) {

    return Axios.post(

        config.DeleteRecord,

        {
            UserId: userId
        },

        true

    );
    

}

    // ============================
    // TASK APIs
    // ============================

    AssignTask(model) {
        return Axios.post(
            config.AssignTask,
            model,
            true
        );
    }

    GetEmployees() {
        return Axios.get(
            config.GetEmployees,
            true
        );
    }

    GetMyTasks() {
        return Axios.get(
            config.GetMyTasks,
            true
        );
    }

    GetCompletedTasks() {
        return Axios.get(
            config.GetCompletedTasks,
            true
        );
    }

    UpdateTaskStatus(model) {
        return Axios.put(
            config.UpdateTaskStatus,
            model,
            true
        );
    }

    ReviewTask(model) {
        return Axios.post(
            config.ReviewTask,
            model,
            true
        );
    }

    GetEmployeeTaskStats(model) {
        return Axios.post(
            config.GetEmployeeTaskStats,
            model,
            true
        );
    }

    // ============================
    // EXCEL APIs
    // ============================

    UploadTaskExcel(file) {

        let formData = new FormData();

        formData.append("file", file);

        return Axios.post(
            config.UploadTaskExcel,
            formData,
            true
        );

    }

    DownloadCompletedTasksExcel() {

        return Axios.get(

            config.DownloadCompletedTasksExcel,

            true,

            {
                responseType: "blob"
            }

        );

    }

    DownloadEmployeeStatistics(employeeId) {

        return Axios.get(

            config.DownloadEmployeeStatistics + "?employeeId=" + employeeId,

            true,

            {
                responseType: "blob"
            }

        );

    }

    DownloadSampleTemplate() {

        return Axios.get(

            config.DownloadSampleTemplate,

            true,

            {
                responseType: "blob"
            }

        );

    }
    ChangePassword(data) {
    return Axios.post(
        config.ChangePassword,
        data,
        true
    );
}
ForgotPassword(data) {
    return Axios.post(
        config.ForgotPassword,
        data,
        true
    );
}

ResetPassword(data) {
    return Axios.post(
        config.ResetPassword,
        data,
        true
    );
}

}
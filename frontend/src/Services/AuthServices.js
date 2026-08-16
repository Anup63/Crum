import axios from "axios";

class AuthServices {

    login(loginData) {
        return axios.post(
            "https://localhost:7038/api/Auth/Login",
            loginData
        );
    }

}

export default AuthServices;
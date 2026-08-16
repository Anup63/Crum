import axios from "axios";

export default class AxiosServices {

    getHeaders() {

        const token = localStorage.getItem("token");

        return {

            headers: {
                Authorization: `Bearer ${token}`
            }

        };

    }

    post(url, data, auth) {

        if (auth) {

            return axios.post(
                url,
                data,
                this.getHeaders()
            );

        }

        return axios.post(url, data);

    }

    get(url, auth, config = {}) {

        if (auth) {

            return axios.get(
                url,
                {
                    ...this.getHeaders(),
                    ...config
                }
            );

        }

        return axios.get(
            url,
            config
        );

    }

    put(url, data, auth) {

        if (auth) {

            return axios.put(
                url,
                data,
                this.getHeaders()
            );

        }

        return axios.put(url, data);

    }

    delete(url, auth) {

        if (auth) {

            return axios.delete(
                url,
                this.getHeaders()
            );

        }

        return axios.delete(url);

    }

}
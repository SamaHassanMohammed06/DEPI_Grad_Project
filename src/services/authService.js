import axios from "axios";

export async function registerApi(userData) {

    const {data} = await axios.post("https://6a511de5c576c846dcba3018.mockapi.io/users", userData);
    return data;
}
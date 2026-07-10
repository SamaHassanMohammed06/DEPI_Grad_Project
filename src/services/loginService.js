import axios from "axios";

const URL = "https://6a511de5c576c846dcba3018.mockapi.io/users";

export async function loginApi(data) {
    try {
        const response = await axios.get(URL);

        const user = response.data.find(
            (user) =>
                user.email === data.email &&
                user.password === data.password
        );

        if (user) {
            return user;
        }

        return {
            message: "Invalid email or password",
        };
    } 
    catch (error) {
        return {
            message: "Something went wrong. Please try again.",
        };
    }
}
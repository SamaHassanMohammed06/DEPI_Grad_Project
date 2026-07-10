import { useState } from "react";
import "./Login.css";
import { useForm } from "react-hook-form";
import { loginApi } from "../services/loginService";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [errorMsg, setErrorMsg] = useState("");

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const navigate = useNavigate();

  async function handleLogin(data) {
    const res = await loginApi(data);

    if (res.id) {
      const token = crypto.randomUUID();
      console.log("Login Success");
      setErrorMsg("");
      localStorage.setItem("token", token);
      localStorage.setItem("userId", res.id);
      navigate("/");
    } else {
      setErrorMsg(res.message);
    }
  }

  return (
    <>
      <div id="login">
        <div className="container-login">
          <h1>Sign in</h1>
          <p className="sub">
            Welcome back! Enter your details below.
          </p>

          <form onSubmit={handleSubmit(handleLogin)}>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                {...register("email", {
                  required: "Email is required",
                })}
              />
              {errors.email && (
                <span className="error">{errors.email.message}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                {...register("password", {
                  required: "Password is required",
                })}
              />
              {errors.password && (
                <span className="error">{errors.password.message}</span>
              )}
            </div>

            <div className="row">
              <a href="#">Forgot password?</a>
            </div>

            {errorMsg && <p className="error">{errorMsg}</p>}

            <button type="submit" className="btn">
              Sign In
            </button>
          </form>

          <p className="switch">
            Don't have an account?  <Link to="/register">Register</Link>
          </p>
        </div>
      </div>

      <div className="footer"></div>
    </>
  );
}
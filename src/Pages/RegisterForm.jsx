import { useState } from "react";
import "./RegisterForm.css";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import { registerApi } from "../services/authService";
import { Link } from "react-router-dom";
const schema = zod
  .object({
    firstName: zod
      .string()
      .nonempty("First name is required")
      .regex(/^[A-Za-z]+$/, "First name must contain only letters")
      .min(2, "First name must be at least 2 characters long")
      .max(100, "First name must be at most 100 characters long"),
    lastName: zod
      .string()
      .nonempty("Last name is required")
      .regex(/^[A-Za-z]+$/, "Last name must contain only letters")
      .min(2, "Last name must be at least 2 characters long")
      .max(100, "Last name must be at most 100 characters long"),
    email: zod
      .string()
      .nonempty("Email is required")
      .email("Invalid email address")
      .regex(
        /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
        "Invalid email address"
      ),
    phone: zod
      .string()
      .nonempty("Phone number is required")
      .regex(/^01(0|1|2|5)[0-9]{8}$/,
        "Enter a valid phone number (8-15 digits)"),
    dob: zod
      .string()
      .nonempty("Date of birth is required")
      .refine((date) => {
        const today = new Date().getFullYear();
        const birthYear = new Date(date).getFullYear();
        const age = today - birthYear;
        return age >= 10;
      }, "You must be at least 10 years old"),
    password: zod
      .string()
      .nonempty("Password is required")
      .min(6, "Password must be at least 6 characters long")
      .regex(
        /^(?=[^A-Z]*[A-Z][^A-Z]*$)(?=.*[a-z])(?=.*[^A-Za-z0-9]).{6,}$/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one special character"
      ),
    confirmPassword: zod.string().nonempty("Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function RegisterForm() {
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      dob: "",
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(schema),
  });

  async function handleRegister(data) {
    const res = await registerApi(data);
    if (res.id) {
      setSuccessMsg("Account created successfully!");
      setErrorMsg("");
    } else {
      setErrorMsg(res.message || "An error occurred. Please try again.");
      setSuccessMsg("");
    }
  }

  return (
    <div className="register-page">
      <div className="container">
        <div className="logo">
          <span>Furnish</span>
        </div>
        <h1>Create account</h1>
        <p className="sub">Fill in your details to get started.</p>

        {errorMsg && <div className="error">{errorMsg}</div>}
        {successMsg && <div className="success">{successMsg}</div>}

        <form onSubmit={handleSubmit(handleRegister)} className="register-form">
          <div className="row-2">
            <div className="field">
              <label htmlFor="firstName">First name</label>
              <input
                type="text"
                id="firstName"
                placeholder="First name"
                {...register("firstName")}
              />
              {errors.firstName && (
                <p className="field-error">{errors.firstName.message}</p>
              )}
            </div>
            <div className="field">
              <label htmlFor="lastName">Last name</label>
              <input
                type="text"
                id="lastName"
                placeholder="Last name"
                {...register("lastName")}
              />
              {errors.lastName && (
                <p className="field-error">{errors.lastName.message}</p>
              )}
            </div>
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="field-error">{errors.email.message}</p>
            )}
          </div>

          <div className="row-2">
            <div className="field">
              <label htmlFor="phone">Phone number</label>
              <input
                type="tel"
                id="phone"
                placeholder="e.g. 01234567890"
                {...register("phone")}
              />
              {errors.phone && (
                <p className="field-error">{errors.phone.message}</p>
              )}
            </div>
            <div className="field">
              <label htmlFor="dob">Date of birth</label>
              <input type="date" id="dob" {...register("dob")} />
              {errors.dob && (
                <p className="field-error">{errors.dob.message}</p>
              )}
            </div>
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="At least 6 characters"
              {...register("password")}
            />
            {errors.password && (
              <p className="field-error">{errors.password.message}</p>
            )}
          </div>

          <div className="field">
            <label htmlFor="confirmPassword">Confirm password</label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="Re-enter password"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="field-error">{errors.confirmPassword.message}</p>
            )}
          </div>

          <label className="check">
            <input type="checkbox" id="agreed" required />
            I agree to the <a href="#">Terms &amp; Privacy Policy</a>
          </label>

          <button type="submit" className="btn">
            Create Account
          </button>
        </form>

        <p className="switch">
          Already have an account?  <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
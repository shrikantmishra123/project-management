import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const nav = useNavigate();

  const onSubmit = async (data) => {
    try {
      // check credentials via mock api
      const res = await axios.get(
        `http://localhost:5000/users?username=${data.username}&password=${data.password}`
      );
      if (res.data.length) {
        const user = res.data[0];
        dispatch(loginSuccess({ token: "fake-jwt-token", user }));
        nav("/dashboard");
      } else {
        alert("Invalid credentials (use admin/admin123 or riya/riya123)");
      }
    } catch (e) {
      alert("Login failed");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "60px auto" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input {...register("username")} placeholder="username" />
        </div>
        <div style={{ marginTop: 10 }}>
          <input
            {...register("password")}
            type="password"
            placeholder="password"
          />
        </div>
        <button style={{ marginTop: 10 }}>Login</button>
      </form>
    </div>
  );
}

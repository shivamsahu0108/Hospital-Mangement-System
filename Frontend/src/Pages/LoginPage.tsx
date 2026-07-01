import { Button, PasswordInput, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconHeartbeat } from "@tabler/icons-react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../Service/UserService";
import { jwtDecode } from "jwt-decode";
import {
  errorNotification,
  successNotification,
} from "../Utility/NotificationUtil";
import { useDispatch } from "react-redux";
import { setJwt } from "../Slices/JwtSlice";
import { setUser } from "../Slices/UserSlice";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const form = useForm({
    initialValues: {
      email: "",
      password: "",
    },
    validate: {
      email: (value) => (/^\S+@\S+\.\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        !value
          ? "Password is required"
          : !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/.test(
                value,
              )
            ? "Password must be at least 6 characters long and include an uppercase, lowercase, number, and special character"
            : null,
    },
  });
  const handleSubmit = (values: any) => {
    setLoading(true);
    loginUser(values)
      .then((_data: any) => {
        setLoading(false);
        successNotification("Logged in successfully.");
        dispatch(setJwt(_data));
        dispatch(setUser(jwtDecode(_data)));
      })
      .catch((err: any) => {
        setLoading(false);
        errorNotification(err.response?.data?.message || "Failed to log in. Server is unreachable.");
      });
  };
  return (
    <div
      style={{ background: "url('/bg.jpg')" }}
      className="h-screen w-screen bg-cover! bg-center! flex flex-col items-center justify-center "
    >
      <div className="py-3 text-white flex gap-1 items-center ">
        <IconHeartbeat size={55} stroke={2.5} />
        <span className="font-heading font-bold text-5xl">Pulse</span>
      </div>
      <div className="w-[450px] backdrop-blur-md p-10 py-8 rounded-lg">
        <form
          onSubmit={form.onSubmit(handleSubmit)}
          className="flex flex-col gap-5 [&_input]:placeholder-neutral-100   [&_.mantine-Input-input]:border-white! focus-within:[&_.mantine-Input-input]:border-pink-400! [&_.mantine-Input-input]:border! [&_input]:pl-2! [&_svg]:text-white! [&_input]:text-white!"
        >
          <div className="self-center font-medium font-heading text-white text-xl ">
            Login
          </div>
          <TextInput
            className="transition duration-300"
            variant="unstyled"
            size="md"
            radius={"md"}
            placeholder="Email"
            {...form.getInputProps("email")}
          />
          <PasswordInput
            className="transition duration-300"
            variant="unstyled"
            size="md"
            radius={"md"}
            placeholder="Password"
            {...form.getInputProps("password")}
          />
          <Button
            loading={loading}
            size="md"
            radius={"md"}
            type="submit"
            color="pink"
          >
            Login
          </Button>
          <div className="text-neutral-100 text-sm self-center">
            Don't have an account?{" "}
            <Link to="/register" className="hover:underline">
              Register
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;

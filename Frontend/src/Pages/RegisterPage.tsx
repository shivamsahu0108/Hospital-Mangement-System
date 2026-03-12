import {
  Button,
  PasswordInput,
  SegmentedControl,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconHeartbeat } from "@tabler/icons-react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../Service/UserService";
import {
  errorNotification,
  successNotification,
} from "../Utility/NotificationUtil";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const form = useForm({
    initialValues: {
      name: "",
      role: "PATIENT",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validate: {
      name: (value) => (!value ? "Name is required" : null),
      email: (value) => (/^\S+@\S+\.\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        !value
          ? "Password is required"
          : !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/.test(
                value,
              )
            ? "Password must be at least 6 characters long and include an uppercase,lowercase,number, and special character"
            : null,
      confirmPassword: (value, values) =>
        value === values.password ? null : "Passwords do not match",
    },
  });
  const handleSubmit = (values: any) => {
    console.log(values);
    setLoading(true);
    registerUser(values)
      .then((res: any) => {
        setLoading(false);
        successNotification("Registered successfully.");
        navigate("/login");
      })
      .catch((err: any) => {
        setLoading(false);
        errorNotification(err.response?.data?.message);
      });
  };
  return (
    <div
      style={{ background: "url('/bg.jpg')" }}
      className="h-screen w-screen bg-cover! bg-center! flex flex-col items-center justify-center "
    >
      <div className="py-3 text-pink-400 flex gap-1 items-center ">
        <IconHeartbeat size={45} stroke={2.5} />
        <span className="font-heading font-semibold text-3xl">Pulse</span>
      </div>
      <div className="w-[450px] backdrop-blur-md p-10 py-8 rounded-lg">
        <form
          onSubmit={form.onSubmit(handleSubmit)}
          className="flex flex-col gap-5 [&_input]:placeholder-neutral-100   [&_.mantine-Input-input]:border-white! focus-within:[&_.mantine-Input-input]:border-pink-400! [&_.mantine-Input-input]:border! [&_input]:pl-2! [&_svg]:text-white! [&_input]:text-white!"
        >
          <div className="self-center font-medium font-heading text-white text-xl ">
            Register
          </div>
          <SegmentedControl
            {...form.getInputProps("role")}
            fullWidth
            size="md"
            radius={"md"}
            color="pink"
            bg={"none"}
            className="**:text-white! border border-white!"
            data={[
              { label: "Patient", value: "PATIENT" },
              { label: "Doctor", value: "DOCTOR" },
              { label: "Admin", value: "ADMIN" },
            ]}
          />
          <TextInput
            className="transition duration-300"
            variant="unstyled"
            size="md"
            radius={"md"}
            placeholder="Name"
            {...form.getInputProps("name")}
          />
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
          <PasswordInput
            className="transition duration-300"
            variant="unstyled"
            size="md"
            radius={"md"}
            placeholder="Confirm Password"
            {...form.getInputProps("confirmPassword")}
          />
          <Button size="md" radius={"md"} type="submit" color="pink">
            Register
          </Button>
          <div className="text-neutral-100 text-sm self-center">
            Already have an account?{" "}
            <Link to="/login" className="hover:underline">
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;

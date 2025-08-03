import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { user } from "../util/apis";
import Input from "./Input";
import Modal from "./Modal";

export default function AuthForm() {
  const [authMode, setAuthMode] = useState("login");
  const [showError, setShowError] = useState(false);
  const [error, setError] = useState("");

  function handleAuthModeChange() {
    setAuthMode((prevMode) => (prevMode === "login" ? "signup" : "login"));
  }

  function handleCloseModal() {
    setShowError(false);
    setError("");
  }

  const { mutate, isPending } = useMutation({
    mutationFn: user,
    onSuccess: (data) => {
      if (authMode === "login") {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem(
          "expiredAt",
          new Date().getTime() + 24 * 60 * 60 * 1000
        );
      } else {
        handleAuthModeChange();
      }
    },
    onError: (error) => {
      setShowError(true);
      setError(error.message);
    },
  });

  function handleSubmit(event) {
    event.preventDefault();
    const fd = new FormData(event.target);
    const formData = Object.fromEntries(fd.entries());
    const errors = {};
    if (authMode === "signup" && formData.name.trim() === "") {
      errors.name = "Name is required";
    }
    if (formData.email.trim() === "") {
      errors.email = "Email is required";
    }
    if (formData.password.trim() === "") {
      errors.password = "Password is required";
    }
    if (Object.keys(errors).length > 0) {
      setShowError(true);
      setError(errors);
    } else {
      mutate({ userData: formData, mode: authMode });
    }
  }

  return (
    <>
      {showError && (
        <Modal onClose={handleCloseModal}>
          <h1 className="text-2xl font-bold">Authentication Errors</h1>
          <div className="errors">
            {Object.keys(error).map((err) => {
              return (
                <p key={err} className="text-red-500">
                  {error[err]}
                </p>
              );
            })}
          </div>
        </Modal>
      )}
      <div className="auth-form max-w-[50rem] mx-auto bg-stone-700 rounded-2xl p-4">
        <h2 className="text-2xl font-bold mb-4">
          {authMode === "login" ? "Login" : "Sign Up"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {authMode === "signup" && (
            <>
              <Input type={"text"} id={"name"} lable={"Full Name"} />
              <Input type={"email"} id={"email"} lable={"Email"} />
              <Input type={"password"} id={"password"} lable={"Password"} />
              <button
                type="submit"
                disabled={isPending}
                className="w-full  bg-purple-500 text-white py-2 rounded hover:bg-purple-700"
              >
                {isPending ? "Sending..." : "Signup"}
              </button>
              <p className="mt-4 text-sm text-center">
                <button
                  className="cursor-pointer"
                  onClick={handleAuthModeChange}
                >
                  Already have an account? Login
                </button>
              </p>
            </>
          )}
          {authMode === "login" && (
            <>
              <Input type={"email"} id={"email"} lable={"Email"} />
              <Input type={"password"} id={"password"} lable={"Password"} />
              <button
                disabled={isPending}
                type="submit"
                className="w-full  bg-purple-500 text-white py-2 rounded hover:bg-purple-700"
              >
                {isPending ? "Sending..." : "Login"}
              </button>
              <p className="mt-4 text-sm text-center">
                <button
                  className="cursor-pointer"
                  onClick={handleAuthModeChange}
                >
                  Don't have an account? Sign up
                </button>
              </p>
            </>
          )}
        </form>
      </div>
    </>
  );
}

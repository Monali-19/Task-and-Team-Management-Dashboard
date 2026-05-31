import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";


import AuthLayout from "../components/common/AuthLayout";
import InputField from "../components/common/InputField";
import Button from "../components/common/Button";

import { validateLogin } from "../utils/validation";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateLogin(
      form.email,
      form.password
    );

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      navigate("/dashboard");
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-3xl font-bold text-center text-slate-800 mb-2">
        Welcome Back 👋
      </h2>

      <p className="text-center text-gray-500 mb-6">
        Sign in to continue managing your projects
      </p>

      <form onSubmit={handleSubmit}>
        {/* Email Field */}
        <InputField
          label="Email"
          type="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
          error={errors.email}
        />

        {/* Password Field with Show/Hide */}
        <div className="mb-4">
          <label className="block mb-2 font-medium text-gray-700">
            Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
              className={`w-full px-4 py-3 border rounded-lg outline-none pr-12
              ${errors.password
                  ? "border-red-500"
                  : "border-gray-300 focus:border-blue-500"
                }`}
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          </div>

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password}
            </p>
          )}
        </div>

        {/* Login Button */}
        <Button text="Login" />
      </form>

      <div className="text-center mt-4">
        <Link
          to="/forgot-password"
          className="text-blue-600 hover:text-blue-800"
        >
          Forgot Password?
        </Link>
      </div>
    </AuthLayout>
  );
};

export default Login;
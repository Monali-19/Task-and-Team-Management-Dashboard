import { useState } from "react";

import AuthLayout from "../components/common/AuthLayout";
import InputField from "../components/common/InputField";
import Button from "../components/common/Button";

import { validateForgotPassword } from "../utils/validation";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors =
      validateForgotPassword(email);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Reset Link Sent");
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-3xl font-bold text-center mb-6">
        Forgot Password
      </h2>

      <form onSubmit={handleSubmit}>
        <InputField
          label="Email"
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          error={errors.email}
        />

        <Button text="Send Reset Link" />
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;
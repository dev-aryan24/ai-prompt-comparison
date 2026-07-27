import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import settingsSchema from "../validation/settingsSchema";
import FormField from "./FormField";

import "./SettingsForm.css";

export default function SettingsForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm({
    resolver: zodResolver(settingsSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      theme: "Light",
      notifications: false
    }
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <main className="container">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>

        <h2>Settings</h2>

        <FormField
          id="fullName"
          label="Full Name"
          error={errors.fullName}
        >
          <input
            id="fullName"
            type="text"
            {...register("fullName")}
          />
        </FormField>

        <FormField
          id="email"
          label="Email"
          error={errors.email}
        >
          <input
            id="email"
            type="email"
            {...register("email")}
          />
        </FormField>

        <FormField
          id="theme"
          label="Theme"
        >
          <select
            id="theme"
            {...register("theme")}
          >
            <option value="Light">
              Light
            </option>

            <option value="Dark">
              Dark
            </option>
          </select>
        </FormField>

        <div className="checkbox-row">
          <input
            id="notifications"
            type="checkbox"
            {...register("notifications")}
          />

          <label htmlFor="notifications">
            Enable Notifications
          </label>
        </div>

        <button
          type="submit"
          disabled={!isValid}
        >
          Save
        </button>

      </form>
    </main>
  );
}
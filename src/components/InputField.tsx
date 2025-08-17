import React from "react";
import cn from "classnames";

export type InputFieldVariant = "filled" | "outlined" | "ghost";
export type InputFieldSize = "sm" | "md" | "lg";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: InputFieldVariant;
  size?: InputFieldSize;
  type?: string;
  id?: string;
  name?: string;
  loading?: boolean;
  allowClear?: boolean;
  passwordToggle?: boolean;
}

const sizeClasses: Record<InputFieldSize, string> = {
  sm: "px-2 py-1 text-sm rounded-md",
  md: "px-3 py-2 text-base rounded-lg",
  lg: "px-4 py-3 text-lg rounded-xl",
};

const variantClasses: Record<InputFieldVariant, string> = {
  filled: "bg-gray-100 focus:bg-white focus:ring-2 focus:ring-primary-500",
  outlined:
    "border border-gray-300 focus:border-primary-600 focus:ring-2 focus:ring-primary-200",
  ghost:
    "bg-transparent border border-transparent focus:border-primary-600 focus:ring-2 focus:ring-primary-200",
};

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = "outlined",
  size = "md",
  type = "text",
  id,
  name,
  loading = false,
  allowClear = false,
  passwordToggle = false,
}) => {
  const inputId = React.useId();
  const resolvedId = id || inputId;
  const [showPassword, setShowPassword] = React.useState(false);

  const describedByIds: string[] = [];
  if (helperText) describedByIds.push(`${resolvedId}-help`);
  if (invalid && errorMessage) describedByIds.push(`${resolvedId}-error`);

  const currentType =
    passwordToggle && type === "password"
      ? showPassword
        ? "text"
        : "password"
      : type;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={resolvedId}
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          {label}
        </label>
      )}

      <div
        className={cn(
          "relative flex items-center",
          disabled && "opacity-60 cursor-not-allowed"
        )}
      >
        <input
          id={resolvedId}
          name={name}
          type={currentType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled || loading}
          aria-invalid={invalid || undefined}
          aria-describedby={describedByIds.join(" ") || undefined}
          className={cn(
            "w-full outline-none transition-colors placeholder:text-gray-400",
            "focus:outline-none",
            sizeClasses[size],
            variantClasses[variant],
            invalid &&
              "border-red-500 ring-red-200 focus:border-red-600 focus:ring-red-200",
            "pr-20" // extra padding for clear/password buttons
          )}
        />

        <div className="absolute right-2 flex items-center gap-2">
          {loading && (
            <div className="spinner text-gray-500" aria-label="Loading" />
          )}

          {allowClear && !!value && !disabled && !loading && (
            <button
              type="button"
              onClick={() =>
                onChange?.({ target: { value: "" } } as React.ChangeEvent<
                  HTMLInputElement
                >)
              }
              className="text-xs px-2 py-1 rounded-md border border-gray-300 hover:bg-gray-100"
              aria-label="Clear input"
            >
              Clear
            </button>
          )}

          {passwordToggle && type === "password" && (
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="text-xs px-2 py-1 rounded-md border border-gray-300 hover:bg-gray-100"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          )}
        </div>
      </div>

      {helperText && (
        <p id={`${resolvedId}-help`} className="mt-1 text-xs text-gray-500">
          {helperText}
        </p>
      )}

      {invalid && errorMessage && (
        <p id={`${resolvedId}-error`} className="mt-1 text-xs text-red-600">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

// ✅ provide default export too
export default InputField;

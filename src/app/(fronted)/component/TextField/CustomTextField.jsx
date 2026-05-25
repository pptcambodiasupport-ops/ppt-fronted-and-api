// components/TextField.jsx
import React, { forwardRef, useState, useId } from "react";
import "./CustomTextField.css";

export const CustomTextField = forwardRef(
  (
    {
      label,
      error,
      success,
      disabled,
      required,
      loading,
      prefixIcon,
      suffixIcon,
      helperText,
      value,
      onChange,
      onClear,
      type = "text",
      placeholder,
      className = "",
      ...props
    },
    ref,
  ) => {
    const id = useId();
    const [focused, setFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const hasValue = String(value || "").length > 0;
    const showClear = onClear && hasValue && !disabled && !loading;

    // Determine if this is a password field
    const isPassword = type === "password";
    // Actual input type (show plain text if password visibility toggled)
    const inputType = isPassword ? (showPassword ? "text" : "password") : type;

    // Flutter-style: label floats when focused or has value
    const labelFloating = focused || hasValue;

    // Toggle password visibility
    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    // Password visibility icon
    const PasswordToggleIcon = () => (
      <button
        onClick={togglePasswordVisibility}
        className="flutter-password-toggle"
        type="button"
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? (
          // Eye open icon (visible)
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        ) : (
          // Eye closed icon (hidden)
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
            <line x1="1" y1="1" x2="23" y2="23" />
          </svg>
        )}
      </button>
    );

    return (
      <div className={`flutter-textfield ${className}`}
        style={{marginBottom: '12px', marginTop: '12px'}}
       >
        <div
          className={`
            flutter-input-container
            ${focused ? "focused" : ""}
            ${error ? "error" : ""}
            ${disabled ? "disabled" : ""}
          `}
        >
          {/* Prefix Icon - Flutter style */}
          {prefixIcon && (
            <div
              className={`flutter-prefix ${focused ? "focused" : ""} ${error ? "error" : ""}`}
            >
              {prefixIcon}
            </div>
          )}

          {/* Input Area with Floating Label */}
          <div className="flutter-input-wrapper">
            <input
              ref={ref}
              id={id}
              type={inputType}
              value={value}
              onChange={onChange}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              disabled={disabled || loading}
              placeholder={focused ? placeholder : ""}
              className="flutter-input"
              {...props}
            />

            {/* Floating Label - Pure Flutter style */}
            {label && (
              <label
                htmlFor={id}
                className={`
                  flutter-floating-label
                  ${labelFloating ? "floating" : ""}
                  ${focused ? "focused" : ""}
                  ${error ? "error" : ""}
                `}
              >
                {label}
                {required && <span className="flutter-required">*</span>}
              </label>
            )}
          </div>

          {/* Suffix Area */}
          <div className="flutter-suffix">
            {loading && <FlutterSpinner />}
            {isPassword && !loading && <PasswordToggleIcon />}
            {showClear && !isPassword && (
              <button onClick={onClear} className="flutter-clear" type="button">
                <FlutterCloseIcon />
              </button>
            )}
            {suffixIcon && !loading && !showClear && !isPassword && suffixIcon}
          </div>

          {/* Bottom Line - Flutter's signature underline */}
          <div className="flutter-bottom-line"></div>
        </div>

        {/* Helper Text / Error - Flutter style */}
        {(helperText || error) && (
          <div
            className={`flutter-helper ${error ? "error" : ""} ${success ? "success" : ""}`}
          >
            {error && <FlutterErrorIcon />}
            {success && !error && <FlutterSuccessIcon />}
            <span style={{ color: "gray" }}>{helperText}</span>
          </div>
        )}
      </div>
    );
  },
);

CustomTextField.displayName = "TextField";

// Flutter-style Icons
const FlutterSpinner = () => (
  <svg className="flutter-spinner" viewBox="0 0 24 24" fill="none">
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeOpacity="0.2"
    />
    <path
      d="M12 2a10 10 0 0 1 10 10"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

const FlutterCloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

const FlutterErrorIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <circle cx="12" cy="16" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

const FlutterSuccessIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

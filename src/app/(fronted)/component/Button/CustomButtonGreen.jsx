import React, { forwardRef } from "react";
import { ClipLoader, PulseLoader, RingLoader } from "react-spinners";

const CustomButtonGreen = forwardRef(
  (
    {
      title,
      onClick,
      type = "button",
      className = "",
      disabled = false,
      isLoading = false,
      loadingText = "កំពុងដំណើរការ...",
      spinnerType = "clip", // clip, pulse, ring
      style = {},
      ...props
    },
    ref,
  ) => {
    const buttonStyles = {
      borderRadius: "2rem",
      background: "linear-gradient(135deg, #064e3b, #2c7f69)",
      border: "none",
      padding: "0.5rem 1.5rem",
      fontWeight: "500",
      transition: "0.3s",
      color: "white",
      cursor: disabled || isLoading ? "not-allowed" : "pointer",
      opacity: disabled || isLoading ? 0.7 : 1,
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      ...style,
    };

    const getSpinner = () => {
      switch (spinnerType) {
        case "pulse":
          return <PulseLoader color="white" size={8} speedMultiplier={0.8} />;
        case "ring":
          return <ClipLoader color="white" size={24} speedMultiplier={0.8} />;
        default:
          return <RingLoader color="white" size={20} />;
      }
    };

    return (
      <button
        ref={ref}
        type={type}
        className={`btn custom-success-btn ${className}`}
        style={buttonStyles}
        onClick={isLoading ? undefined : onClick}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            {getSpinner()}
            <span className="siemreap-regular" style={{ color: "white" }}>
              {loadingText}
            </span>
            <PulseLoader
              style={{ marginTop: "0px" }}
              color="white"
              size={5}
              speedMultiplier={0.2}
            />
          </>
        ) : (
          title
        )}
      </button>
    );
  },
);

CustomButtonGreen.displayName = "CustomButtonGreen";

export default CustomButtonGreen;

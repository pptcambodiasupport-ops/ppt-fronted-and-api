"use client";
import React, { useState, useRef, useEffect } from "react"; // Add useEffect back
import { toast } from "sonner";

// Component
import { CustomTextField } from "@/app/(fronted)/component/TextField/CustomTextField";
import CustomButtonGreen from "@/app/(fronted)/component/Button/CustomButtonGreen";
// Icons
import { FaUserTie } from "react-icons/fa6";
import { RiLockPasswordFill } from "react-icons/ri";
import { RiLoginCircleFill } from "react-icons/ri";

// css
import "./auth.css";

// Js
import authManager from "@/app/(fronted)/util/cookie/auth";
import versionWebsite from "@/app/(fronted)/util/version";
import ApiService from "@/app/(fronted)/util/service/api.service";

function Page() {
  const [isLoading, setIsLoading] = useState(false);
  const [isClient, setIsClient] = useState(false); // Add this state
  const [bubbles, setBubbles] = useState([]); // Move bubbles to state

  // Create refs for inputs
  const usernameRef = useRef(null);
  const passwordRef = useRef(null);
  const buttonRef = useRef(null);

  // TextField object state
  const [username, setUsername] = useState({
    label: "ឈ្មោះអ្នកប្រើប្រាស់",
    type: "text",
    placeholder: "សូមបញ្ចូលឈ្មោះអ្នកប្រើប្រាស់របស់អ្នក",
    prefixIcon: <FaUserTie />,
    value: "",
    helperText: "",
    error: false,
  });

  // For password field
  const [password, setPassword] = useState({
    label: "ពាក្យសម្ងាត់",
    type: "password",
    placeholder: "សូមបញ្ចូលពាក្យសម្ងាត់",
    prefixIcon: <RiLockPasswordFill />,
    value: "",
    helperText: "",
    error: false,
  });

  // Generate bubbles ONLY on client side
  useEffect(() => {
    setIsClient(true);
    const bubbleCount = 50;
    const newBubbles = [];
    for (let i = 0; i < bubbleCount; i++) {
      newBubbles.push({
        id: i,
        size: Math.random() * 80 + 20,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: Math.random() * 6 + 4,
      });
    }
    setBubbles(newBubbles);
  }, []);

  // Handle username change
  const handleUsernameChange = (e) => {
    if (isLoading) return;
    const newValue = e.target.value;
    setUsername((prev) => ({
      ...prev,
      value: newValue,
      error: newValue.length < 6,
      helperText:
        newValue.length < 6 && newValue.length > 0
          ? "ឈ្មោះអ្នកប្រើប្រាស់ត្រូវមានយ៉ាងហោចណាស់ 6 តួអក្សរ"
          : "",
    }));
  };

  // Handle password change
  const handlePasswordChange = (e) => {
    if (isLoading) return;
    const newValue = e.target.value;
    setPassword((prev) => ({
      ...prev,
      value: newValue,
      error: newValue.length < 6,
      helperText:
        newValue.length < 6 && newValue.length > 0
          ? "ពាក្យសម្ងាត់ត្រូវមានយ៉ាងហោចណាស់ 6 តួអក្សរ"
          : "",
    }));
  };

  // Handle Enter key on username field - move to password
  const handleUsernameKeyDown = (e) => {
    if (isLoading) return;
    if (e.key === "Enter") {
      e.preventDefault();
      if (passwordRef.current) {
        passwordRef.current.focus();
      }
    }
  };

  // Handle Enter key on password field - trigger login button
  const handlePasswordKeyDown = (e) => {
    if (isLoading) return;
    if (e.key === "Enter") {
      e.preventDefault();
      if (buttonRef.current) {
        buttonRef.current.click();
      }
    }
  };

  // Clear username
  const handleClearUsername = () => {
    if (isLoading) return;
    setUsername((prev) => ({
      ...prev,
      value: "",
      error: false,
      helperText: "",
    }));
    setTimeout(() => {
      if (usernameRef.current) {
        usernameRef.current.focus();
      }
    }, 0);
  };

  // Clear password
  const handleClearPassword = () => {
    if (isLoading) return;
    setPassword((prev) => ({
      ...prev,
      value: "",
      error: false,
      helperText: "",
    }));
    setTimeout(() => {
      if (passwordRef.current) {
        passwordRef.current.focus();
      }
    }, 0);
  };

  const handleLogin = async () => {
    if (isLoading) return;
    if (Validation(username.value, password.value)) {
      setIsLoading(true);
      // Login API
      var data = {
        email: username.value,
        password: password.value,
      };
      try {
        const response = await ApiService.post("/auth/login", data);

        if (response?.data?.success) {
          authManager.handleLoginResponse(response?.data);

          // Navigate to dashboard
          window.location.reload();
        } else {
          setIsLoading(false);
          toast.error(response?.data?.message);
        }
      } catch (e) {}
    }
  };

  function Validation(username, password) {
    if (!username) {
      toast.error("សូមបញ្ចូលឈ្មោះអ្នកប្រើប្រាស់");
      usernameRef.current?.focus();
      return false;
    }

    if (username.length < 6) {
      toast.error("ឈ្មោះអ្នកប្រើប្រាស់ត្រូវមានយ៉ាងហោចណាស់ 6 តួអក្សរ");
      usernameRef.current?.focus();
      return false;
    }

    if (!password) {
      toast.error("សូមបញ្ចូលពាក្យសម្ងាត់");
      passwordRef.current?.focus();
      return false;
    }

    if (password.length < 6) {
      toast.error("ពាក្យសម្ងាត់ត្រូវមានយ៉ាងហោចណាស់ 6 តួអក្សរ");
      passwordRef.current?.focus();
      return false;
    }

    return true;
  }

  return (
    <div className="login-wrapper">
      {/* Floating Bubbles - Only render on client side */}
      {isClient && (
        <div className="bubble-container">
          {bubbles.map((bubble) => (
            <div
              key={bubble.id}
              className="bubble"
              style={{
                width: `${bubble.size}px`,
                height: `${bubble.size}px`,
                left: `${bubble.left}%`,
                bottom: `-${bubble.size}px`,
                animation: `floatBubble ${bubble.duration}s linear infinite`,
                animationDelay: `${bubble.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="container">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-md-6 col-lg-5 col-xl-4">
            <div
              className="card shadow-lg border-0 rounded-4"
              style={{ paddingLeft: "10px", paddingRight: "10px" }}
            >
              <div className="card-body">
                <div className="text-center mb-0">
                  <img
                    src="/images/logo/logo.png"
                    alt="Logo"
                    style={{
                      width: "100%",
                      height: "150px",
                      objectFit: "contain",
                    }}
                  />
                </div>

                <div style={{ textAlign: "center", marginTop: "20px" }}>
                  <h5 className="moul-regular">
                    ប្រព័ន្ធគ្រប់គ្រងរំលឹកវត្តមាន
                  </h5>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleLogin();
                  }}
                >
                  <div className="mb-3" style={{ marginTop: "20px" }}>
                    <CustomTextField
                      ref={usernameRef}
                      label={username.label}
                      type={username.type}
                      placeholder={username.placeholder}
                      prefixIcon={username.prefixIcon}
                      value={username.value}
                      onChange={handleUsernameChange}
                      onKeyDown={handleUsernameKeyDown}
                      onClear={handleClearUsername}
                      error={username.error}
                      helperText={username.helperText}
                      disabled={isLoading}
                    />
                  </div>

                  <div className="mb-3">
                    <CustomTextField
                      ref={passwordRef}
                      label={password.label}
                      type={password.type}
                      placeholder={password.placeholder}
                      prefixIcon={password.prefixIcon}
                      value={password.value}
                      onChange={handlePasswordChange}
                      onKeyDown={handlePasswordKeyDown}
                      onClear={handleClearPassword}
                      error={password.error}
                      helperText={password.helperText}
                      disabled={isLoading}
                    />
                  </div>

                  <div style={{ marginTop: "25px" }}>
                    <CustomButtonGreen
                      loadingText="កំពុងចូលគណនី"
                      isLoading={isLoading}
                      ref={buttonRef}
                      title={
                        <label style={{ cursor: "pointer" }}>
                          ចូលគណនី
                          <RiLoginCircleFill
                            style={{ marginLeft: "5px" }}
                            size={20}
                          />
                        </label>
                      }
                      onClick={handleLogin}
                    />
                  </div>
                </form>

                <div className="text-center mt-4 pt-3 border-top">
                  <p
                    className="mb-0 text-muted"
                    style={{ fontSize: "12px", color: "gray" }}
                  >
                    {versionWebsite.version()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;

import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "../services/api";

const VerifyEmail = () => {
  const [message, setMessage] = useState("Verifying...");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");

  useEffect(() => {
    if (!token) return;

    const verify = async () => {
      try {
        await axios.get(`/users/verify-email?token=${token}`);
        setMessage("Email verified! Redirecting to login...");
        setTimeout(() => navigate("/login"), 3000);
      } catch (err) {
        setMessage("Invalid or expired token.");
      }
    };

    verify();
  }, [token, navigate]);

  return <div className="p-6">{message}</div>;
};

export default VerifyEmail;

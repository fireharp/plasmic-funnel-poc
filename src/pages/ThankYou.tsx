import { useNavigate } from "react-router-dom";
import Button2 from "@components/Button2";
import { useEffect } from "react";

export default function ThankYou() {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear session storage after successful completion
    // sessionStorage.clear();
  }, []);

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "60px auto",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: "64px",
          marginBottom: "24px",
        }}
      >
        🎉
      </div>

      <h1 style={{ fontSize: "48px", fontWeight: "bold", marginBottom: "16px" }}>
        Thank you!
      </h1>

      <p
        style={{
          fontSize: "20px",
          marginBottom: "40px",
          color: "#666",
          lineHeight: "1.6",
        }}
      >
        Your submission has been received successfully. We'll get back to you
        soon!
      </p>

      <div
        style={{
          backgroundColor: "#f0fdf4",
          border: "2px solid #86efac",
          borderRadius: "12px",
          padding: "24px",
          marginBottom: "40px",
        }}
      >
        <div style={{ fontSize: "16px", color: "#15803d" }}>
          ✓ Form completed successfully
        </div>
      </div>

      <Button2
        label={<div>← Back to Home</div>}
        onPress={() => navigate("/")}
      />
    </div>
  );
}

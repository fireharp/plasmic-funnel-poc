import { useNavigate } from "react-router-dom";
import Button2 from "@components/Button2";
import { useEffect, useState } from "react";

export default function Checkout() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    // Retrieve all stored data
    const data = {
      name: sessionStorage.getItem("name"),
      email: sessionStorage.getItem("email"),
      interests: JSON.parse(sessionStorage.getItem("interests") || "[]"),
      experience: sessionStorage.getItem("experience"),
      budget: sessionStorage.getItem("budget"),
    };
    setFormData(data);
  }, []);

  const handleComplete = () => {
    // In a real app, you'd send this to an API
    console.log("Form submitted:", formData);
    navigate("/thank-you");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "60px auto", padding: "40px" }}>
      <h1 style={{ fontSize: "48px", fontWeight: "bold", marginBottom: "16px" }}>
        Review & Confirm
      </h1>
      <p style={{ fontSize: "18px", marginBottom: "40px", color: "#666" }}>
        Please review your information
      </p>

      <div
        style={{
          backgroundColor: "#f5f5f5",
          borderRadius: "12px",
          padding: "32px",
          marginBottom: "32px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <div style={{ fontSize: "14px", color: "#666", marginBottom: "4px" }}>
              Name
            </div>
            <div style={{ fontSize: "18px", fontWeight: "600" }}>
              {formData.name || "—"}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "14px", color: "#666", marginBottom: "4px" }}>
              Email
            </div>
            <div style={{ fontSize: "18px", fontWeight: "600" }}>
              {formData.email || "—"}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "14px", color: "#666", marginBottom: "4px" }}>
              Interests
            </div>
            <div style={{ fontSize: "18px", fontWeight: "600" }}>
              {formData.interests?.join(", ") || "—"}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "14px", color: "#666", marginBottom: "4px" }}>
              Experience Level
            </div>
            <div style={{ fontSize: "18px", fontWeight: "600" }}>
              {formData.experience || "—"}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "14px", color: "#666", marginBottom: "4px" }}>
              Budget Range
            </div>
            <div style={{ fontSize: "18px", fontWeight: "600" }}>
              ${formData.budget}k
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "16px" }}>
        <Button2
          label={<div>← Back</div>}
          onPress={() => navigate("/step-3")}
          variant="secondary"
        />
        <Button2
          label={<div>Complete ✓</div>}
          onPress={handleComplete}
        />
      </div>
    </div>
  );
}

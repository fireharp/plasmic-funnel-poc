import { useNavigate } from "react-router-dom";
import Button2 from "@components/Button2";
import TextField2 from "@components/TextField2";
import { useState } from "react";

export default function Step1() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleNext = () => {
    // Store data in sessionStorage for simple demo
    sessionStorage.setItem("name", name);
    sessionStorage.setItem("email", email);
    navigate("/step-2");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "60px auto", padding: "40px" }}>
      <h1 style={{ fontSize: "48px", fontWeight: "bold", marginBottom: "16px" }}>
        Step 1: Tell us about yourself
      </h1>
      <p style={{ fontSize: "18px", marginBottom: "40px", color: "#666" }}>
        Let's start with the basics
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <TextField2
          label={<div>Your Name</div>}
          value={name}
          onChange={(val: string) => setName(val)}
          placeholder="John Doe"
        />

        <TextField2
          label={<div>Email Address</div>}
          value={email}
          onChange={(val: string) => setEmail(val)}
          placeholder="john@example.com"
        />

        <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
          <Button2
            label={<div>Back to Home</div>}
            onPress={() => navigate("/")}
            variant="secondary"
          />
          <Button2
            label={<div>Next Step →</div>}
            onPress={handleNext}
            isDisabled={!name || !email}
          />
        </div>
      </div>
    </div>
  );
}

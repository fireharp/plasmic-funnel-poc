import { useNavigate } from "react-router-dom";
import Button2 from "@components/Button2";
import CheckboxGroup2 from "@components/CheckboxGroup2";
import Checkbox2 from "@components/Checkbox2";
import { useState } from "react";

export default function Step2() {
  const navigate = useNavigate();
  const [interests, setInterests] = useState<string[]>([]);

  const handleNext = () => {
    sessionStorage.setItem("interests", JSON.stringify(interests));
    navigate("/step-3");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "60px auto", padding: "40px" }}>
      <h1 style={{ fontSize: "48px", fontWeight: "bold", marginBottom: "16px" }}>
        Step 2: Choose your preferences
      </h1>
      <p style={{ fontSize: "18px", marginBottom: "40px", color: "#666" }}>
        What are you interested in?
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <CheckboxGroup2
          label={<div style={{ fontSize: "16px", fontWeight: "600", marginBottom: "12px" }}>Select your interests</div>}
          value={interests}
          onChange={(val: string[]) => setInterests(val)}
        >
          <Checkbox2 value="design" label={<div>Design & UX</div>} />
          <Checkbox2 value="development" label={<div>Development</div>} />
          <Checkbox2 value="marketing" label={<div>Marketing</div>} />
          <Checkbox2 value="analytics" label={<div>Analytics</div>} />
        </CheckboxGroup2>

        <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
          <Button2
            label={<div>← Back</div>}
            onPress={() => navigate("/step-1")}
            variant="secondary"
          />
          <Button2
            label={<div>Next Step →</div>}
            onPress={handleNext}
            isDisabled={interests.length === 0}
          />
        </div>
      </div>
    </div>
  );
}

import { useNavigate } from "react-router-dom";
import Button2 from "@components/Button2";
import RadioGroup from "@components/RadioGroup";
import Radio from "@components/Radio";
import Slider2 from "@components/Slider2";
import { useState } from "react";

export default function Step3() {
  const navigate = useNavigate();
  const [experience, setExperience] = useState("");
  const [budget, setBudget] = useState(50);

  const handleNext = () => {
    sessionStorage.setItem("experience", experience);
    sessionStorage.setItem("budget", budget.toString());
    navigate("/checkout");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "60px auto", padding: "40px" }}>
      <h1 style={{ fontSize: "48px", fontWeight: "bold", marginBottom: "16px" }}>
        Step 3: Additional details
      </h1>
      <p style={{ fontSize: "18px", marginBottom: "40px", color: "#666" }}>
        Just a few more questions
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <div>
          <RadioGroup
            label={<div style={{ fontSize: "16px", fontWeight: "600", marginBottom: "12px" }}>Experience Level</div>}
            value={experience}
            onChange={(val: string) => setExperience(val)}
          >
            <Radio value="beginner" label={<div>Beginner</div>} />
            <Radio value="intermediate" label={<div>Intermediate</div>} />
            <Radio value="advanced" label={<div>Advanced</div>} />
            <Radio value="expert" label={<div>Expert</div>} />
          </RadioGroup>
        </div>

        <div>
          <Slider2
            label={<div>Budget Range: ${budget}k</div>}
            value={budget}
            onChange={(val: number) => setBudget(val)}
            minValue={10}
            maxValue={100}
            step={10}
          />
        </div>

        <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
          <Button2
            label={<div>← Back</div>}
            onPress={() => navigate("/step-2")}
            variant="secondary"
          />
          <Button2
            label={<div>Continue to Checkout →</div>}
            onPress={handleNext}
            isDisabled={!experience}
          />
        </div>
      </div>
    </div>
  );
}

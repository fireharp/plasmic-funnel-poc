import React, { useEffect } from "react";
import { useFunnelContext, useFunnelNavigation } from "../src/context/FunnelContext";

/**
 * TestFunnel_Results - Show quiz results and present offer
 */
export default function TestFunnel_Results() {
  const { formData } = useFunnelContext();
  const { goNext, goBack } = useFunnelNavigation();

  useEffect(() => {
    console.group("📊 Results Page");
    console.log("User Email:", formData.email);
    console.log("Quiz Answers:", {
      step1: formData.step_1_answer,
      step2: formData.step_2_answer,
    });
    console.groupEnd();
  }, [formData]);

  const step1Answer = formData.step_1_answer;
  const step2Answers = formData.step_2_answer || [];
  
  // Generate personalized result based on answers
  const getPersonalizedResult = () => {
    if (step1Answer === "Lose weight") {
      return {
        title: "Weight Loss Program",
        description: "Based on your goals, we recommend our comprehensive weight loss program.",
        price: "$99/month"
      };
    } else if (step1Answer === "Build muscle") {
      return {
        title: "Muscle Building Program",
        description: "Perfect for building strength and muscle mass with our expert guidance.",
        price: "$129/month"
      };
    } else {
      return {
        title: "Wellness Program",
        description: "A balanced approach to overall health and fitness.",
        price: "$79/month"
      };
    }
  };

  const result = getPersonalizedResult();

  return (
    <div style={{
      maxWidth: "700px",
      margin: "40px auto",
      padding: "40px"
    }}>
      <h1 style={{ 
        fontSize: "36px", 
        fontWeight: "bold", 
        marginBottom: "16px",
        lineHeight: "1.2"
      }}>
        Your Personalized Results
      </h1>
      
      <p style={{ fontSize: "18px", color: "#666", marginBottom: "32px" }}>
        Hi {formData.email ? formData.email.split("@")[0] : "there"}! Based on your answers, here's what we recommend:
      </p>

      {/* Quiz summary */}
      <div style={{
        background: "#f0f9ff",
        border: "2px solid #0284c7",
        borderRadius: "8px",
        padding: "24px",
        marginBottom: "32px"
      }}>
        <div style={{ fontWeight: "600", marginBottom: "16px", fontSize: "18px", color: "#0369a1" }}>
          Your Quiz Results
        </div>
        
        <div style={{ marginBottom: "12px" }}>
          <div style={{ fontSize: "14px", color: "#0369a1", fontWeight: "500" }}>
            Main Goal:
          </div>
          <div style={{ fontSize: "16px", color: "#0369a1" }}>
            {step1Answer || "Not answered"}
          </div>
        </div>

        <div>
          <div style={{ fontSize: "14px", color: "#0369a1", fontWeight: "500" }}>
            Activities:
          </div>
          <div style={{ fontSize: "16px", color: "#0369a1" }}>
            {Array.isArray(step2Answers) && step2Answers.length > 0 
              ? step2Answers.join(", ") 
              : "Not answered"}
          </div>
        </div>
      </div>

      {/* Recommended program */}
      <div style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        borderRadius: "12px",
        padding: "32px",
        color: "white",
        marginBottom: "32px"
      }}>
        <div style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "12px" }}>
          {result.title}
        </div>
        <div style={{ fontSize: "16px", marginBottom: "20px", opacity: 0.95 }}>
          {result.description}
        </div>
        <div style={{ fontSize: "32px", fontWeight: "bold" }}>
          {result.price}
        </div>
      </div>

      {/* Features list */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ fontSize: "18px", fontWeight: "600", marginBottom: "16px" }}>
          What's Included:
        </div>
        <ul style={{ lineHeight: "2", fontSize: "16px" }}>
          <li>✅ Personalized workout plans</li>
          <li>✅ Nutrition guidance</li>
          <li>✅ Progress tracking</li>
          <li>✅ Expert support</li>
          <li>✅ Mobile app access</li>
        </ul>
      </div>

      {/* Navigation */}
      <div style={{ 
        display: "flex", 
        gap: "16px",
        paddingTop: "24px",
        borderTop: "2px solid #e5e5e5"
      }}>
        <button
          onClick={goBack}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            background: "white",
            cursor: "pointer"
          }}
        >
          ← Back
        </button>
        
        <button
          onClick={goNext}
          style={{
            padding: "16px 32px",
            fontSize: "18px",
            border: "none",
            borderRadius: "8px",
            background: "#10b981",
            color: "white",
            cursor: "pointer",
            fontWeight: "600",
            flex: 1
          }}
        >
          Get Started Now →
        </button>
      </div>
    </div>
  );
}

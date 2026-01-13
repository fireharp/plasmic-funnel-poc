import React, { useState, useEffect } from "react";
import { useFunnelContext, useFunnelNavigation } from "../src/context/FunnelContext";

/**
 * TestFunnel_QuizStep - Generic quiz step component
 * 
 * This ONE component handles ALL quiz steps.
 * Question type, content, and options come from CMS config.
 */
export default function TestFunnel_QuizStep() {
  const { formData, setFormData } = useFunnelContext();
  const { currentPage, goNext, goBack } = useFunnelNavigation();
  
  // Local state for current answer
  const answerKey = `step_${currentPage?.stepNum}_answer`;
  const [singleAnswer, setSingleAnswer] = useState<string>(formData[answerKey] || "");
  const [multiAnswers, setMultiAnswers] = useState<string[]>(formData[answerKey] || []);

  const questionType = currentPage?.questionType || "single-select";
  const question = currentPage?.question || "Question not configured";
  const options = currentPage?.options || [];
  const stepNum = currentPage?.stepNum || 0;

  useEffect(() => {
    console.group(`🎯 Quiz Step ${stepNum}`);
    console.log("Question Type:", questionType);
    console.log("Question:", question);
    console.log("Options:", options);
    console.log("Current Answer:", formData[answerKey]);
    console.groupEnd();
  }, [stepNum, questionType, question, options, formData, answerKey]);

  const handleSingleSelect = (option: string) => {
    setSingleAnswer(option);
    setFormData(answerKey, option);
  };

  const handleMultiSelect = (option: string) => {
    const newAnswers = multiAnswers.includes(option)
      ? multiAnswers.filter(a => a !== option)
      : [...multiAnswers, option];
    setMultiAnswers(newAnswers);
    setFormData(answerKey, newAnswers);
  };

  const canProceed = questionType === "single-select" 
    ? !!singleAnswer 
    : multiAnswers.length > 0;

  return (
    <div style={{
      maxWidth: "700px",
      margin: "40px auto",
      padding: "40px"
    }}>
      {/* Step indicator */}
      <div style={{ 
        fontSize: "14px", 
        color: "#666", 
        marginBottom: "24px",
        fontWeight: "500"
      }}>
        Step {stepNum}
      </div>

      {/* Question */}
      <h1 style={{ 
        fontSize: "32px", 
        fontWeight: "bold", 
        marginBottom: "32px",
        lineHeight: "1.3"
      }}>
        {question}
      </h1>

      {/* Options */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "32px" }}>
        {options.map((option, index) => (
          <label
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "16px",
              border: "2px solid",
              borderColor: (
                questionType === "single-select" 
                  ? singleAnswer === option 
                  : multiAnswers.includes(option)
              ) ? "#0066cc" : "#e5e5e5",
              borderRadius: "8px",
              cursor: "pointer",
              background: (
                questionType === "single-select" 
                  ? singleAnswer === option 
                  : multiAnswers.includes(option)
              ) ? "#f0f9ff" : "white",
              transition: "all 0.2s"
            }}
          >
            <input
              type={questionType === "single-select" ? "radio" : "checkbox"}
              checked={
                questionType === "single-select"
                  ? singleAnswer === option
                  : multiAnswers.includes(option)
              }
              onChange={() => {
                if (questionType === "single-select") {
                  handleSingleSelect(option);
                } else {
                  handleMultiSelect(option);
                }
              }}
              style={{ marginRight: "12px", width: "20px", height: "20px" }}
            />
            <span style={{ fontSize: "16px" }}>{option}</span>
          </label>
        ))}
      </div>

      {/* Config display */}
      <div style={{ 
        background: "#f5f5f5", 
        padding: "16px", 
        borderRadius: "8px",
        marginBottom: "24px",
        fontSize: "14px"
      }}>
        <div style={{ fontWeight: "600", marginBottom: "8px" }}>
          CMS Configuration:
        </div>
        <div style={{ fontFamily: "monospace", fontSize: "12px" }}>
          Question Type: <code>{questionType}</code>
        </div>
        <div style={{ fontFamily: "monospace", fontSize: "12px" }}>
          Options Count: {options.length}
        </div>
      </div>

      {/* Navigation */}
      <div style={{ 
        display: "flex", 
        gap: "16px",
        paddingTop: "24px",
        borderTop: "2px solid #e5e5e5"
      }}>
        {currentPage?.prevPageType && (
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
        )}
        
        <button
          onClick={goNext}
          disabled={!canProceed}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            border: "none",
            borderRadius: "8px",
            background: canProceed ? "#0066cc" : "#ccc",
            color: "white",
            cursor: canProceed ? "pointer" : "not-allowed",
            fontWeight: "600",
            flex: 1
          }}
        >
          {currentPage?.nextPageType === "email" ? "Continue to Lead Capture →" : "Next Step →"}
        </button>
      </div>
    </div>
  );
}

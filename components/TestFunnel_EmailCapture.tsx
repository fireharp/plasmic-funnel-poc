import React, { useState, useEffect } from "react";
import { useFunnelContext, useFunnelNavigation } from "../src/context/FunnelContext";

/**
 * TestFunnel_EmailCapture - Lead capture page
 * 
 * This is where users transition from ANONYMOUS to IDENTIFIED.
 * The email becomes the user identifier for the entire funnel.
 */
export default function TestFunnel_EmailCapture() {
  const { formData, setFormData } = useFunnelContext();
  const { goNext, goBack } = useFunnelNavigation();
  
  const [email, setEmail] = useState<string>(formData.email || "");
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValid(emailRegex.test(email));
  }, [email]);

  useEffect(() => {
    console.group("📧 Lead Capture - User Identification Point");
    console.log("Current email:", formData.email || "(not captured yet)");
    console.log("User status:", formData.email ? "IDENTIFIED" : "ANONYMOUS");
    console.groupEnd();
  }, [formData.email]);

  const handleSubmit = () => {
    setFormData("email", email);
    console.log("🎯 USER IDENTIFIED:", email);
    goNext();
  };

  return (
    <div style={{
      maxWidth: "600px",
      margin: "60px auto",
      padding: "40px"
    }}>
      {/* Identification badge */}
      <div style={{
        display: "inline-block",
        background: "#fef3c7",
        color: "#92400e",
        padding: "8px 16px",
        borderRadius: "20px",
        fontSize: "14px",
        fontWeight: "600",
        marginBottom: "24px"
      }}>
        🔒 User Identification Point
      </div>

      <h1 style={{ 
        fontSize: "36px", 
        fontWeight: "bold", 
        marginBottom: "16px",
        lineHeight: "1.2"
      }}>
        Get Your Personalized Results
      </h1>
      
      <p style={{ fontSize: "18px", color: "#666", marginBottom: "32px" }}>
        Enter your email to receive your customized recommendations and exclusive offers.
      </p>

      {/* Status indicator */}
      <div style={{
        background: "#f0f9ff",
        border: "2px solid #0284c7",
        borderRadius: "8px",
        padding: "20px",
        marginBottom: "32px"
      }}>
        <div style={{ fontWeight: "600", marginBottom: "8px", color: "#0369a1" }}>
          What happens next:
        </div>
        <ul style={{ 
          paddingLeft: "20px",
          lineHeight: "1.8",
          color: "#0369a1",
          fontSize: "14px"
        }}>
          <li>You transition from <strong>anonymous</strong> to <strong>identified</strong></li>
          <li>Your email becomes your unique identifier</li>
          <li>All quiz data is associated with your email</li>
          <li>This enables personalized results and follow-up</li>
        </ul>
      </div>

      {/* Email form */}
      <div style={{ marginBottom: "32px" }}>
        <label style={{ 
          display: "block",
          fontSize: "16px", 
          fontWeight: "600", 
          marginBottom: "12px" 
        }}>
          Email Address
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          style={{
            width: "100%",
            padding: "16px",
            fontSize: "16px",
            border: "2px solid #ddd",
            borderRadius: "8px",
            outline: "none",
            borderColor: email && isValid ? "#10b981" : email ? "#ef4444" : "#ddd"
          }}
        />
        {email && !isValid && (
          <div style={{ color: "#ef4444", fontSize: "14px", marginTop: "8px" }}>
            Please enter a valid email address
          </div>
        )}
      </div>

      {/* Privacy note */}
      <div style={{ 
        fontSize: "12px", 
        color: "#999", 
        marginBottom: "24px",
        lineHeight: "1.6"
      }}>
        We respect your privacy. Your email will only be used to send your results and relevant updates.
        You can unsubscribe at any time.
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
          onClick={handleSubmit}
          disabled={!isValid}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            border: "none",
            borderRadius: "8px",
            background: isValid ? "#0066cc" : "#ccc",
            color: "white",
            cursor: isValid ? "pointer" : "not-allowed",
            fontWeight: "600",
            flex: 1
          }}
        >
          Get My Results →
        </button>
      </div>

      {/* Debug info */}
      <div style={{
        marginTop: "32px",
        padding: "16px",
        background: "#f5f5f5",
        borderRadius: "8px",
        fontSize: "13px",
        fontFamily: "monospace"
      }}>
        <div style={{ fontWeight: "600", marginBottom: "8px" }}>Debug Info:</div>
        <div>Current Status: {formData.email ? "✅ IDENTIFIED" : "❌ ANONYMOUS"}</div>
        {formData.email && <div>User Email: {formData.email}</div>}
      </div>
    </div>
  );
}

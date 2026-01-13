import React, { useEffect } from "react";
import { useFunnelContext } from "../src/context/FunnelContext";

/**
 * TestFunnel_Order - Thank you / Order confirmation page
 * 
 * Final page showing order confirmation and full summary.
 */
export default function TestFunnel_Order() {
  const { formData, attribution, clearFormData } = useFunnelContext();

  useEffect(() => {
    console.group("🎉 Order Confirmation");
    console.log("User Email:", formData.email);
    console.log("Program:", formData.step_1_answer);
    console.log("Payment Method:", formData.payment_method);
    console.log("Attribution:", attribution);
    console.log("Complete Form Data:", formData);
    console.groupEnd();
  }, [formData, attribution]);

  const handleStartOver = () => {
    if (confirm("This will clear all funnel data. Continue?")) {
      clearFormData();
      sessionStorage.clear();
      window.location.href = "/test-funnel";
    }
  };

  return (
    <div style={{
      maxWidth: "700px",
      margin: "60px auto",
      padding: "40px",
      textAlign: "center"
    }}>
      {/* Success icon */}
      <div style={{
        width: "80px",
        height: "80px",
        background: "#10b981",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 24px",
        fontSize: "40px"
      }}>
        ✓
      </div>

      <h1 style={{ 
        fontSize: "36px", 
        fontWeight: "bold", 
        marginBottom: "16px"
      }}>
        Thank You!
      </h1>
      
      <p style={{ fontSize: "18px", color: "#666", marginBottom: "40px" }}>
        Your order has been confirmed and sent to <strong>{formData.email}</strong>
      </p>

      {/* Order details */}
      <div style={{
        background: "#f5f5f5",
        borderRadius: "8px",
        padding: "24px",
        marginBottom: "32px",
        textAlign: "left"
      }}>
        <div style={{ fontWeight: "600", marginBottom: "16px", fontSize: "18px" }}>
          Order Details
        </div>
        
        <div style={{ marginBottom: "12px" }}>
          <div style={{ fontSize: "14px", color: "#666" }}>Program</div>
          <div style={{ fontSize: "16px", fontWeight: "500" }}>
            {formData.step_1_answer || "Not specified"}
          </div>
        </div>

        <div style={{ marginBottom: "12px" }}>
          <div style={{ fontSize: "14px", color: "#666" }}>Email</div>
          <div style={{ fontSize: "16px", fontWeight: "500" }}>
            {formData.email}
          </div>
        </div>

        {formData.payment_method && (
          <div style={{ marginBottom: "12px" }}>
            <div style={{ fontSize: "14px", color: "#666" }}>Payment Method</div>
            <div style={{ fontSize: "16px", fontWeight: "500" }}>
              Card ending in {formData.payment_method.split("_").pop()}
            </div>
          </div>
        )}

        <div style={{ 
          paddingTop: "16px", 
          borderTop: "2px solid #ddd",
          fontSize: "20px",
          fontWeight: "bold"
        }}>
          Total: $99.00
        </div>
      </div>

      {/* Attribution summary */}
      {attribution && Object.values(attribution).some(v => v) && (
        <div style={{
          background: "#f0f9ff",
          border: "1px solid #0284c7",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "32px",
          textAlign: "left"
        }}>
          <div style={{ fontWeight: "600", marginBottom: "12px", color: "#0369a1" }}>
            Attribution Data (for analytics)
          </div>
          <div style={{ fontSize: "13px", fontFamily: "monospace", color: "#0369a1" }}>
            {attribution.utm_source && <div>Source: {attribution.utm_source}</div>}
            {attribution.utm_campaign && <div>Campaign: {attribution.utm_campaign}</div>}
            {attribution.utm_medium && <div>Medium: {attribution.utm_medium}</div>}
            {attribution.referrer && <div>Referrer: {attribution.referrer}</div>}
          </div>
        </div>
      )}

      {/* All collected data */}
      <details style={{ marginBottom: "32px", textAlign: "left" }}>
        <summary style={{ 
          cursor: "pointer", 
          fontWeight: "600",
          padding: "12px",
          background: "#f5f5f5",
          borderRadius: "8px"
        }}>
          View Complete Funnel Data (Developer)
        </summary>
        <pre style={{
          marginTop: "12px",
          padding: "16px",
          background: "#1e1e1e",
          color: "#d4d4d4",
          borderRadius: "8px",
          overflow: "auto",
          fontSize: "12px",
          fontFamily: "monospace"
        }}>
          {JSON.stringify({
            formData,
            attribution,
            sessionStorage: {
              attribution: sessionStorage.getItem("funnel_attribution"),
              experiments: sessionStorage.getItem("funnel_experiments"),
              formData: sessionStorage.getItem("funnel_test-funnel_data"),
            }
          }, null, 2)}
        </pre>
      </details>

      {/* What's next */}
      <div style={{
        background: "white",
        border: "2px solid #e5e5e5",
        borderRadius: "8px",
        padding: "24px",
        marginBottom: "32px",
        textAlign: "left"
      }}>
        <div style={{ fontWeight: "600", marginBottom: "12px" }}>
          What happens next?
        </div>
        <ul style={{ lineHeight: "1.8", fontSize: "15px" }}>
          <li>Check your email for order confirmation</li>
          <li>You'll receive login credentials within 24 hours</li>
          <li>Download the mobile app to get started</li>
          <li>Our team will reach out to schedule your kickoff call</li>
        </ul>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
        <a
          href="/"
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            background: "white",
            textDecoration: "none",
            color: "#333",
            display: "inline-block"
          }}
        >
          ← Back to Home
        </a>
        
        <button
          onClick={handleStartOver}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            background: "white",
            cursor: "pointer"
          }}
        >
          Test Again (Clear Data)
        </button>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import { useFunnelContext, useFunnelNavigation } from "../src/context/FunnelContext";

/**
 * TestFunnel_Checkout - Payment form (mocked)
 * 
 * Shows how to integrate a payment form in the funnel.
 * In production, this would integrate with Stripe/PayPal/etc.
 */
export default function TestFunnel_Checkout() {
  const { formData, setFormData } = useFunnelContext();
  const { goNext, goBack } = useFunnelNavigation();
  
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    console.group("💳 Checkout Page");
    console.log("User:", formData.email);
    console.log("Selected Program:", formData.step_1_answer);
    console.groupEnd();
  }, [formData]);

  const isFormValid = cardNumber.length === 19 && expiry.length === 5 && cvc.length === 3;

  const handleCardNumberChange = (value: string) => {
    // Format: 1234 5678 9012 3456
    const formatted = value
      .replace(/\s/g, "")
      .replace(/(\d{4})/g, "$1 ")
      .trim()
      .slice(0, 19);
    setCardNumber(formatted);
  };

  const handleExpiryChange = (value: string) => {
    // Format: MM/YY
    const formatted = value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "$1/$2")
      .slice(0, 5);
    setExpiry(formatted);
  };

  const handleSubmit = async () => {
    setIsProcessing(true);
    
    // Mock payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setFormData("payment_completed", true);
    setFormData("payment_method", "card_ending_" + cardNumber.slice(-4));
    
    console.log("✅ Payment processed successfully (MOCK)");
    setIsProcessing(false);
    goNext();
  };

  return (
    <div style={{
      maxWidth: "600px",
      margin: "40px auto",
      padding: "40px"
    }}>
      <h1 style={{ 
        fontSize: "36px", 
        fontWeight: "bold", 
        marginBottom: "16px",
        lineHeight: "1.2"
      }}>
        Complete Your Purchase
      </h1>
      
      <p style={{ fontSize: "16px", color: "#666", marginBottom: "32px" }}>
        Secure checkout - Your information is encrypted and safe.
      </p>

      {/* Order summary */}
      <div style={{
        background: "#f5f5f5",
        borderRadius: "8px",
        padding: "20px",
        marginBottom: "32px"
      }}>
        <div style={{ fontWeight: "600", marginBottom: "12px" }}>
          Order Summary
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
          <span>Program ({formData.step_1_answer})</span>
          <span style={{ fontWeight: "600" }}>$99.00</span>
        </div>
        <div style={{ 
          paddingTop: "12px", 
          borderTop: "1px solid #ddd",
          display: "flex", 
          justifyContent: "space-between",
          fontSize: "18px",
          fontWeight: "bold"
        }}>
          <span>Total</span>
          <span>$99.00</span>
        </div>
      </div>

      {/* Mock payment warning */}
      <div style={{
        background: "#fef3c7",
        border: "2px solid #f59e0b",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "24px"
      }}>
        <div style={{ fontSize: "14px", color: "#92400e", fontWeight: "600", marginBottom: "4px" }}>
          🧪 Mock Payment Form
        </div>
        <div style={{ fontSize: "13px", color: "#92400e" }}>
          This is a test. No real payment will be processed. Use any card number.
        </div>
      </div>

      {/* Payment form */}
      <div style={{ marginBottom: "24px" }}>
        <label style={{ 
          display: "block",
          fontSize: "14px", 
          fontWeight: "600", 
          marginBottom: "8px" 
        }}>
          Card Number
        </label>
        <input
          type="text"
          value={cardNumber}
          onChange={(e) => handleCardNumberChange(e.target.value)}
          placeholder="1234 5678 9012 3456"
          style={{
            width: "100%",
            padding: "14px",
            fontSize: "16px",
            border: "2px solid #ddd",
            borderRadius: "8px",
            fontFamily: "monospace"
          }}
        />
      </div>

      <div style={{ display: "flex", gap: "16px", marginBottom: "32px" }}>
        <div style={{ flex: 1 }}>
          <label style={{ 
            display: "block",
            fontSize: "14px", 
            fontWeight: "600", 
            marginBottom: "8px" 
          }}>
            Expiry Date
          </label>
          <input
            type="text"
            value={expiry}
            onChange={(e) => handleExpiryChange(e.target.value)}
            placeholder="MM/YY"
            style={{
              width: "100%",
              padding: "14px",
              fontSize: "16px",
              border: "2px solid #ddd",
              borderRadius: "8px",
              fontFamily: "monospace"
            }}
          />
        </div>
        
        <div style={{ flex: 1 }}>
          <label style={{ 
            display: "block",
            fontSize: "14px", 
            fontWeight: "600", 
            marginBottom: "8px" 
          }}>
            CVC
          </label>
          <input
            type="text"
            value={cvc}
            onChange={(e) => setCvc(e.target.value.slice(0, 3))}
            placeholder="123"
            style={{
              width: "100%",
              padding: "14px",
              fontSize: "16px",
              border: "2px solid #ddd",
              borderRadius: "8px",
              fontFamily: "monospace"
            }}
          />
        </div>
      </div>

      {/* Integration note */}
      <div style={{
        fontSize: "12px",
        color: "#666",
        marginBottom: "24px",
        padding: "12px",
        background: "#f5f5f5",
        borderRadius: "4px"
      }}>
        <strong>To integrate real payment:</strong> Replace this form with Stripe Elements, PayPal, or your payment processor's SDK.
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
          disabled={isProcessing}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            background: "white",
            cursor: isProcessing ? "not-allowed" : "pointer",
            opacity: isProcessing ? 0.5 : 1
          }}
        >
          ← Back
        </button>
        
        <button
          onClick={handleSubmit}
          disabled={!isFormValid || isProcessing}
          style={{
            padding: "16px 32px",
            fontSize: "18px",
            border: "none",
            borderRadius: "8px",
            background: (isFormValid && !isProcessing) ? "#10b981" : "#ccc",
            color: "white",
            cursor: (isFormValid && !isProcessing) ? "pointer" : "not-allowed",
            fontWeight: "600",
            flex: 1
          }}
        >
          {isProcessing ? "Processing..." : "Complete Purchase"}
        </button>
      </div>
    </div>
  );
}

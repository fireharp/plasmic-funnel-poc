import React from "react";

/**
 * Simple homepage showing available test funnels
 */
export default function FunnelList() {
  const funnels = [
    { 
      slug: "test-funnel", 
      name: "Test Funnel",
      description: "Complete test with quiz, email, results, checkout"
    },
    { 
      slug: "elias-funnel", 
      name: "Elias Funnel",
      description: "Fitness goals and workout preferences"
    },
    { 
      slug: "john-funnel", 
      name: "John Funnel",
      description: "Nutrition and diet planning"
    },
    { 
      slug: "luke-funnel", 
      name: "Luke Funnel",
      description: "Wellness and mental health"
    },
  ];

  return (
    <div style={{
      maxWidth: "900px",
      margin: "60px auto",
      padding: "40px"
    }}>
      <h1 style={{ 
        fontSize: "48px", 
        fontWeight: "bold", 
        marginBottom: "16px" 
      }}>
        Test Funnels
      </h1>
      
      <p style={{ fontSize: "18px", color: "#666", marginBottom: "40px" }}>
        Select a funnel to test the complete flow
      </p>

      <div style={{ 
        display: "grid", 
        gap: "24px",
        marginBottom: "40px"
      }}>
        {funnels.map(funnel => (
          <a
            key={funnel.slug}
            href={`/${funnel.slug}`}
            style={{
              display: "block",
              padding: "24px",
              border: "2px solid #e5e5e5",
              borderRadius: "12px",
              textDecoration: "none",
              color: "inherit",
              transition: "all 0.2s",
              background: "white"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#0066cc";
              e.currentTarget.style.background = "#f0f9ff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#e5e5e5";
              e.currentTarget.style.background = "white";
            }}
          >
            <div style={{ 
              fontSize: "24px", 
              fontWeight: "600", 
              marginBottom: "8px" 
            }}>
              {funnel.name}
            </div>
            <div style={{ fontSize: "16px", color: "#666" }}>
              {funnel.description}
            </div>
            <div style={{ 
              marginTop: "12px",
              fontSize: "14px",
              color: "#0066cc",
              fontWeight: "500"
            }}>
              Start funnel →
            </div>
          </a>
        ))}
      </div>

      <div style={{
        padding: "24px",
        background: "#f5f5f5",
        borderRadius: "8px",
        fontSize: "14px",
        lineHeight: "1.6"
      }}>
        <div style={{ fontWeight: "600", marginBottom: "8px" }}>
          📝 Each funnel includes:
        </div>
        <ul style={{ paddingLeft: "20px" }}>
          <li>2 quiz steps (single/multi-select) - CMS-configured</li>
          <li>Email capture page (identification point)</li>
          <li>Results page with personalized offer</li>
          <li>Checkout page with mock payment</li>
          <li>Thank you / order confirmation</li>
        </ul>
        <div style={{ marginTop: "12px", fontSize: "13px", color: "#666" }}>
          Add <code>?debug=1</code> to any URL to see verbose logging and attribution data
        </div>
      </div>
    </div>
  );
}

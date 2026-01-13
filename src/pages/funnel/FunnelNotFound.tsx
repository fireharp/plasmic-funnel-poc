import { useParams } from "react-router-dom";

/**
 * FunnelNotFound handles catch-all routes within a funnel.
 * This provides a funnel-scoped 404 page.
 */
export function FunnelNotFound() {
  const { funnelSlug } = useParams<{ funnelSlug: string }>();

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "60vh",
      padding: "40px",
      textAlign: "center",
    }}>
      <h1 style={{ fontSize: "48px", fontWeight: "bold", marginBottom: "16px" }}>
        404
      </h1>
      <p style={{ fontSize: "18px", color: "#666", marginBottom: "24px" }}>
        This page doesn't exist in the funnel.
      </p>
      <a
        href={`/${funnelSlug}`}
        style={{
          color: "#0066cc",
          textDecoration: "none",
          fontSize: "16px",
        }}
      >
        ← Back to funnel start
      </a>
    </div>
  );
}

import React, { ReactNode } from "react";
import { useFunnelContext } from "../../src/context/FunnelContext";

/**
 * FunnelGuard conditionally renders children based on form data.
 * Useful for showing/hiding content or blocking navigation until conditions are met.
 */
export interface FunnelGuardProps {
  requiredFields?: string[];
  children?: ReactNode;
  fallback?: ReactNode;
  className?: string;
}

export function FunnelGuard({
  requiredFields = [],
  children,
  fallback,
  className,
}: FunnelGuardProps) {
  const { formData } = useFunnelContext();

  // Check if all required fields have values
  const allFieldsFilled = requiredFields.every(field => {
    const value = formData[field];
    return value !== undefined && value !== null && value !== "";
  });

  if (!allFieldsFilled) {
    return fallback ? <div className={className}>{fallback}</div> : null;
  }

  return <div className={className}>{children}</div>;
}

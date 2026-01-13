import React, { useEffect, useState } from "react";
import { useFunnelContext } from "../../src/context/FunnelContext";

/**
 * FunnelFormField is an input that automatically saves to funnel context.
 * Designers can use this to capture form data that persists across pages.
 */
export interface FunnelFormFieldProps {
  fieldKey: string;
  label?: string;
  placeholder?: string;
  type?: "text" | "email" | "tel" | "number";
  required?: boolean;
  className?: string;
  onChange?: (value: string) => void;
}

export function FunnelFormField({
  fieldKey,
  label,
  placeholder,
  type = "text",
  required = false,
  className,
  onChange,
}: FunnelFormFieldProps) {
  const { formData, setFormData } = useFunnelContext();
  const [value, setValue] = useState(formData[fieldKey] || "");

  // Load initial value from context
  useEffect(() => {
    setValue(formData[fieldKey] || "");
  }, [formData, fieldKey]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    setFormData(fieldKey, newValue);
    onChange?.(newValue);
  };

  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {label && (
        <label style={{ fontSize: "14px", fontWeight: "500", color: "#333" }}>
          {label}
          {required && <span style={{ color: "#e00" }}> *</span>}
        </label>
      )}
      
      <input
        type={type}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
        style={{
          padding: "12px",
          fontSize: "16px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          outline: "none",
        }}
      />
    </div>
  );
}

import type { FallbackProps } from "react-error-boundary";

const ErrorFallback = ({ error, resetErrorBoundary }: FallbackProps) => {
  return (
    <div
      style={{
        padding: "24px",
        background: "#fff",
        border: "1px solid #fecdd3",
        borderRadius: "8px",
        textAlign: "center",
      }}
    >
      <p style={{ color: "#e11d48", fontWeight: 600, marginBottom: "8px" }}>
        Something went wrong
      </p>
      <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "8px" }}>
        {error instanceof Error ? error.message : "Unknown error"}
      </p>

      <button
        onClick={resetErrorBoundary}
        style={{
          padding: "8px 16px",
          background: "#e11d48",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Try Again
      </button>
    </div>
  );
};

export default ErrorFallback;

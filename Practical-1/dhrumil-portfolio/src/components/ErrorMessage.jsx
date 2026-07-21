import React from "react";

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box">
      <h3>Failed to Load Repositories</h3>
      <p>{message || "An unexpected error occurred."}</p>
      {onRetry && (
        <button className="retry-btn" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;

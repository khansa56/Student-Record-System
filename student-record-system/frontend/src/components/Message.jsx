import React from "react";

const Message = ({ type = "info", text, onClose }) => {
  if (!text) return null;
  return (
    <div className={`alert alert-${type} alert-dismissible fade show`} role="alert">
      {text}
      {onClose && (
        <button type="button" className="btn-close" onClick={onClose}></button>
      )}
    </div>
  );
};

export default Message;
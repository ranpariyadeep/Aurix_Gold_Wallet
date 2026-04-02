export const ErrorAlert = ({ message, onClose }) => {
  if (!message || (Array.isArray(message) && message.length === 0)) return null;

  return (
    <div className="alert alert-error">
      <span>⚠️</span>
      <div>
        <strong>Error</strong>
        {Array.isArray(message) ? (
          <ul>
            {message.map((error, idx) => (
              <li key={idx}>{error}</li>
            ))}
          </ul>
        ) : (
          <p>{message}</p>
        )}
      </div>
      {onClose && (
        <button onClick={onClose} style={{ marginLeft: 'auto', cursor: 'pointer' }}>
          ✕
        </button>
      )}
    </div>
  );
};

export default ErrorAlert;

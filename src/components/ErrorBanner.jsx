function ErrorBanner({ message, onDismiss, onRetry }) {
  if (!message) return null;

  return (
    <div className="banner" role="alert">
      <span>{message}</span>
      <div className="banner-actions">
        {onRetry && (
          <button type="button" className="btn-link" onClick={onRetry}>
            Try again
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            className="btn-link"
            onClick={onDismiss}
            aria-label="Dismiss error"
          >
            Dismiss
          </button>
        )}
      </div>
    </div>
  );
}

export default ErrorBanner;

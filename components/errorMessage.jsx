export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status status-error" role="alert">
      <p>Сталася помилка: {message}</p>
      {onRetry && (
        <button className="btn" onClick={onRetry}>
          Спробувати ще раз
        </button>
      )}
    </div>
  );
}
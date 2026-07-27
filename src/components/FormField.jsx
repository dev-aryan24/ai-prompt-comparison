export default function FormField({
  id,
  label,
  error,
  children
}) {
  return (
    <div className="form-group">
      <label htmlFor={id}>
        {label}
      </label>

      {children}

      {error && (
        <p
          className="error"
          role="alert"
        >
          {error.message}
        </p>
      )}
    </div>
  );
}
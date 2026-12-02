export default function Toast({ message, onClose }) {
  if (!message) return null
  return <div className="toast-message" role="status"><i className="bi bi-check-circle-fill" />{message}<button onClick={onClose} aria-label="Fechar">×</button></div>
}

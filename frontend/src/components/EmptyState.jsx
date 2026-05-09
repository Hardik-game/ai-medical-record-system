const EmptyState = ({ title, text, action }) => (
  <div className="empty-state">
    <strong>{title}</strong>
    <p>{text}</p>
    {action}
  </div>
);

export default EmptyState;

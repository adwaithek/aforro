function ChartCard({ title, children, className = '' }) {
  return (
    <div className={`chart-card ${className}`}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export default ChartCard;
function StatCard({
  icon,
  value,
  title,
  subtitle,
  bgColor,
}) {
  return (
    <div
      className="stat-card"
      style={{ backgroundColor: bgColor }}
    >
      <div className="stat-icon">{icon}</div>
      <h2>{value}</h2>
      <h4>{title}</h4>
      <p>{subtitle}</p>
    </div>
  );
}

export default StatCard;
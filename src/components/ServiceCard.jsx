export function ServiceCard({ service, activeService, onSelect }) {
  const Icon = service.icon;
  const isActive = activeService?.id === service.id;

  return (
    <div
      onClick={() => onSelect(service)}
      className="service-card"
      style={{
        borderColor: isActive ? service.color : 'rgba(255,255,255,0.1)',
        boxShadow: isActive ? `0 0 30px ${service.color}40` : 'none'
      }}
    >
      <div className="service-icon" style={{ color: service.color }}>
        <Icon size={32} strokeWidth={1.5} />
      </div>
      <h3 style={{ color: service.color }}>{service.name}</h3>
      <p>{service.description}</p>
      {isActive && (
        <div className="active-indicator" style={{ background: service.color }} />
      )}
    </div>
  );
}

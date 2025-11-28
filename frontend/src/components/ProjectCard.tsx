interface ProjectCardProps {
  title: string;
  category: string;
  status?: string;
  description?: string;
  tasks?: number;
  onClick?: () => void;
}

export const ProjectCard = ({ 
  title, 
  category, 
  status, 
  description, 
  tasks,
  onClick 
}: ProjectCardProps) => {
  return (
    <div 
      className="card" 
      onClick={onClick}
      style={{ 
        cursor: onClick ? 'pointer' : 'default',
        minHeight: '200px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ fontSize: '16px', marginBottom: '4px', color: 'var(--text-primary)' }}>
            {title}
          </h3>
          <span style={{ 
            fontSize: '12px', 
            color: 'var(--text-tertiary)',
            textTransform: 'uppercase',
            fontWeight: 600,
            letterSpacing: '0.5px'
          }}>
            {category}
          </span>
        </div>
        {status && (
          <span style={{
            padding: '4px 8px',
            backgroundColor: 'var(--primary-blue-light)',
            color: 'var(--success)',
            borderRadius: '3px',
            fontSize: '11px',
            fontWeight: 600,
            textTransform: 'uppercase'
          }}>
            {status}
          </span>
        )}
      </div>

      {description && (
        <p style={{ 
          fontSize: '14px', 
          color: 'var(--text-secondary)',
          lineHeight: '1.5',
          flex: 1
        }}>
          {description}
        </p>
      )}

      {tasks !== undefined && (
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px',
          fontSize: '12px',
          color: 'var(--text-tertiary)',
          marginTop: 'auto',
          paddingTop: '12px',
          borderTop: '1px solid var(--border-color)'
        }}>
          <span>📋</span>
          <span>{tasks} tasks</span>
        </div>
      )}
    </div>
  );
};


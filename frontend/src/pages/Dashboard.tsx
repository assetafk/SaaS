import { ProjectCard } from '../components/ProjectCard';

export const Dashboard = () => {
  return (
    <div style={{ padding: '40px 0', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container">
        <h1 style={{ marginBottom: '8px' }}>Dashboard</h1>
        <p style={{ 
          color: 'var(--text-secondary)',
          marginBottom: '32px',
          fontSize: '16px'
        }}>
          Welcome to your project management workspace
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          marginBottom: '40px'
        }}>
          <ProjectCard
            title="PROJECT AND TASK TRACKING"
            category="Software development"
            status="IN PROGRESS"
            description="Track your development tasks and projects with ease. Manage sprints, epics, and user stories."
            tasks={12}
          />
          <ProjectCard
            title="PLAN AND LAUNCH CAMPAIGNS"
            category="Marketing"
            description="Organize your marketing campaigns and track their progress. Schedule content and measure results."
            tasks={8}
          />
          <ProjectCard
            title="TURN IDEAS INTO DELIVERY"
            category="Project management"
            description="Transform your ideas into actionable projects. Break down work into manageable tasks."
            tasks={15}
          />
          <ProjectCard
            title="MANAGE AND TRACK REQUESTS"
            category="IT"
            description="Handle IT requests and track their resolution. Manage tickets and support workflows."
            tasks={5}
          />
        </div>
      </div>
    </div>
  );
};


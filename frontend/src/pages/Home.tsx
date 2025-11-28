import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { ProjectCard } from '../components/ProjectCard';

export const Home = () => {
  const { isAuthenticated } = useAuthStore();

  if (isAuthenticated) {
    return <HomeAuthenticated />;
  }

  return (
    <div>
      {/* Banner */}
      <div style={{
        backgroundColor: 'var(--primary-blue)',
        color: 'white',
        padding: '12px 0',
        textAlign: 'center',
        fontSize: '14px'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>🎉 New: AI-powered project management is here!</span>
          <button style={{
            background: 'transparent',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '18px',
            padding: '0 8px'
          }}>×</button>
        </div>
      </div>

      {/* Hero Section */}
      <section style={{
        padding: '80px 0',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
      }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <h1 style={{ 
            fontSize: '3.5rem', 
            fontWeight: 700, 
            marginBottom: '24px',
            color: 'var(--text-primary)',
            lineHeight: '1.1'
          }}>
            Focus on outcomes, not admin
          </h1>
          <p style={{ 
            fontSize: '1.25rem', 
            color: 'var(--text-secondary)',
            marginBottom: '40px',
            lineHeight: '1.6'
          }}>
            AI-powered project management that removes the work around work.
          </p>

          <div style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '24px'
          }}>
            <input
              type="email"
              placeholder="Work email"
              className="input"
              style={{ maxWidth: '300px', padding: '12px 16px', fontSize: '16px' }}
            />
            <Link to="/register" className="btn btn-primary btn-large">
              Sign up
            </Link>
          </div>

          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '16px', 
            justifyContent: 'center',
            color: 'var(--text-tertiary)',
            fontSize: '14px'
          }}>
            <div style={{ height: '1px', width: '100px', backgroundColor: 'var(--border-color)' }}></div>
            <span>Or continue with</span>
            <div style={{ height: '1px', width: '100px', backgroundColor: 'var(--border-color)' }}></div>
          </div>

          <button className="btn btn-secondary" style={{ marginTop: '16px', padding: '12px 24px' }}>
            <span style={{ marginRight: '8px' }}>🔍</span>
            Google
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '80px 0', backgroundColor: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            <ProjectCard
              title="PROJECT AND TASK TRACKING"
              category="Software development"
              status="IN PROGRESS"
              description="Track your development tasks and projects with ease"
              tasks={12}
            />
            <ProjectCard
              title="PLAN AND LAUNCH CAMPAIGNS"
              category="Marketing"
              description="Organize your marketing campaigns and track their progress"
              tasks={8}
            />
            <ProjectCard
              title="TURN IDEAS INTO DELIVERY"
              category="Project management"
              description="Transform your ideas into actionable projects"
              tasks={15}
            />
            <ProjectCard
              title="MANAGE AND TRACK REQUESTS"
              category="IT"
              description="Handle IT requests and track their resolution"
              tasks={5}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const HomeAuthenticated = () => {
  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        <h1 style={{ marginBottom: '32px' }}>Welcome back!</h1>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          <ProjectCard
            title="My Projects"
            category="Active"
            status="IN PROGRESS"
            description="View and manage your active projects"
            tasks={5}
            onClick={() => window.location.href = '/projects'}
          />
          <ProjectCard
            title="Workspaces"
            category="Collaboration"
            description="Manage your team workspaces"
            tasks={3}
            onClick={() => window.location.href = '/workspaces'}
          />
        </div>
      </div>
    </div>
  );
};


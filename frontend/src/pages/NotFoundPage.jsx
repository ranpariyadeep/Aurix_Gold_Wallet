import { useNavigate } from 'react-router-dom';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h1 style={{ fontSize: '48px', color: 'var(--primary-blue)' }}>404</h1>
      <p style={{ fontSize: '24px', color: 'var(--text-dark)' }}>Page Not Found</p>
      <p style={{ color: 'var(--text-light)', marginBottom: '30px' }}>
        The page you're looking for doesn't exist.
      </p>
      <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
        Go to Dashboard
      </button>
    </div>
  );
};

export default NotFoundPage;

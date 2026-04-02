import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { useAuth } from '../hooks/useAuth';
import { ErrorAlert } from '../components/Common/ErrorAlert';
import './Auth.css';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState([]);

  const validateForm = () => {
    const validationErrors = [];
    if (!formData.firstName.trim()) validationErrors.push('First name is required');
    if (!formData.lastName.trim()) validationErrors.push('Last name is required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) validationErrors.push('Please enter a valid email');
    if (formData.password.length < 8) validationErrors.push('Password must be at least 8 characters');
    if (!/[A-Z]/.test(formData.password)) validationErrors.push('Password must contain at least one uppercase letter');
    if (!/\d/.test(formData.password)) validationErrors.push('Password must contain at least one number');
    if (formData.password !== formData.confirmPassword) validationErrors.push('Passwords do not match');
    return validationErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setErrors([]);

    const clientErrors = validateForm();
    if (clientErrors.length > 0) {
      setErrors(clientErrors);
      return;
    }

    try {
      setLoading(true);
      const response = await authService.register(
        formData.firstName,
        formData.lastName,
        formData.email,
        formData.password,
        formData.confirmPassword
      );

      // Login user
      login(response.user, response.token);
      navigate('/dashboard');
    } catch (err) {
      if (Array.isArray(err.errors)) {
        setErrors(err.errors);
      } else if (err.message) {
        setError(err.message);
      } else {
        setError('Registration failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>✨ Aurix</h1>
          <p>Create Your Gold Wallet</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <ErrorAlert message={errors.length > 0 ? errors : error} />

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">First Name</label>
              <input
                type="text"
                name="firstName"
                className="form-input"
                placeholder="John"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Last Name</label>
              <input
                type="text"
                name="lastName"
                className="form-input"
                placeholder="Doe"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-input"
              placeholder="••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              className="form-input"
              placeholder="••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg btn-full" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account?{' '}
            <a href="/login">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

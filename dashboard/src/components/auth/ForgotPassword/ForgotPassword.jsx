import React, { useState } from 'react';
import sessionApi from '../../../utils/sessionApi';
import ForgotPasswordTemplate from '../../../templates/auth/ForgotPasswordTemplate';
import './ForgotPassword.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setEmail(e.target.value);
    // Clear messages when user starts typing
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await sessionApi.post('/auth/forgot-password', {
        email: email
      });

      // Handle successful request
      if (response.data) {
        setSuccess('Password reset instructions have been sent to your email address.');
        setEmail('');
      }
    } catch (err) {
      // Handle error
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else if (err.response && err.response.status === 404) {
        setError('No account found with this email address');
      } else if (err.code === 'ECONNREFUSED') {
        setError('Unable to connect to server. Please try again later.');
      } else {
        setError('An error occurred. Please try again.');
      }
      console.error('Forgot password error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ForgotPasswordTemplate
      email={email}
      loading={loading}
      error={error}
      success={success}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
    />
  );
};

export default ForgotPassword;
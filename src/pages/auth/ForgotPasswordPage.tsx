import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../api/supabase';
import { ROUTES } from '../../constants';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Alert from '../../components/ui/Alert';

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      setError(error.message);
    } else {
      setSuccess('Password reset link sent! Please check your email.');
    }
    setLoading(false);
  };

  return (
    <Card>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Forgot your password?</h2>
        <p className="text-gray-600">Enter your email to receive a reset link.</p>
      </div>

      {error && <Alert variant="error" title="Error" className="mb-4">{error}</Alert>}
      {success && <Alert variant="success" title="Success" className="mb-4">{success}</Alert>}

      <form onSubmit={handlePasswordReset} className="space-y-4">
        <Input
          label="Email address"
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
        <Button type="submit" loading={loading} className="w-full">
          Send Reset Link
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Remembered your password?{' '}
        <Link to={ROUTES.LOGIN} className="font-medium text-primary-600 hover:text-primary-500">
          Back to login
        </Link>
      </p>
    </Card>
  );
};

export default ForgotPasswordPage;

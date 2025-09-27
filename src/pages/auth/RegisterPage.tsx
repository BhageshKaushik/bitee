import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../api/supabase';
import { ROUTES, USER_ROLES, CONSUMER_TYPES } from '../../constants';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Alert from '../../components/ui/Alert';
import Select from '../../components/forms/Select';
import { UserRole } from '../../types';
import { validatePassword } from '../../utils';
import { motion } from 'framer-motion';

const PasswordStrengthIndicator: React.FC<{ errors: string[] }> = ({ errors }) => {
  if (errors.length === 0) return null;
  return (
    <ul className="text-xs text-gray-500 space-y-1 mt-2">
      {errors.map((error, i) => (
        <li key={i} className="text-error-500">{error}</li>
      ))}
    </ul>
  );
};

const RegisterPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordErrors, setPasswordErrors] = useState<string[]>([]);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>(USER_ROLES.STUDENT as UserRole);
  const [fullName, setFullName] = useState('');
  
  const [institutionName, setInstitutionName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [organizationType, setOrganizationType] = useState(Object.values(CONSUMER_TYPES)[0]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const navigate = useNavigate();

  const handlePasswordChange = (pass: string) => {
    setPassword(pass);
    const { errors } = validatePassword(pass);
    setPasswordErrors(errors);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    const { isValid } = validatePassword(password);
    if (!isValid) {
        setError("Password does not meet the requirements.");
        return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    const { data: signUpData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) {
      setLoading(false);
      setError(authError.message);
      return;
    }

    if (!signUpData.user) {
      setLoading(false);
      setError("Registration failed: could not create user.");
      return;
    }

    const userId = signUpData.user.id;

    const { error: profileError } = await supabase.from('profiles').insert({
      id: userId,
      email,
      full_name: fullName,
      role,
    });

    if (profileError) {
      setLoading(false);
      setError(profileError.message);
      // Consider cleaning up the auth user if profile creation fails
      return;
    }

    let roleSpecificError = null;
    switch (role) {
      case USER_ROLES.PROVIDER:
        ({ error: roleSpecificError } = await supabase.from('providers').insert({ id: userId, institution_name: institutionName }));
        break;
      case USER_ROLES.STUDENT:
        ({ error: roleSpecificError } = await supabase.from('students').insert({ id: userId, student_id: studentId }));
        break;
      case USER_ROLES.CONSUMER:
        ({ error: roleSpecificError } = await supabase.from('consumers').insert({ id: userId, organization_name: organizationName, organization_type: organizationType }));
        break;
    }

    if (roleSpecificError) {
      setLoading(false);
      setError(roleSpecificError.message);
      // Consider cleanup logic here as well
      return;
    }

    setLoading(false);
    setSuccess("Registration successful! Please check your email to verify your account.");
    setTimeout(() => navigate(ROUTES.LOGIN), 5000);
  };

  const roleOptions = [
    { value: USER_ROLES.STUDENT, label: 'I am a Student' },
    { value: USER_ROLES.PROVIDER, label: 'I am a Food Provider' },
    { value: USER_ROLES.CONSUMER, label: 'I am a Food Consumer' },
  ];

  const consumerTypeOptions = Object.values(CONSUMER_TYPES).map(type => ({
      value: type,
      label: type.charAt(0).toUpperCase() + type.slice(1).replace('_', ' ')
  }));

  const renderRoleSpecificFields = () => {
    switch (role) {
      case USER_ROLES.PROVIDER:
        return (
          <motion.div key="provider" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <Input label="Institution Name" value={institutionName} onChange={e => setInstitutionName(e.target.value)} required />
          </motion.div>
        );
      case USER_ROLES.STUDENT:
        return (
          <motion.div key="student" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <Input label="Student ID" value={studentId} onChange={e => setStudentId(e.target.value)} required />
          </motion.div>
        );
      case USER_ROLES.CONSUMER:
        return (
          <motion.div key="consumer" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <Input label="Organization Name" value={organizationName} onChange={e => setOrganizationName(e.target.value)} required />
            <Select label="Organization Type" options={consumerTypeOptions} value={organizationType} onChange={value => setOrganizationType(value)} required />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <Card className="animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Create an account</h2>
        <p className="text-gray-600">Join BiteWise and help reduce food waste.</p>
      </div>

      {error && <Alert variant="error" title="Registration Failed" className="mb-4">{error}</Alert>}
      {success && <Alert variant="success" title="Success" className="mb-4">{success}</Alert>}

      <form onSubmit={handleRegister} className="space-y-4">
        <Select
          label="I am a..."
          options={roleOptions}
          value={role}
          onChange={(value) => setRole(value as UserRole)}
          required
        />
        <Input label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
        <Input label="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <div>
            <Input label="Password" type="password" value={password} onChange={(e) => handlePasswordChange(e.target.value)} required />
            <PasswordStrengthIndicator errors={passwordErrors} />
        </div>
        <Input label="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
        
        {renderRoleSpecificFields()}

        <div className="flex items-start">
            <div className="flex items-center h-5">
                <input id="terms" name="terms" type="checkbox" required className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
            </div>
            <div className="ml-3 text-sm">
                <label htmlFor="terms" className="text-gray-600">I agree to the <Link to="/terms" className="font-medium text-primary-600 hover:text-primary-500">Terms and Conditions</Link></label>
            </div>
        </div>

        <Button type="submit" loading={loading} className="w-full" disabled={loading || passwordErrors.length > 0}>
          Register
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="font-medium text-primary-600 hover:text-primary-500">
          Sign in
        </Link>
      </p>
    </Card>
  );
};

export default RegisterPage;

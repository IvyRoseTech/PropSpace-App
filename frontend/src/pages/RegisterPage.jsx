import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import Button from '../components/ui/Button';
import InputField from '../components/ui/InputField';
import { getErrorMessage, getFieldErrors } from '../utils/errors';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [values, setValues] = useState({ username: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (values.username.trim().length < 3) next.username = 'Username must be at least 3 characters';
    if (!/^\S+@\S+\.\S+$/.test(values.email)) next.email = 'Enter a valid email address';
    if (values.password.length < 8) next.password = 'Password must be at least 8 characters';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await register(values);
      navigate('/', { replace: true });
    } catch (err) {
      setFormError(getErrorMessage(err));
      setErrors((prev) => ({ ...prev, ...getFieldErrors(err) }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-2 font-display text-3xl text-ink">Create an account</h1>
      <p className="mb-8 text-sm text-muted">
        Sign up to list properties, manage your portfolio, and save searches.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded border border-line bg-white p-6">
        {formError && (
          <div className="rounded-sm border border-clay/40 bg-clay/5 px-3 py-2 text-sm text-clay">
            {formError}
          </div>
        )}

        <InputField
          label="Username"
          name="username"
          value={values.username}
          onChange={handleChange}
          error={errors.username}
          required
          placeholder="e.g. jane_doe"
        />
        <InputField
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          required
          placeholder="you@example.com"
        />
        <InputField
          label="Password"
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
          required
          placeholder="At least 8 characters"
        />

        <Button type="submit" loading={submitting} className="mt-2">
          Sign up
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{' '}
        <Link to="/login" className="text-clay underline-offset-2 hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}

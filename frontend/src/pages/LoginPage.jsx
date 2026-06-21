import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import Button from '../components/ui/Button';
import InputField from '../components/ui/InputField';
import { getErrorMessage, getFieldErrors } from '../utils/errors';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);
    try {
      await login(values);
      navigate(from, { replace: true });
    } catch (err) {
      setFormError(getErrorMessage(err));
      setErrors(getFieldErrors(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-2 font-display text-3xl text-ink">Log in</h1>
      <p className="mb-8 text-sm text-muted">
        Access your dashboard to manage listings and account settings.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded border border-line bg-white p-6">
        {formError && (
          <div className="rounded-sm border border-clay/40 bg-clay/5 px-3 py-2 text-sm text-clay">
            {formError}
          </div>
        )}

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
          placeholder="••••••••"
        />

        <Button type="submit" loading={submitting} className="mt-2">
          Log in
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="text-clay underline-offset-2 hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}

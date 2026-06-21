import { useState } from 'react';
import { useAuth } from '../context/useAuth';
import { authApi } from '../api/auth';
import Button from '../components/ui/Button';
import InputField from '../components/ui/InputField';
import { getErrorMessage, getFieldErrors } from '../utils/errors';

export default function AccountPage() {
  const { user, updateUser } = useAuth();

  const [profile, setProfile] = useState({
    username: user?.username || '',
    phone: user?.phone || '',
    avatarUrl: user?.avatarUrl || '',
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [profileMessage, setProfileMessage] = useState('');
  const [profileError, setProfileError] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  const handleProfileChange = (e) => {
    setProfile((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setProfileErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    setProfileMessage('');
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileError('');
    setProfileMessage('');
    setSavingProfile(true);
    try {
      const res = await authApi.updateProfile(profile);
      updateUser(res.data.user);
      setProfileMessage('Profile updated successfully.');
    } catch (err) {
      setProfileError(getErrorMessage(err));
      setProfileErrors(getFieldErrors(err));
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordChange = (e) => {
    setPasswords((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setPasswordErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    setPasswordMessage('');
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordMessage('');

    if (passwords.newPassword.length < 8) {
      setPasswordErrors({ newPassword: 'New password must be at least 8 characters' });
      return;
    }

    setSavingPassword(true);
    try {
      await authApi.changePassword(passwords);
      setPasswordMessage('Password updated successfully.');
      setPasswords({ currentPassword: '', newPassword: '' });
    } catch (err) {
      setPasswordError(getErrorMessage(err));
      setPasswordErrors(getFieldErrors(err));
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Account</p>
      <h1 className="mt-2 mb-8 font-display text-3xl text-ink">Account settings</h1>

      <section className="mb-10">
        <h2 className="mb-4 font-display text-xl text-ink">Profile</h2>
        <form
          onSubmit={handleProfileSubmit}
          className="flex flex-col gap-4 rounded border border-line bg-white p-6"
        >
          {profileMessage && (
            <div className="rounded-sm border border-sage/40 bg-sage/10 px-3 py-2 text-sm text-sage">
              {profileMessage}
            </div>
          )}
          {profileError && (
            <div className="rounded-sm border border-clay/40 bg-clay/5 px-3 py-2 text-sm text-clay">
              {profileError}
            </div>
          )}

          <InputField
            label="Email"
            name="email"
            value={user?.email || ''}
            disabled
            className="opacity-60"
          />
          <InputField
            label="Username"
            name="username"
            value={profile.username}
            onChange={handleProfileChange}
            error={profileErrors.username}
          />
          <InputField
            label="Phone number"
            name="phone"
            value={profile.phone}
            onChange={handleProfileChange}
            error={profileErrors.phone}
            placeholder="e.g. +237 6 00 00 00 00"
          />
          <InputField
            label="Avatar URL"
            name="avatarUrl"
            value={profile.avatarUrl}
            onChange={handleProfileChange}
            error={profileErrors.avatarUrl}
            placeholder="https://example.com/avatar.png"
          />

          <Button type="submit" loading={savingProfile} className="self-start">
            Save profile
          </Button>
        </form>
      </section>

      <section>
        <h2 className="mb-4 font-display text-xl text-ink">Change password</h2>
        <form
          onSubmit={handlePasswordSubmit}
          className="flex flex-col gap-4 rounded border border-line bg-white p-6"
        >
          {passwordMessage && (
            <div className="rounded-sm border border-sage/40 bg-sage/10 px-3 py-2 text-sm text-sage">
              {passwordMessage}
            </div>
          )}
          {passwordError && (
            <div className="rounded-sm border border-clay/40 bg-clay/5 px-3 py-2 text-sm text-clay">
              {passwordError}
            </div>
          )}

          <InputField
            label="Current password"
            name="currentPassword"
            type="password"
            value={passwords.currentPassword}
            onChange={handlePasswordChange}
            error={passwordErrors.currentPassword}
            required
          />
          <InputField
            label="New password"
            name="newPassword"
            type="password"
            value={passwords.newPassword}
            onChange={handlePasswordChange}
            error={passwordErrors.newPassword}
            required
            placeholder="At least 8 characters"
          />

          <Button type="submit" loading={savingPassword} className="self-start">
            Update password
          </Button>
        </form>
      </section>
    </div>
  );
}

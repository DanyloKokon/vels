import { useState, useEffect } from "react";
import { supabase } from "../../utils/supabase";
import { GoPencil } from "react-icons/go";
import { setUser } from "../redux/reducer";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { useSelector } from 'react-redux'

function Account() {
  const reduxUser = useSelector((state) => state.user.user)
  const navigate = useNavigate()
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [nameModalOpen, setNameModalOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordMessage, setPasswordMessage] = useState('');
  const [nameForm, setNameForm] = useState('');
  const [nameMessage, setNameMessage] = useState('');
  const dispatch = useDispatch();
  const [settings, setSettings] = useState(false)

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);

      const { data: { user: authUser }, error: userError } = await supabase.auth.getUser();
      if (userError || !authUser) {
        setProfileData(null);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('username, avatar_url')
        .eq('id', authUser.id)
        .maybeSingle();

      if (!error && data) {
        const normalizedProfile = {
          ...data,
          id: authUser.id,
          username: data.username || authUser.user_metadata?.username || 'Anonymous User',
          avatar_url: data.avatar_url || authUser.user_metadata?.avatar_url || '/default-avatar.png',
        };

        setProfileData(normalizedProfile);
        dispatch(setUser(normalizedProfile));
      } else {
        setProfileData(null);
      }

      setLoading(false);
    }

    loadProfile();
  }, [dispatch]);

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    setPasswordMessage('');

    if (!passwordForm.newPassword) {
      setPasswordMessage('Please enter a new password.');
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordMessage('New passwords must match.');
      return;
    }

    const updatePayload = {
      password: passwordForm.newPassword,
    };
    if (passwordForm.currentPassword) {
      updatePayload.current_password = passwordForm.currentPassword;
    }

    const { error } = await supabase.auth.updateUser(updatePayload);

    if (error) {
      setPasswordMessage(error.message);
      return;
    }

    setPasswordMessage('Password updated successfully.');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setTimeout(() => {
      setPasswordModalOpen(false);
      setPasswordMessage('');
    }, 1200);
  };

  const saveName = async () => {
    setNameMessage('');
    if (!nameForm.trim()) {
      setNameMessage('Name cannot be empty.');
      return;
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();
    if (userError || !user) return;

    const { error } = await supabase
      .from('profiles')
      .update({ username: nameForm.trim() })
      .eq('id', user.id);

    if (error) {
      setNameMessage(error.message);
      return;
    }

    setProfileData((prev) => ({ ...prev, username: nameForm.trim() }));
    setNameModalOpen(false);
    setNameMessage('');
  };

  const signOut = async () => {
    await supabase.auth.signOut()
    localStorage.clear()
    navigate('/')
  }

  return (
    <section className="account-center">
      <div className="profile-card">
        <div className="profile-avatar">
          <img
            src={reduxUser?.avatar_url || profileData?.avatar_url || '/default-avatar.png'}
            alt={reduxUser?.username || profileData?.username ? `${reduxUser?.username || profileData?.username} avatar` : 'User avatar'}
          />
        </div>

        {loading ? (
          <div className="profile-info">
            <p>Loading profile...</p>
          </div>
        ) : profileData ? (
          <div className="profile-info">
            <div className="profile-heading">
              <h2>
                {profileData?.username || 'Anonymous User'}
                <GoPencil
                  style={{ width: '30px', height: '30px', cursor: 'pointer', marginLeft: '5px' }}
                  onClick={() => {
                    setNameForm(profileData?.username || '');
                    setNameModalOpen(true);
                  }}
                />
              </h2>
              <p>Username:{profileData?.userlink}</p>
              <p className="profile-title">Portal member</p>
            </div>

            <div className="profile-fields">
              <button type="button" className="btn password-button" onClick={() => setSettings(true)}>
                Settings
              </button>
            </div>
          </div>
        ) : (
          <div className="profile-info">
            <p>No profile found.</p>
          </div>
        )}
      </div>

      {nameModalOpen && (
        <div className="modal-backdrop" onClick={() => setNameModalOpen(false)}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <h3>Update display name</h3>
            <label htmlFor="name-input">Display name</label>
            <input
              id="name-input"
              type="text"
              value={nameForm}
              onChange={(e) => setNameForm(e.target.value)}
              placeholder="Enter new display name"
            />
            {nameMessage && <p className="modal-message">{nameMessage}</p>}
            <div className="modal-actions">
              <button type="button" className="btn secondary" onClick={() => setNameModalOpen(false)}>
                Cancel
              </button>
              <button type="button" className="btn" onClick={saveName}>
                Save name
              </button>
            </div>
          </div>
        </div>
      )}

      {settings && (
        <div className="modal-backdrop" onClick={() => setSettings(false)}>
          <div className="modal-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }} onClick={(event) => event.stopPropagation()}>
            <h3>Settings</h3>

            <div className="profile-fields" style={{ marginBottom: '20px' }}>
              <button type="button" className="btn password-button" onClick={() => { setNameModalOpen(true); setSettings(false) }}>
                Change Name
              </button>
            </div>
            <div className="profile-fields">
              <button type="button" className="btn password-button" onClick={() => { setPasswordModalOpen(true); setSettings(false) }}>
                Change password
              </button>
            </div>
            <div className="profile-fields">
              <button type="button" className="btn password-button" onClick={() => { signOut(); setSettings(false) }}>
                Log out
              </button>
            </div>
            {nameMessage && <p className="modal-message">{nameMessage}</p>}
            <div className="modal-actions">
              <button type="button" className="btn secondary" onClick={() => setSettings(false)}>
                Close
              </button>

            </div>
          </div>
        </div>
      )}

      {passwordModalOpen && (
        <div className="modal-backdrop" onClick={() => setPasswordModalOpen(false)}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <h3>Change password</h3>
            <form onSubmit={handlePasswordSubmit}>
              <label htmlFor="current-password">Current password</label>
              <input
                id="current-password"
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }))}
                placeholder="Current password"
              />

              <label htmlFor="new-password">New password</label>
              <input
                id="new-password"
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))}
                placeholder="New password"
              />

              <label htmlFor="confirm-password">Confirm new password</label>
              <input
                id="confirm-password"
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                placeholder="Confirm new password"
              />

              {passwordMessage && <p className="modal-message">{passwordMessage}</p>}

              <div className="modal-actions">
                <button type="button" className="btn secondary" onClick={() => setPasswordModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn">
                  Save password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default Account;
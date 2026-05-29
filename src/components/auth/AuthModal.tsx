import './authModal.css';
import {
  Box,
  Button,
  Dialog,
  IconButton,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import LocalCafeRoundedIcon from '@mui/icons-material/LocalCafeRounded';
import { useState } from 'react';
import type { ChangeEvent, FormEvent, KeyboardEvent, SyntheticEvent } from 'react';
import { Dispatch } from '@reduxjs/toolkit';
import { useAppDispatch } from '../../hooks';
import { setAuthMember } from '../../app/screens/myPage/slice';
import MemberService from '../../services/MemberService';
import { LoginInput, Member, MemberInput } from '../../types/member';

type AuthTab = 'login' | 'signup';

type Props = {
  open: boolean;
  onClose: () => void;
};

const actionDispatch = (dispatch: Dispatch) => ({
  setAuthMember: (data: Member | null) => dispatch(setAuthMember(data)),
});

export function AuthModal({ open, onClose }: Props) {
  const dispatch = useAppDispatch();
  const { setAuthMember } = actionDispatch(dispatch);

  const [tab, setTab] = useState<AuthTab>('login');
  const [memberNick, setMemberNick] = useState('');
  const [memberPhone, setMemberPhone] = useState('');
  const [memberPassword, setMemberPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const resetForm = () => {
    setMemberNick('');
    setMemberPhone('');
    setMemberPassword('');
    setError('');
    setSubmitting(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleTabChange = (_e: SyntheticEvent, value: AuthTab) => {
    setTab(value);
    setError('');
  };

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const memberService = new MemberService();

      if (tab === 'signup') {
        if (!memberNick || !memberPhone || !memberPassword) {
          throw new Error('Please fill in username, phone, and password.');
        }

        const signupInput: MemberInput = {
          memberNick,
          memberPhone,
          memberPassword,
        };
        const member = await memberService.signup(signupInput);
        setAuthMember(member);
      } else {
        if (!memberNick || !memberPassword) {
          throw new Error('Please fill in username and password.');
        }

        const loginInput: LoginInput = {
          memberNick,
          memberPassword,
        };
        const member = await memberService.login(loginInput);
        setAuthMember(member);
      }

      handleClose();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Authentication failed. Try again.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      className="db-auth-dialog"
      aria-labelledby="auth-dialog-title"
    >
      <div className="db-auth-card">
        <aside className="db-auth-card__visual">
          <Typography className="db-auth-card__visual-kicker">
            Dolce Brew Society
          </Typography>
          <h2 className="db-auth-card__visual-title" id="auth-dialog-title">
            {tab === 'login' ? 'Welcome back, regular.' : 'Join the roast circle.'}
          </h2>
          <p className="db-auth-card__visual-copy">
            {tab === 'login'
              ? 'Sign in to track orders, save your profile, and unlock the full menu experience.'
              : 'Create an account to order faster, manage your profile, and stay in the loop.'}
          </p>
        </aside>

        <section className="db-auth-card__panel">
          <IconButton
            className="db-auth-card__close"
            onClick={handleClose}
            aria-label="Close"
            size="small"
          >
            <CloseRoundedIcon />
          </IconButton>

          <Tabs
            value={tab}
            onChange={handleTabChange}
            className="db-auth-tabs"
            textColor="secondary"
            indicatorColor="secondary"
          >
            <Tab label="Login" value="login" />
            <Tab label="Sign up" value="signup" />
          </Tabs>

          <Box
            component="form"
            className="db-auth-form"
            onSubmit={handleSubmit}
          >
            <TextField
              label="Username"
              value={memberNick}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setMemberNick(e.target.value)
              }
              onKeyDown={handleKeyDown}
              fullWidth
              autoFocus
            />

            {tab === 'signup' && (
              <TextField
                label="Phone"
                value={memberPhone}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setMemberPhone(e.target.value)
                }
                onKeyDown={handleKeyDown}
                fullWidth
              />
            )}

            <TextField
              label="Password"
              type="password"
              value={memberPassword}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setMemberPassword(e.target.value)
              }
              onKeyDown={handleKeyDown}
              fullWidth
            />

            {error && <p className="db-auth-error">{error}</p>}

            <Button
              type="submit"
              variant="contained"
              color="secondary"
              className="db-auth-submit"
              disabled={submitting}
              startIcon={<LocalCafeRoundedIcon />}
            >
              {submitting
                ? 'Brewing…'
                : tab === 'login'
                ? 'Login'
                : 'Create account'}
            </Button>
          </Box>
        </section>
      </div>
    </Dialog>
  );
}

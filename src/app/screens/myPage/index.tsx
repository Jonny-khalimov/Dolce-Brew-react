import './myPage.css';
import {
  Avatar,
  Box,
  Button,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import { useEffect } from 'react';
import { ProfileCard } from '../../../components/common/ProfileCard';
import { useAppDispatch, useAppSelector } from '../../../hooks';
import { setAuthMember } from './slice';
import { retrieveAuthMember } from './selector';
import { mapBackendMember } from '../../../lib/mappers';
import { Member } from '../../../types/member';
import MemberService from '../../../services/MemberService';

export default function MyPage() {
  const dispatch = useAppDispatch();
  const authMember = useAppSelector(retrieveAuthMember);

  useEffect(() => {
    const memberService = new MemberService();

    memberService
      .getMemberDetail()
      .then((data) => dispatch(setAuthMember(data)))
      .catch(() => {
        const stored = localStorage.getItem('memberData');
        if (!stored) return;
        try {
          dispatch(setAuthMember(JSON.parse(stored) as Member));
        } catch (err) {
          console.log(err);
        }
      });
  }, [dispatch]);

  const profileUser = authMember
    ? mapBackendMember(authMember)
    : {
        id: 'guest',
        name: 'Guest',
        role: 'USER',
        location: '',
        avatar:
          'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&q=80',
        bio: '',
      };

  return (
    <Box>
      <section className="db-mypage-hero">
        <Typography variant="overline" sx={{ opacity: 0.75, letterSpacing: '0.3em' }}>
          Identity
        </Typography>
        <Typography variant="h3" sx={{ fontFamily: 'inherit', mt: 1 }}>
          MyPage — edit the myth, preview the mirror.
        </Typography>
        <Typography sx={{ maxWidth: 560, mt: 2, opacity: 0.85, lineHeight: 1.7 }}>
          Glassmorphism portrait card meets disciplined form fields. Mock profile
          for “Dolce Brew Society”.
        </Typography>
      </section>

      <div className="db-mypage-grid">
        <div className="db-mypage-form">
          <div className="db-mypage-upload">
            <Avatar
              src={profileUser.avatar}
              sx={{ width: 88, height: 88 }}
            />
            <Box>
              <Typography fontWeight={700}>Upload image</Typography>
              <Typography variant="caption" color="text.secondary">
                PNG or JPG · 400×400 recommended
              </Typography>
              <IconButton color="secondary" sx={{ mt: 1 }} aria-label="Upload">
                <CloudUploadOutlinedIcon />
              </IconButton>
            </Box>
          </div>

          <TextField
            label="Name"
            defaultValue={profileUser.name}
            fullWidth
            margin="normal"
          />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              label="Phone"
              defaultValue={authMember?.memberPhone ?? ''}
              fullWidth
              margin="normal"
            />
            <TextField
              label="Location"
              defaultValue={profileUser.location}
              fullWidth
              margin="normal"
            />
          </Stack>
          <TextField
            label="Bio"
            defaultValue={profileUser.bio}
            fullWidth
            margin="normal"
            multiline
            minRows={4}
          />
          <Stack direction="row" justifyContent="flex-end" mt={2}>
            <Button variant="contained" color="primary" size="large">
              Save
            </Button>
          </Stack>
        </div>

        <ProfileCard user={profileUser} />
      </div>
    </Box>
  );
}

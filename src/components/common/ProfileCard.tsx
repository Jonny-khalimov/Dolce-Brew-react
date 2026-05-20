import './ProfileCard.css';
import { Avatar, IconButton, Typography } from '@mui/material';
import FacebookRoundedIcon from '@mui/icons-material/FacebookRounded';
import InstagramIcon from '@mui/icons-material/Instagram';
import TelegramIcon from '@mui/icons-material/Telegram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import type { User } from '../../data/users';

export function ProfileCard({ user }: { user: User }) {
  return (
    <aside className="db-profile-card">
      <div className="db-profile-card__inner">
        <Avatar
          src={user.avatar}
          alt=""
          sx={{
            width: 112,
            height: 112,
            mx: 'auto',
            mb: 2,
            border: '3px solid rgba(196,154,108,0.45)',
            boxShadow: '0 16px 40px rgba(26,18,12,0.18)',
          }}
        />
        <Typography variant="h5">{user.name}</Typography>
        <Typography variant="overline" color="text.secondary" display="block">
          {user.role}
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={0.5}>
          {user.location}
        </Typography>
        <div className="db-profile-card__social">
          <IconButton size="small">
            <FacebookRoundedIcon fontSize="small" />
          </IconButton>
          <IconButton size="small">
            <InstagramIcon fontSize="small" />
          </IconButton>
          <IconButton size="small">
            <TelegramIcon fontSize="small" />
          </IconButton>
          <IconButton size="small">
            <YouTubeIcon fontSize="small" />
          </IconButton>
        </div>
        <p className="db-profile-card__bio">{user.bio}</p>
      </div>
    </aside>
  );
}

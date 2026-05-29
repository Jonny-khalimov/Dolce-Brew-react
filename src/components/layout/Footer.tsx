import './Footer.css';
import { IconButton, Stack } from '@mui/material';
import FacebookRoundedIcon from '@mui/icons-material/FacebookRounded';
import InstagramIcon from '@mui/icons-material/Instagram';
import TelegramIcon from '@mui/icons-material/Telegram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="db-footer">
      <div className="db-footer__inner">
        <div>
          <div className="db-footer__brand">Dolce Brew</div>
          <p className="db-footer__about">
            Artisanal roasting, theatrical pours, and evenings that taste like
            caramel smoke. We choreograph luxury in every cup.
          </p>
          <div className="db-footer__social">
            <IconButton sx={{ color: 'rgba(255,252,247,0.85)' }} size="small">
              <FacebookRoundedIcon fontSize="small" />
            </IconButton>
            <IconButton sx={{ color: 'rgba(255,252,247,0.85)' }} size="small">
              <InstagramIcon fontSize="small" />
            </IconButton>
            <IconButton sx={{ color: 'rgba(255,252,247,0.85)' }} size="small">
              <TelegramIcon fontSize="small" />
            </IconButton>
            <IconButton sx={{ color: 'rgba(255,252,247,0.85)' }} size="small">
              <YouTubeIcon fontSize="small" />
            </IconButton>
          </div>
        </div>
        <div>
          <div className="db-footer__heading">Pages</div>
          <nav className="db-footer__links">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/help">Help</Link>
          </nav>
        </div>
        <div>
          <div className="db-footer__heading">Contact us</div>
          <div className="db-footer__contact-row">
            <LocationOnOutlinedIcon
              fontSize="small"
              sx={{ color: 'secondary.main', mt: '2px' }}
            />
            <span>South Korea, Jeonju — Jeonbuk National University</span>
          </div>
          <div className="db-footer__contact-row">
            <PhoneOutlinedIcon
              fontSize="small"
              sx={{ color: 'secondary.main', mt: '2px' }}
            />
            <span>+1 (555) 014-2288</span>
          </div>
          <div className="db-footer__contact-row">
            <EmailOutlinedIcon
              fontSize="small"
              sx={{ color: 'secondary.main', mt: '2px' }}
            />
            <span>concierge@dolcebrew.example</span>
          </div>
          <div className="db-footer__contact-row">
            <AccessTimeIcon
              fontSize="small"
              sx={{ color: 'secondary.main', mt: '2px' }}
            />
            <Stack spacing={0.25}>
              <span>Mon–Thu · 7:00 – 23:00</span>
              <span>Fri–Sun · 8:00 – 01:00</span>
            </Stack>
          </div>
        </div>
      </div>
      <div className="db-footer__bottom">
        © {new Date().getFullYear()} Dolce Brew. All rights reserved.
      </div>
    </footer>
  );
}

import './EventCard.css';
import { Typography } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import type { BrewEvent } from '../../data/events';

export function EventCard({ event }: { event: BrewEvent }) {
  return (
    <article className="db-event-card">
      <img
        className="db-event-card__image"
        src={event.image}
        alt=""
        loading="lazy"
      />
      <div className="db-event-card__body">
        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
          {event.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {event.subtitle}
        </Typography>
        <div className="db-event-card__meta">
          <span>
            <AccessTimeIcon sx={{ fontSize: 18 }} />
            {event.time}
          </span>
          <span>
            <PlaceOutlinedIcon sx={{ fontSize: 18 }} />
            {event.place}
          </span>
        </div>
      </div>
    </article>
  );
}

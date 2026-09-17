import './homePage.css';
import { Box, Button, IconButton, Stack, Typography } from '@mui/material';
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';
import { ProductCard } from '../../../components/common/ProductCard';
import { EventCard } from '../../../components/common/EventCard';
import { UserCard } from '../../../components/common/UserCard';
import { events } from '../../../data/events';
import { activeUsers } from '../../../data/users';
import { useCart } from '../../../CartContext';
import { useEffect, useRef, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../../hooks';
import ProductService from '../../../services/ProductService';
import { setNewDishes, setPopularDishes } from './slice';
import {
  retrieveNewDishes,
  retrievePopularDishes,
} from './selector';
import { mapBackendProduct } from '../../../lib/mappers';

const origins = [
  {
    label: 'Yirgacheffe Mist',
    image:
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80',
  },
  {
    label: 'Andean Ember',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
  },
  {
    label: 'Pacific Bloom',
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80',
  },
  {
    label: 'Nordic Fog',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
  },
];

export default function HomePage() {
  const { addProduct } = useCart();
  const scrollRef = useRef<HTMLDivElement>(null);
  const atmosphereVideoRef = useRef<HTMLVideoElement>(null);
  const dispatch = useAppDispatch();

  const popularDishes = useAppSelector(retrievePopularDishes);
  const newDishes = useAppSelector(retrieveNewDishes);
  const [loadingPopular, setLoadingPopular] = useState(true);
  const [loadingFresh, setLoadingFresh] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const safePopularDishes = Array.isArray(popularDishes) ? popularDishes : [];
  const safeNewDishes = Array.isArray(newDishes) ? newDishes : [];

  const popular = safePopularDishes.map(mapBackendProduct);
  const fresh = safeNewDishes.map(mapBackendProduct);

  useEffect(() => {
    let active = true;
    const product = new ProductService();

    setLoadingPopular(true);
    product
      .getProducts({
        page: 1,
        limit: 4,
        order: 'productViews',
      })
      .then((data) => {
        if (active) dispatch(setPopularDishes(data));
      })
      .catch((err) => {
        console.log(err);
        if (active) {
          setFetchError('Could not load popular pours. Please try again.');
        }
      })
      .finally(() => {
        if (active) setLoadingPopular(false);
      });

    setLoadingFresh(true);
    product
      .getProducts({
        page: 1,
        limit: 4,
        order: 'createdAt',
      })
      .then((data) => {
        if (active) dispatch(setNewDishes(data));
      })
      .catch((err) => {
        console.log(err);
        if (active) {
          setFetchError('Could not load fresh menu items. Please try again.');
        }
      })
      .finally(() => {
        if (active) setLoadingFresh(false);
      });

    return () => {
      active = false;
    };
  }, [dispatch]);

  useEffect(() => {
    const video = atmosphereVideoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  }, []);

  const scrollEvents = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = 340;
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <Box>
      <section className="db-home-hero">
        <div className="db-home-hero__watermark" aria-hidden>
          Dolce
          <br />
          Alchemy
        </div>
        <div className="db-home-hero__inner">
          <div className="db-home-hero__tagline">Roastery · Lounge · Nocturne bar</div>
          <h1 className="db-home-hero__title">
            The world&apos;s most obsessive pour-over ritual.
          </h1>
          <p className="db-home-hero__subtitle">
            Midnight roasts, caramel crema, and a stage for coffee as theater.
            Dolce Brew is not normal — it is choreography in porcelain.
          </p>
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <Button variant="contained" color="secondary" size="large">
              Join the list
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={RouterLink}
              to="/products"
              sx={{
                color: '#fffcf7',
                borderColor: 'rgba(255,252,247,0.45)',
                '&:hover': { borderColor: '#fffcf7' },
              }}
            >
              Explore menu
            </Button>
          </Stack>
        </div>
      </section>

      <div className="db-stats-bar">
        <div className="db-stats-bar__inner">
          {[
            { value: '12', label: 'Single origins' },
            { value: '48+', label: 'Signature pours' },
            { value: '7', label: 'Night labs' },
            { value: '∞', label: 'Steam stories' },
          ].map((s) => (
            <div key={s.label} className="db-stats-bar__item">
              <div className="db-stats-bar__value">{s.value}</div>
              <div className="db-stats-bar__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <section className="db-section">
        <div className="db-section__kicker">Curated now</div>
        <h2 className="db-section__title">Popular pours</h2>
        <Typography variant="body1" color="text.secondary" maxWidth={560} mb={4}>
          Vertical cards with gradient whispers — the mood of our house before
          dawn service.
        </Typography>
        {fetchError && (
          <Typography color="error" mb={2}>
            {fetchError}
          </Typography>
        )}
        <Box
          display="grid"
          gridTemplateColumns={{ xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }}
          gap={3}
          sx={{ opacity: loadingPopular ? 0.72 : 1, transition: 'opacity 0.15s ease' }}
        >
          {loadingPopular ? (
            <Typography color="text.secondary">Loading popular pours…</Typography>
          ) : popular.length === 0 ? (
            <Typography color="text.secondary">No popular pours yet.</Typography>
          ) : (
            popular.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                variant="hero"
                locationLabel="Dolce Brew — Atelier Hall"
              />
            ))
          )}
        </Box>
      </section>

      <section className="db-section db-section--tight-top">
        <div className="db-section__kicker">Fresh menu</div>
        <h2 className="db-section__title">Morning manuscripts</h2>
        <Typography variant="body1" color="text.secondary" maxWidth={560} mb={4}>
          Soft cards, sharp prices, playful chrome — swipe to whisper favorites.
        </Typography>
        <Box
          display="grid"
          gridTemplateColumns={{ xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }}
          gap={3}
          sx={{ opacity: loadingFresh ? 0.72 : 1, transition: 'opacity 0.15s ease' }}
        >
          {loadingFresh ? (
            <Typography color="text.secondary">Loading fresh menu…</Typography>
          ) : fresh.length === 0 ? (
            <Typography color="text.secondary">No fresh menu items yet.</Typography>
          ) : (
            fresh.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={addProduct} />
            ))
          )}
        </Box>
      </section>

      <div className="db-atmosphere" aria-hidden>
        <video
          ref={atmosphereVideoRef}
          className="db-atmosphere__video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/videos/coffee-atmosphere.mp4" type="video/mp4" />
        </video>
      </div>

      <section className="db-section">
        <div className="db-section__kicker">Community</div>
        <h2 className="db-section__title">Active brewers</h2>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={3}
          justifyContent="space-between"
          alignItems={{ xs: 'center', sm: 'stretch' }}
        >
          {activeUsers.length === 0 ? (
            <Typography color="text.secondary">No active brewers yet.</Typography>
          ) : (
            activeUsers.map((u) => (
              <UserCard key={u.id} user={u} />
            ))
          )}
        </Stack>
      </section>

      <section className="db-section">
        <div className="db-section__kicker">Evening ledger</div>
        <h2 className="db-section__title">Velvet events</h2>
        <Typography variant="body1" color="text.secondary" maxWidth={560} mb={2}>
          Carousels like vinyl — scroll sideways through tastings and sound.
        </Typography>
        <div className="db-events-row" ref={scrollRef}>
          {events.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
        <div className="db-events-nav">
          <IconButton onClick={() => scrollEvents('left')} size="small">
            <ArrowBackIosNewRoundedIcon fontSize="small" />
          </IconButton>
          <IconButton onClick={() => scrollEvents('right')} size="small">
            <ArrowForwardIosRoundedIcon fontSize="small" />
          </IconButton>
        </div>
      </section>

      <section className="db-brands">
        <div className="db-brands__inner">
          <div className="db-section__kicker" style={{ color: 'rgba(255,252,247,0.55)' }}>
            Terroir atlas
          </div>
          <Typography
            variant="h3"
            sx={{ fontFamily: 'inherit', color: '#fffcf7' }}
          >
            Coffee origins we choreograph
          </Typography>
          <div className="db-brands__grid">
            {origins.map((o) => (
              <div key={o.label} className="db-brand-tile">
                <img src={o.image} alt="" loading="lazy" />
                <div className="db-brand-tile__caption">{o.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Box>
  );
}

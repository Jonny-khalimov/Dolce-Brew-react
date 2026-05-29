import './ProductCard.css';
import {
  Avatar,
  Box,
  Card,
  Chip,
  IconButton,
  Typography,
} from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { useEffect, useMemo, useState } from 'react';
import type { MouseEvent } from 'react';
import type { Product } from '../../data/products';

type Variant = 'menu' | 'hero';

type Props = {
  product: Product;
  variant?: Variant;
  onAdd?: (product: Product) => void;
  locationLabel?: string;
};

export function ProductCard({
  product,
  variant = 'menu',
  onAdd,
  locationLabel = 'Dolce Brew Lab',
}: Props) {
  const isOverlay = variant === 'hero';
  const images = useMemo(
    () => (product.images?.length ? product.images : [product.image]),
    [product.image, product.images],
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultipleImages = images.length > 1;

  useEffect(() => {
    setActiveIndex(0);
  }, [product.id, images.length]);

  const showPrev = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const showNext = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <Card
      className={`db-product-card${isOverlay ? ' db-product-card--overlay' : ''}`}
      elevation={0}
    >
      <Box className="db-product-card__image-wrap">
        <img
          className="db-product-card__image"
          src={images[activeIndex]}
          alt={product.name}
          loading="lazy"
        />
        {hasMultipleImages && (
          <div className="db-product-card__carousel-controls">
            <IconButton
              className="db-product-card__carousel-btn db-product-card__carousel-btn--prev"
              size="small"
              onClick={showPrev}
              aria-label="Previous image"
            >
              <ChevronLeftRoundedIcon fontSize="small" />
            </IconButton>
            <IconButton
              className="db-product-card__carousel-btn db-product-card__carousel-btn--next"
              size="small"
              onClick={showNext}
              aria-label="Next image"
            >
              <ChevronRightRoundedIcon fontSize="small" />
            </IconButton>
            <div className="db-product-card__carousel-dots" aria-hidden>
              {images.map((_, index) => (
                <span
                  key={index}
                  className={`db-product-card__carousel-dot${
                    index === activeIndex ? ' db-product-card__carousel-dot--active' : ''
                  }`}
                />
              ))}
            </div>
          </div>
        )}
        <div className="db-product-card__gradient" aria-hidden />
        {product.tag && (
          <Chip
            className="db-product-card__tag"
            size="small"
            label={product.tag}
            color="secondary"
          />
        )}
        {!isOverlay && (
          <div className="db-product-card__actions">
            <IconButton
              size="small"
              sx={{
                bgcolor: 'rgba(255,252,247,0.92)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <FavoriteBorderRoundedIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => onAdd?.(product)}
              sx={{
                bgcolor: 'secondary.main',
                color: 'secondary.contrastText',
              }}
            >
              <AddRoundedIcon fontSize="small" />
            </IconButton>
          </div>
        )}
        {isOverlay && (
          <div className="db-product-card__overlay-text">
            <Typography variant="h6" sx={{ fontFamily: 'inherit' }}>
              {product.name}
            </Typography>
            <div className="meta">
              <LocationOnOutlinedIcon sx={{ fontSize: 18 }} />
              <span>{locationLabel}</span>
            </div>
          </div>
        )}
      </Box>
      {!isOverlay && (
        <div className="db-product-card__body">
          <div className="db-product-card__title-row">
            <Typography variant="subtitle1" fontWeight={700}>
              {product.name}
            </Typography>
            <div className="db-product-card__price">
              <Avatar
                sx={{
                  width: 22,
                  height: 22,
                  bgcolor: 'secondary.main',
                  fontSize: '0.65rem',
                  color: 'secondary.contrastText',
                }}
              >
                $
              </Avatar>
              <span>{product.price.toFixed(2)}</span>
            </div>
          </div>
          <Typography variant="body2" color="text.secondary" mt={0.75}>
            {product.description}
          </Typography>
        </div>
      )}
    </Card>
  );
}

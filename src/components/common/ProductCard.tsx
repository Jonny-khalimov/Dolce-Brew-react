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

  return (
    <Card
      className={`db-product-card${isOverlay ? ' db-product-card--overlay' : ''}`}
      elevation={0}
    >
      <Box className="db-product-card__image-wrap">
        <img
          className="db-product-card__image"
          src={product.image}
          alt=""
          loading="lazy"
        />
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

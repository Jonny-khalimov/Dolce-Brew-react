import './Header.css';
import {
  Avatar,
  Badge,
  Box,
  Button,
  Divider,
  IconButton,
  Popover,
  Stack,
  Typography,
} from '@mui/material';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { NavLink, useHistory } from 'react-router-dom';
import { useCart } from '../../CartContext';
import { useMemo, useState } from 'react';
import type { MouseEvent } from 'react';

export function Header() {
  const { lines, totalItems, subtotal, setQuantity, removeProduct } = useCart();
  const history = useHistory();
  const [cartAnchor, setCartAnchor] = useState<HTMLElement | null>(null);

  const formattedTotal = useMemo(
    () =>
      subtotal.toLocaleString(undefined, {
        style: 'currency',
        currency: 'USD',
      }),
    [subtotal],
  );

  const openCart = (e: MouseEvent<HTMLElement>) => {
    setCartAnchor(e.currentTarget);
  };

  const closeCart = () => setCartAnchor(null);

  return (
    <header className="db-header">
      <div className="db-header__inner">
        <NavLink to="/" className="db-header__logo">
          Dolce Brew
        </NavLink>
        <nav className="db-header__nav" aria-label="Primary">
          <NavLink
            to="/"
            className="db-header__link"
            activeClassName="db-header__link--active"
            exact
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            className="db-header__link"
            activeClassName="db-header__link--active"
          >
            Products
          </NavLink>
          <NavLink
            to="/orders"
            className="db-header__link"
            activeClassName="db-header__link--active"
          >
            Orders
          </NavLink>
          <NavLink
            to="/mypage"
            className="db-header__link"
            activeClassName="db-header__link--active"
          >
            MyPage
          </NavLink>
          <NavLink
            to="/help"
            className="db-header__link"
            activeClassName="db-header__link--active"
          >
            Help
          </NavLink>
        </nav>
        <Box className="db-header__actions">
          <IconButton
            color="inherit"
            onClick={openCart}
            aria-label="Open basket"
            sx={{ color: 'rgba(255,252,247,0.9)' }}
          >
            <Badge
              badgeContent={totalItems}
              color="secondary"
              overlap="circular"
              sx={{
                '& .MuiBadge-badge': {
                  fontWeight: 700,
                  border: '2px solid #1a120c',
                },
              }}
            >
              <ShoppingBagOutlinedIcon />
            </Badge>
          </IconButton>
          <IconButton
            component={NavLink}
            to="/mypage"
            aria-label="Profile"
            sx={{ p: 0.5 }}
          >
            <Avatar
              alt="Profile"
              src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=120&q=80"
              sx={{
                width: 36,
                height: 36,
                border: '2px solid rgba(196,154,108,0.7)',
              }}
            />
          </IconButton>
        </Box>
      </div>

      <Popover
        open={Boolean(cartAnchor)}
        anchorEl={cartAnchor}
        onClose={closeCart}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          sx: {
            mt: 1.5,
            width: 360,
            maxWidth: 'calc(100vw - 24px)',
            borderRadius: 4,
            overflow: 'hidden',
            background: 'rgba(255, 252, 247, 0.94)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(196, 154, 108, 0.25)',
            boxShadow: '0 28px 90px rgba(26, 18, 12, 0.18)',
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle1" fontWeight={700}>
            Basket preview
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {totalItems === 0
              ? 'Your brew cart is whisper-quiet.'
              : `${totalItems} item(s) ready to roast.`}
          </Typography>
        </Box>
        <Divider />
        <Stack sx={{ maxHeight: 320, overflow: 'auto', p: 1.5 }} spacing={1.5}>
          {lines.map((line) => (
            <Stack
              key={line.product.id}
              direction="row"
              spacing={1.5}
              alignItems="center"
            >
              <Avatar
                variant="rounded"
                src={line.product.image}
                alt=""
                sx={{ width: 48, height: 48, borderRadius: 2.5 }}
              />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" fontWeight={600} noWrap>
                  {line.product.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {(line.product.price * line.quantity).toLocaleString(
                    undefined,
                    { style: 'currency', currency: 'USD' },
                  )}
                </Typography>
                <Stack direction="row" alignItems="center" spacing={1} mt={0.5}>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() =>
                      setQuantity(line.product.id, line.quantity - 1)
                    }
                  >
                    −
                  </Button>
                  <Typography variant="body2">{line.quantity}</Typography>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() =>
                      setQuantity(line.product.id, line.quantity + 1)
                    }
                  >
                    +
                  </Button>
                </Stack>
              </Box>
              <Button
                size="small"
                color="inherit"
                onClick={() => removeProduct(line.product.id)}
              >
                Remove
              </Button>
            </Stack>
          ))}
        </Stack>
        <Divider />
        <Stack direction="row" alignItems="center" sx={{ p: 2 }} spacing={2}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" color="text.secondary">
              Total
            </Typography>
            <Typography variant="h6" fontWeight={700}>
              {formattedTotal}
            </Typography>
          </Box>
          <Button
            variant="contained"
            color="secondary"
            disabled={lines.length === 0}
            onClick={() => {
              closeCart();
              history.push('/products');
            }}
          >
            View menu
          </Button>
        </Stack>
      </Popover>
    </header>
  );
}

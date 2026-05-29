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
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import { NavLink, useHistory } from 'react-router-dom';
import { useCart } from '../../CartContext';
import { useMemo, useState } from 'react';
import type { MouseEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { retrieveAuthMember } from '../../app/screens/myPage/selector';
import { setAuthMember } from '../../app/screens/myPage/slice';
import { setPausedOrders } from '../../app/screens/ordersPage/slice';
import { getImageUrl } from '../../lib/mappers';
import { AuthModal } from '../auth/AuthModal';
import MemberService from '../../services/MemberService';
import OrderService from '../../services/OrderService';
import { OrderStatus as BackendOrderStatus } from '../../enums/order.enum';
import { CartItem } from '../../types/search';
import type { OrderStatus } from '../../data/orders';

export function Header() {
  const { lines, totalItems, subtotal, setQuantity, removeProduct, clearCart } =
    useCart();
  const history = useHistory();
  const dispatch = useAppDispatch();
  const authMember = useAppSelector(retrieveAuthMember);
  const [cartAnchor, setCartAnchor] = useState<HTMLElement | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  const isAuthenticated = Boolean(authMember?._id);
  const profileImage = getImageUrl(authMember?.memberImage);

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

  const handleProceedOrder = async () => {
    if (lines.length === 0) return;

    if (!isAuthenticated) {
      closeCart();
      setAuthOpen(true);
      return;
    }

    setPlacingOrder(true);
    try {
      const cartItems: CartItem[] = lines.map((line) => ({
        _id: line.product.id,
        quantity: line.quantity,
        name: line.product.name,
        price: line.product.price,
        image: line.product.image,
      }));

      const orderService = new OrderService();
      await orderService.createOrder(cartItems);

      const pausedOrders = await orderService.getMyOrders({
        page: 1,
        limit: 20,
        orderStatus: BackendOrderStatus.PAUSE,
      });
      dispatch(setPausedOrders(pausedOrders));

      clearCart();
      closeCart();
      history.push('/orders', { tab: 'paused' as OrderStatus });
    } catch (err) {
      console.log(err);
    } finally {
      setPlacingOrder(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await new MemberService().logout();
    } catch (err) {
      console.log(err);
      localStorage.removeItem('memberData');
      document.cookie = 'accessToken=; path=/; max-age=0';
    } finally {
      dispatch(setAuthMember(null));
      setLoggingOut(false);
      if (history.location.pathname === '/mypage' || history.location.pathname === '/orders') {
        history.push('/');
      }
    }
  };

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
          {isAuthenticated && (
            <NavLink
              to="/mypage"
              className="db-header__link"
              activeClassName="db-header__link--active"
            >
              MyPage
            </NavLink>
          )}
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
          {isAuthenticated ? (
            <>
              <IconButton
                component={NavLink}
                to="/mypage"
                aria-label="Profile"
                sx={{ p: 0.5 }}
              >
                <Avatar
                  alt={authMember?.memberNick ?? 'Profile'}
                  src={profileImage}
                  sx={{
                    width: 36,
                    height: 36,
                    border: '2px solid rgba(196,154,108,0.7)',
                  }}
                />
              </IconButton>
              <Button
                variant="outlined"
                size="small"
                onClick={handleLogout}
                disabled={loggingOut}
                startIcon={<LogoutRoundedIcon sx={{ fontSize: 18 }} />}
                sx={{
                  ml: 0.5,
                  borderRadius: 999,
                  borderColor: 'rgba(196,154,108,0.65)',
                  color: 'rgba(255,252,247,0.95)',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  textTransform: 'none',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    borderColor: 'secondary.main',
                    backgroundColor: 'rgba(196,154,108,0.12)',
                  },
                }}
              >
                {loggingOut ? 'Logging out…' : 'Logout'}
              </Button>
            </>
          ) : (
            <Button
              variant="outlined"
              size="small"
              onClick={() => setAuthOpen(true)}
              sx={{
                ml: 0.5,
                borderRadius: 999,
                borderColor: 'rgba(196,154,108,0.65)',
                color: 'rgba(255,252,247,0.95)',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'none',
                whiteSpace: 'nowrap',
                '&:hover': {
                  borderColor: 'secondary.main',
                  backgroundColor: 'rgba(196,154,108,0.12)',
                },
              }}
            >
              Login / Sign up
            </Button>
          )}
        </Box>
      </div>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />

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
            disabled={lines.length === 0 || placingOrder}
            onClick={handleProceedOrder}
          >
            {placingOrder ? 'Ordering…' : 'Order'}
          </Button>
        </Stack>
      </Popover>
    </header>
  );
}

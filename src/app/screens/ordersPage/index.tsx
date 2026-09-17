import './ordersPage.css';
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import { useEffect, useMemo, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { OrderCard } from '../../../components/common/OrderCard';
import type { OrderStatus } from '../../../data/orders';
import { useAppDispatch, useAppSelector } from '../../../hooks';
import OrderService from '../../../services/OrderService';
import MemberService from '../../../services/MemberService';
import { OrderStatus as BackendOrderStatus } from '../../../enums/order.enum';
import {
  setFinishedOrders,
  setPausedOrders,
  setProcessOrders,
} from './slice';
import {
  retrieveFinishedOrders,
  retrievePausedOrders,
  retrieveProcessOrders,
} from './selector';
import { retrieveAuthMember } from '../myPage/selector';
import { setAuthMember } from '../myPage/slice';
import { mapBackendOrder } from '../../../lib/mappers';
import { Member } from '../../../types/member';

const statusTab: { label: string; value: OrderStatus }[] = [
  { label: 'Paused Order', value: 'paused' },
  { label: 'Process Order', value: 'process' },
  { label: 'Finished Order', value: 'finished' },
];

export default function OrdersPage() {
  const [tab, setTab] = useState<OrderStatus>('paused');
  const [fetchError, setFetchError] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const location = useLocation<{ tab?: OrderStatus }>();

  const pausedOrders = useAppSelector(retrievePausedOrders);
  const processOrders = useAppSelector(retrieveProcessOrders);
  const finishedOrders = useAppSelector(retrieveFinishedOrders);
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

  useEffect(() => {
    if (location.state?.tab) {
      setTab(location.state.tab);
    }
  }, [location]);

  useEffect(() => {
    const order = new OrderService();
    const inquiry = { page: 1, limit: 20 };
    let active = true;

    setFetchError(null);

    Promise.all([
      order.getMyOrders({ ...inquiry, orderStatus: BackendOrderStatus.PAUSE }),
      order.getMyOrders({ ...inquiry, orderStatus: BackendOrderStatus.PROCESS }),
      order.getMyOrders({ ...inquiry, orderStatus: BackendOrderStatus.FINISH }),
    ])
      .then(([paused, process, finished]) => {
        if (!active) return;
        dispatch(setPausedOrders(paused));
        dispatch(setProcessOrders(process));
        dispatch(setFinishedOrders(finished));
      })
      .catch((err) => {
        console.log(err);
        if (active) {
          setFetchError('Could not load orders. Please sign in and try again.');
        }
      });

    return () => {
      active = false;
    };
  }, [dispatch]);

  const handleChange = (_e: SyntheticEvent, v: OrderStatus) => setTab(v);

  const backendOrders =
    tab === 'paused'
      ? pausedOrders
      : tab === 'process'
      ? processOrders
      : finishedOrders;

  const visible = useMemo(() => {
    const orders = Array.isArray(backendOrders) ? backendOrders : [];
    return orders.map((order) => mapBackendOrder(order, authMember));
  }, [authMember, backendOrders]);

  const sidebarOrder = visible[0];

  return (
    <Box>
      <section className="db-orders-hero">
        <Typography variant="overline" sx={{ opacity: 0.75, letterSpacing: '0.3em' }}>
          Fulfillment
        </Typography>
      </section>

      <div className="db-orders-shell">
        <Box>
          <Tabs
            value={tab}
            onChange={handleChange}
            textColor="secondary"
            indicatorColor="secondary"
            variant="scrollable"
            allowScrollButtonsMobile
            sx={{ mb: 3 }}
          >
            {statusTab.map((t) => (
              <Tab
                key={t.value}
                label={t.label}
                value={t.value}
                sx={{ fontWeight: 700, textTransform: 'none' }}
              />
            ))}
          </Tabs>
          <Stack spacing={3}>
            {fetchError && (
              <Typography color="error">{fetchError}</Typography>
            )}
            {visible.length === 0 ? (
              <Typography color="text.secondary">
                No {tab} orders yet — add items to your basket and tap Order.
              </Typography>
            ) : (
              visible.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))
            )}
          </Stack>
        </Box>

        <Stack spacing={2.5}>
          <Card className="db-side-card" elevation={0}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar
                  src={sidebarOrder?.customerAvatar}
                  sx={{ width: 64, height: 64 }}
                />
                <Box>
                  <Typography variant="h6">
                    {sidebarOrder?.customerName ?? authMember?.memberNick ?? 'Guest'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    User
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={0.5} mt={0.5}>
                    <LocationOnOutlinedIcon
                      sx={{ fontSize: 18, color: 'secondary.main' }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {sidebarOrder?.customerLocation ?? 'No location'}
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          <Card className="db-side-card" elevation={0}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                Address
              </Typography>
              <TextField
                fullWidth
                margin="dense"
                label="Street"
                defaultValue={sidebarOrder?.addressLine ?? ''}
              />
              <TextField
                fullWidth
                margin="dense"
                label="Detail address"
                defaultValue={sidebarOrder?.detailAddress ?? ''}
                multiline
                minRows={2}
              />
              <Typography variant="caption" color="text.secondary" display="block" mt={2}>
                Mock payment marks
              </Typography>
              <div className="db-payment-strip" aria-hidden>
                {['VISA', 'MC', 'PayPal'].map((p) => (
                  <Box
                    key={p}
                    sx={{
                      px: 1.5,
                      py: 0.75,
                      borderRadius: 2,
                      bgcolor: 'secondary.light',
                      color: 'secondary.contrastText',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                    }}
                  >
                    {p}
                  </Box>
                ))}
              </div>
            </CardContent>
          </Card>
        </Stack>
      </div>
    </Box>
  );
}

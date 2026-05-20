import './Orders.css';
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
import { useMemo, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { OrderCard } from '../../components/common/OrderCard';
import { orders } from '../../data/orders';
import type { OrderStatus } from '../../data/orders';

const statusTab: { label: string; value: OrderStatus }[] = [
  { label: 'Paused Order', value: 'paused' },
  { label: 'Process Order', value: 'process' },
  { label: 'Finished Order', value: 'finished' },
];

export function Orders() {
  const [tab, setTab] = useState<OrderStatus>('paused');

  const handleChange = (_e: SyntheticEvent, v: OrderStatus) => setTab(v);

  const visible = useMemo(
    () => orders.filter((o) => o.status === tab),
    [tab],
  );

  const sidebarOrder = visible[0] ?? orders[0];

  return (
    <Box>
      <section className="db-orders-hero">
        <Typography variant="overline" sx={{ opacity: 0.75, letterSpacing: '0.3em' }}>
          Fulfillment
        </Typography>
        <Typography variant="h3" sx={{ fontFamily: 'inherit', mt: 1 }}>
          Orders in three acts — paused, process, applause.
        </Typography>
        <Typography sx={{ maxWidth: 560, mt: 2, opacity: 0.85, lineHeight: 1.7 }}>
          Mock logistics for Dolce Brew riders. Cards breathe with glassy white
          space while the header stays cinematic.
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
            {visible.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </Stack>
        </Box>

        <Stack spacing={2.5}>
          <Card className="db-side-card" elevation={0}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar
                  src={sidebarOrder.customerAvatar}
                  sx={{ width: 64, height: 64 }}
                />
                <Box>
                  <Typography variant="h6">{sidebarOrder.customerName}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    User
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={0.5} mt={0.5}>
                    <LocationOnOutlinedIcon
                      sx={{ fontSize: 18, color: 'secondary.main' }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {sidebarOrder.customerLocation}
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
                defaultValue={sidebarOrder.addressLine}
              />
              <TextField
                fullWidth
                margin="dense"
                label="Detail address"
                defaultValue={sidebarOrder.detailAddress}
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

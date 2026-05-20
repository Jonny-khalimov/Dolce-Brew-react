import './OrderCard.css';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from '@mui/material';
import type { Order } from '../../data/orders';

type Props = {
  order: Order;
};

function orderTotal(order: Order) {
  const items = order.lines.reduce(
    (sum, l) => sum + l.product.price * l.quantity,
    0,
  );
  return items + order.deliveryCost;
}

export function OrderCard({ order }: Props) {
  const itemsSubtotal = order.lines.reduce(
    (sum, l) => sum + l.product.price * l.quantity,
    0,
  );
  const total = orderTotal(order);

  return (
    <Card className="db-order-card" elevation={0}>
      <CardContent sx={{ p: { xs: 2, md: 3 } }}>
        <Typography variant="overline" color="text.secondary">
          Order {order.id}
        </Typography>
        <Stack spacing={0}>
          {order.lines.map((line) => (
            <div key={line.product.id} className="db-order-card__line">
              <Avatar
                variant="rounded"
                src={line.product.image}
                alt=""
                sx={{ width: 52, height: 52, borderRadius: 3 }}
              />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="subtitle2" fontWeight={700} noWrap>
                  {line.product.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {line.quantity}×
                </Typography>
              </Box>
              <Typography variant="body2" fontWeight={700}>
                {(line.product.price * line.quantity).toLocaleString(undefined, {
                  style: 'currency',
                  currency: 'USD',
                })}
              </Typography>
            </div>
          ))}
        </Stack>

        <div className="db-order-card__summary">
          <Box>
            <Typography variant="caption" color="text.secondary">
              Product items
            </Typography>
            <Typography variant="body1" fontWeight={700}>
              {itemsSubtotal.toLocaleString(undefined, {
                style: 'currency',
                currency: 'USD',
              })}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Delivery
            </Typography>
            <Typography variant="body1" fontWeight={700}>
              {order.deliveryCost.toLocaleString(undefined, {
                style: 'currency',
                currency: 'USD',
              })}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Total
            </Typography>
            <Typography variant="h6" fontWeight={800}>
              {total.toLocaleString(undefined, {
                style: 'currency',
                currency: 'USD',
              })}
            </Typography>
          </Box>
        </div>

        <Stack direction="row" spacing={1.5} flexWrap="wrap" mt={2}>
          {order.status === 'paused' && (
            <>
              <Button variant="outlined" color="secondary">
                Cancel
              </Button>
              <Button variant="contained" color="success">
                Accept
              </Button>
            </>
          )}
          {order.status === 'process' && (
            <Button fullWidth variant="contained" color="primary">
              Ready to deliver
            </Button>
          )}
          {order.status === 'finished' && (
            <Typography variant="body2" color="text.secondary">
              Delivered — thank you for brewing with us.
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}

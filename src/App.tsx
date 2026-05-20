import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes/AppRoutes';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Box } from '@mui/material';
import { CartProvider } from './CartContext';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <Box component="main" sx={{ flex: 1 }}>
            <AppRoutes />
          </Box>
          <Footer />
        </Box>
      </BrowserRouter>
    </CartProvider>
  );
}

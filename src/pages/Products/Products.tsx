import './Products.css';
import {
  Box,
  Button,
  Chip,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import { useMemo, useState } from 'react';
import type { ChangeEvent } from 'react';
import { ProductCard } from '../../components/common/ProductCard';
import { products, productCategories } from '../../data/products';
import { useCart } from '../../CartContext';

export function Products() {
  const { addProduct } = useCart();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (label: string) => {
    setActiveFilters((prev) =>
      prev.includes(label) ? prev.filter((f) => f !== label) : [...prev, label],
    );
  };

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesQuery =
        query.trim().length === 0 ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === 'All' || p.category === category;
      const matchesTags =
        activeFilters.length === 0 ||
        Boolean(p.tag && activeFilters.includes(p.tag));
      return matchesQuery && matchesCategory && matchesTags;
    });
  }, [query, category, activeFilters]);

  const [page, setPage] = useState(1);
  const pageSize = 6;
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pages);
  const pageItems = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  return (
    <Box>
      <section className="db-products-hero">
        <Typography variant="overline" sx={{ opacity: 0.7, letterSpacing: '0.3em' }}>
          Menu
        </Typography>
        <h1 className="db-products-hero__title">
          A catalog of caramel chemistry.
        </h1>
        <Typography sx={{ maxWidth: 520, opacity: 0.82, lineHeight: 1.7 }}>
          Search, filter, drift sideways through vertical families of espresso,
          filter, and night drinks. Everything here is mock data — no APIs.
        </Typography>
      </section>

      <div className="db-products-shell">
        <aside className="db-products-sidebar">
          {['All', ...productCategories].map((c) => (
            <Button
              key={c}
              variant={category === c ? 'contained' : 'text'}
              color={category === c ? 'secondary' : 'inherit'}
              onClick={() => {
                setCategory(c);
                setPage(1);
              }}
              sx={{
                color: category === c ? undefined : 'text.primary',
                borderRadius: 3,
              }}
            >
              {c}
            </Button>
          ))}
        </aside>

        <div>
          <div className="db-products-toolbar">
            <TextField
              placeholder="Search the board"
              value={query}
              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              fullWidth
              sx={{ maxWidth: 460 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 999,
                  backgroundColor: 'background.paper',
                },
              }}
            />
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {['NEW', 'PRICE', 'NEWS'].map((chip) => (
                <Chip
                  key={chip}
                  label={chip}
                  color={activeFilters.includes(chip) ? 'secondary' : 'default'}
                  onClick={() => {
                    toggleFilter(chip);
                    setPage(1);
                  }}
                  variant={activeFilters.includes(chip) ? 'filled' : 'outlined'}
                />
              ))}
            </Stack>
          </div>

          <div className="db-products-grid">
            {pageItems.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={addProduct} />
            ))}
          </div>

          {filtered.length === 0 && (
            <Typography color="text.secondary" mt={3}>
              No drinks match that spell — widen your search.
            </Typography>
          )}

          <div className="db-products-pagination">
            {Array.from({ length: pages }).map((_, i) => (
              <IconButton
                key={i}
                size="small"
                color={currentPage === i + 1 ? 'secondary' : 'default'}
                onClick={() => setPage(i + 1)}
                sx={{
                  border:
                    currentPage === i + 1
                      ? '1px solid rgba(196,154,108,0.6)'
                      : undefined,
                }}
              >
                {i + 1}
              </IconButton>
            ))}
          </div>
        </div>
      </div>

      <section className="db-map-section">
        <Typography variant="h5" fontFamily="inherit" gutterBottom>
          Visit the living roast floor
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Embedded map for atmosphere — static OpenStreetMap embed (no backend).
        </Typography>
        <iframe
          title="Dolce Brew map"
          className="db-map-frame"
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=2.34%2C48.85%2C2.36%2C48.86&amp;layer=mapnik"
        />
      </section>
    </Box>
  );
}

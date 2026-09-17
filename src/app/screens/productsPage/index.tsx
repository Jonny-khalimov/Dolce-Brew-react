import './productsPage.css';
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
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent, MouseEvent } from 'react';
import { createSelector } from '@reduxjs/toolkit';
import { ProductCard } from '../../../components/common/ProductCard';
import { useCart } from '../../../CartContext';
import { useAppDispatch, useAppSelector } from '../../../hooks';
import ProductService from '../../../services/ProductService';
import MemberService from '../../../services/MemberService';
import { ProductInquiry, Product } from '../../../types/product';
import { ProductCategory, ProductCollection } from '../../../enums/product.enum';
import { setCoffeeShop, setProducts } from './slice';
import { retrieveProducts } from './selector';
import { mapBackendProduct } from '../../../lib/mappers';

const categoryOptions: { label: string; value: ProductCollection | 'All' }[] = [
  { label: 'All', value: 'All' },
  { label: 'Coffee', value: ProductCollection.COFFEE },
  { label: 'Non-Coffee', value: ProductCollection.NON_COFFEE },
  { label: 'Ade', value: ProductCollection.ADE },
  { label: 'Smoothie', value: ProductCollection.SMOOTHIE },
  { label: 'Desserts', value: ProductCollection.DESSERT },
];

function matchesMenuCategory(
  product: Product,
  category: ProductCollection | 'All',
): boolean {
  if (category === 'All') return true;

  const cat = product.productCategory;
  const coll = product.productCollection;

  switch (category) {
    case ProductCollection.COFFEE:
      return cat === ProductCategory.COFFEE || coll === ProductCollection.COFFEE;
    case ProductCollection.NON_COFFEE:
      return (
        cat === ProductCategory.NON_COFFEE ||
        coll === ProductCollection.NON_COFFEE
      );
    case ProductCollection.ADE:
      return cat === ProductCategory.JUICE || coll === ProductCollection.ADE;
    case ProductCollection.SMOOTHIE:
      return (
        cat === ProductCategory.SMOOTHIE ||
        (coll === ProductCollection.SMOOTHIE &&
          cat !== ProductCategory.DESSERTS)
      );
    case ProductCollection.DESSERT:
      return (
        cat === ProductCategory.DESSERTS || coll === ProductCollection.DESSERT
      );
    default:
      return coll === category;
  }
}

const productsRetriever = createSelector(retrieveProducts, (products) => ({
  products,
}));

type ProductSort = 'new' | 'price';

const sortOptions: { label: string; value: ProductSort }[] = [
  { label: 'NEW', value: 'new' },
  { label: 'PRICE', value: 'price' },
];

function getProductPrice(product: { productSizes?: { price: number }[] }): number {
  return product.productSizes?.[0]?.price ?? 0;
}

export default function ProductsPage() {
  const { addProduct } = useCart();
  const dispatch = useAppDispatch();
  const { products: selectedProducts } = useAppSelector(productsRetriever);
  const products = useMemo(
    () => (Array.isArray(selectedProducts) ? selectedProducts : []),
    [selectedProducts],
  );
  const gridRef = useRef<HTMLDivElement>(null);
  const skipInitialScroll = useRef(true);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProductCollection | 'All'>('All');
  const [sortOrder, setSortOrder] = useState<ProductSort>('new');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [productSearch, setProductSearch] = useState<ProductInquiry>({
    page: 1,
    limit: 100,
    order: 'createdAt',
    search: '',
  });

  useEffect(() => {
    const member = new MemberService();
    member
      .getCoffeeShop()
      .then((data) => dispatch(setCoffeeShop(data)))
      .catch((err) => console.log(err));
  }, [dispatch]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setFetchError(null);

    const product = new ProductService();
    product
      .getProducts(productSearch)
      .then((data) => {
        if (active) dispatch(setProducts(data));
      })
      .catch((err) => {
        console.log(err);
        if (active) {
          setFetchError('Could not load the menu. Please try again.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dispatch, productSearch]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const nextSearch = query.trim();
      setProductSearch((prev) => {
        if (prev.search === nextSearch) return prev;
        return { ...prev, page: 1, search: nextSearch };
      });
      setPage(1);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (skipInitialScroll.current) {
      skipInitialScroll.current = false;
      return;
    }
    gridRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
  }, [page]);

  const filtered = useMemo(() => {
    const byCategory = products.filter((p) => matchesMenuCategory(p, category));

    const sorted = [...byCategory].sort((a, b) => {
      if (sortOrder === 'price') {
        return getProductPrice(a) - getProductPrice(b);
      }

      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return bTime - aTime;
    });

    return sorted.map(mapBackendProduct);
  }, [products, category, sortOrder]);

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
      </section>

      <div className="db-products-shell">
        <aside className="db-products-sidebar">
          {categoryOptions.map((c) => (
            <Button
              key={c.label}
              type="button"
              variant={category === c.value ? 'contained' : 'text'}
              color={category === c.value ? 'secondary' : 'inherit'}
              onMouseDown={(e: MouseEvent<HTMLButtonElement>) => e.preventDefault()}
              onClick={() => {
                setCategory(c.value);
                setPage(1);
              }}
              sx={{
                color: category === c.value ? undefined : 'text.primary',
                borderRadius: 3,
              }}
            >
              {c.label}
            </Button>
          ))}
        </aside>

        <div className="db-products-content" ref={gridRef}>
          <div className="db-products-toolbar">
            <TextField
              placeholder="Search the board"
              value={query}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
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
              {sortOptions.map((option) => (
                <Chip
                  key={option.value}
                  label={option.label}
                  color={sortOrder === option.value ? 'secondary' : 'default'}
                  onClick={() => {
                    setSortOrder(option.value);
                    setPage(1);
                  }}
                  variant={sortOrder === option.value ? 'filled' : 'outlined'}
                />
              ))}
            </Stack>
          </div>

          {fetchError && (
            <Typography color="error" mb={2}>
              {fetchError}
            </Typography>
          )}

          <div
            className="db-products-grid"
            style={{ opacity: loading ? 0.72 : 1, transition: 'opacity 0.15s ease' }}
          >
            {loading ? (
              <Typography color="text.secondary">Loading menu…</Typography>
            ) : (
              pageItems.map((p) => (
                <ProductCard key={p.id} product={p} onAdd={addProduct} />
              ))
            )}
          </div>

          {filtered.length === 0 && !loading && !fetchError && (
            <Typography color="text.secondary" mt={3}>
              No drinks match that spell — widen your search.
            </Typography>
          )}

          <div className="db-products-pagination">
            {Array.from({ length: pages }).map((_, i) => (
              <IconButton
                key={i}
                type="button"
                size="small"
                color={currentPage === i + 1 ? 'secondary' : 'default'}
                onMouseDown={(e: MouseEvent<HTMLButtonElement>) => e.preventDefault()}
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
          South Korea, Jeonju — Jeonbuk National University
        </Typography>
        <iframe
          title="Dolce Brew map — Jeonbuk National University"
          className="db-map-frame"
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=127.12%2C35.835%2C127.138%2C35.855&amp;layer=mapnik&amp;marker=35.8471%2C127.1295"
        />
      </section>
    </Box>
  );
}

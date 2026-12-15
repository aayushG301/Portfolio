import { useEffect, useState } from 'react';
import s from './FlashSalePreviewDemo.module.css';

interface DemoProduct {
  id: string;
  name: string;
  category: 'Audio' | 'Desk' | 'Accessories';
  salePrice: string;
  originalPrice: string;
}

const DEMO_PRODUCTS: DemoProduct[] = [
  { id: 'p1', name: 'Mechanical Keycap Set', category: 'Desk', salePrice: '₹1,499', originalPrice: '₹2,499' },
  { id: 'p2', name: 'Studio Monitor Stand', category: 'Desk', salePrice: '₹1,899', originalPrice: '₹2,999' },
  { id: 'p3', name: 'USB-C Braided Hub', category: 'Accessories', salePrice: '₹999', originalPrice: '₹1,799' },
  { id: 'p4', name: 'Open-Back Headphones', category: 'Audio', salePrice: '₹4,299', originalPrice: '₹6,499' },
];

export function FlashSalePreviewDemo() {
  const [secondsLeft, setSecondsLeft] = useState(5420);
  const [category, setCategory] = useState<'All' | DemoProduct['category']>('All');
  const [cartIds, setCartIds] = useState<string[]>([]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 5420));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const filtered =
    category === 'All' ? DEMO_PRODUCTS : DEMO_PRODUCTS.filter((p) => p.category === category);

  const toggleCart = (id: string) => {
    setCartIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className={s.wrap} aria-label="Interactive Flash Sale storefront preview">
      <div className={s.banner}>
        <div>
          <span className="t-meta" style={{ color: 'var(--color-muted-light)' }}>
            Interactive Storefront Preview
          </span>
          <div className={s.bannerTitle}>Limited Drop · Flash Sale Window</div>
        </div>
        <div className={s.timer} aria-live="off">
          ENDS IN {hrs}:{mins}:{secs}
        </div>
      </div>

      <div className={s.toolbar}>
        <div className={s.filters} role="group" aria-label="Filter demo products">
          {(['All', 'Desk', 'Audio', 'Accessories'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              className={`${s.filterBtn}${category === cat ? ` ${s.filterBtnActive}` : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className={s.cartCount}>Selected: {cartIds.length}</span>
      </div>

      <div className={s.products}>
        {filtered.map((item) => {
          const inCart = cartIds.includes(item.id);
          return (
            <div key={item.id} className={s.productCard}>
              <span className={`t-meta ${s.productCat}`}>{item.category}</span>
              <div className={s.productName}>{item.name}</div>
              <div className={s.priceRow}>
                <span className={s.salePrice}>{item.salePrice}</span>
                <span className={s.origPrice}>{item.originalPrice}</span>
              </div>
              <button type="button" className={s.addBtn} onClick={() => toggleCart(item.id)}>
                {inCart ? 'Added ✓' : 'Add to Bag'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

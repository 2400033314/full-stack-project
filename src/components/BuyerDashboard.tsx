import React, { useEffect, useState } from 'react';
import { fetchProducts, fetchBuyerOrders } from '../api';
import type { Product, User, Order } from '../types';

interface Props {
  buyer: User;
}

const BuyerDashboard: React.FC<Props> = ({ buyer }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchProducts().then(setProducts).catch(console.error);
    fetchBuyerOrders(buyer.id).then(setOrders).catch(console.error);
  }, [buyer.id]);

  const filtered = products.filter(p =>
    (p.name + p.description + (p.baseCrop ?? '') + (p.valueAddedType ?? ''))
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <div className="card">
        <h3>AgriMarket</h3>
        <p className="text-muted">
          Discover organic jams, spices and handmade goods directly from farmer entrepreneurs.
        </p>
        <input
          className="input"
          placeholder="Search by crop, product, or value-add type..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ marginTop: '0.8rem' }}
        />
      </div>

      <div className="card">
        <h3>Featured products</h3>
        <div className="product-list">
          {filtered.map(p => (
            <div key={p.id} className="product-row">
              {p.imageUrl && (
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="product-image"
                  onError={e => ((e.currentTarget.style.display = 'none'))}
                />
              )}
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>{p.name}</div>
                <div className="product-meta">
                  {p.baseCrop && `${p.baseCrop} • `}
                  {p.valueAddedType && `${p.valueAddedType} • `}
                  by {p.farmer.fullName}
                </div>
              </div>
              <div style={{ textAlign: 'right', fontSize: '0.85rem' }}>
                <div style={{ fontWeight: 600 }}>${p.pricePerUnit.toFixed(2)}</div>
                <div className="product-meta">per unit</div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-muted">No products yet. Ask your network of farmers to publish.</p>
          )}
        </div>
      </div>

      <div className="card">
        <h3>Your order history</h3>
        <div style={{ display: 'grid', gap: '0.6rem', marginTop: '0.5rem' }}>
          {orders.map(o => (
            <div
              key={o.id}
              style={{
                padding: '0.6rem 0.75rem',
                borderRadius: 14,
                border: '1px solid rgba(148,163,184,0.35)',
                background: 'rgba(15,23,42,0.9)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <strong>{o.product.name}</strong>
                  <div className="text-muted">
                    From farmer: {o.product.farmer.fullName} • Qty {o.quantity}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="badge">${o.totalPrice.toFixed(2)}</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                    {new Date(o.createdAt).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {orders.length === 0 && (
            <p className="text-muted">You have not placed any orders yet.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default BuyerDashboard;

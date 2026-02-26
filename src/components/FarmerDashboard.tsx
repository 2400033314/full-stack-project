import React, { useEffect, useState } from 'react';
import type { Product, User, Order } from '../types';
import { createProduct, fetchProducts, fetchFarmerOrders } from '../api';

interface Props {
  farmer: User;
}

const FarmerDashboard: React.FC<Props> = ({ farmer }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [name, setName] = useState('');
  const [baseCrop, setBaseCrop] = useState('');
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [pricePerUnit, setPricePerUnit] = useState(5);
  const [qty, setQty] = useState(100);

  useEffect(() => {
    fetchProducts().then(setProducts).catch(console.error);
    fetchFarmerOrders(farmer.id).then(setOrders).catch(console.error);
  }, [farmer.id]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await createProduct(farmer.id, {
      name,
      baseCrop,
      valueAddedType: type,
      description,
      imageUrl,
      pricePerUnit,
      availableQuantity: qty
    });
    setProducts(prev => [...prev, res.data]);
    setName('');
    setBaseCrop('');
    setType('');
    setDescription('');
    setImageUrl('');
  };

  return (
    <>
      <div className="card" style={{ marginBottom: '0.8rem' }}>
        <h3>GreenField Farm</h3>
        <p className="text-muted">
          {farmer.location ? `Verified seller • ${farmer.location}` : 'Verified seller • Your region'}
        </p>
        <div className="stat-grid" style={{ marginTop: '0.6rem' }}>
          <div className="stat-card">
            <div className="stat-label">Active products</div>
            <div className="stat-value">
              {products.filter(p => p.farmer.id === farmer.id).length}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Recent orders</div>
            <div className="stat-value">{orders.length}</div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Add new product</h3>
        <p className="text-muted">
          Turn your crops into value-added products: jams, dried fruit, pickles, spices and more.
        </p>
        <form
          onSubmit={handleCreate}
          style={{ marginTop: '1rem', display: 'grid', gap: '0.6rem' }}
        >
          <input
            className="input"
            placeholder="Product name (e.g. Dried Mango Slices)"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <input
              className="input"
              placeholder="Base crop (e.g. mango, chilli)"
              value={baseCrop}
              onChange={e => setBaseCrop(e.target.value)}
            />
            <input
              className="input"
              placeholder="Value-add type (dried, pickled, handcrafted...)"
              value={type}
              onChange={e => setType(e.target.value)}
            />
          </div>
          <textarea
            className="textarea"
            placeholder="Tell buyers how this product empowers your community and preserves traditional knowledge."
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
          <input
            className="input"
            placeholder="Image URL (e.g. product photo)"
            value={imageUrl}
            onChange={e => setImageUrl(e.target.value)}
          />
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <input
              type="number"
              className="input"
              placeholder="Price per unit"
              value={pricePerUnit}
              onChange={e => setPricePerUnit(Number(e.target.value))}
            />
            <input
              type="number"
              className="input"
              placeholder="Available quantity"
              value={qty}
              onChange={e => setQty(Number(e.target.value))}
            />
          </div>
          <button className="button" type="submit">
            Publish product
          </button>
        </form>
      </div>

      <div className="card">
        <h3>Inventory</h3>
        <div className="product-list">
          {products
            .filter(p => p.farmer.id === farmer.id)
            .map(p => (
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
                    {p.availableQuantity} units in stock
                  </div>
                </div>
                <div style={{ textAlign: 'right', fontSize: '0.85rem' }}>
                  <div style={{ fontWeight: 600 }}>${p.pricePerUnit.toFixed(2)}</div>
                  <div className="product-meta">per unit</div>
                </div>
              </div>
            ))}
          {products.filter(p => p.farmer.id === farmer.id).length === 0 && (
            <p className="text-muted">No products yet. Add your first value-added item above.</p>
          )}
        </div>
      </div>

      <div className="card">
        <h3>Recent orders for your products</h3>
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
                    Buyer: {o.buyer.fullName} • Qty {o.quantity}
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
            <p className="text-muted">No orders yet. Share your product link with buyers.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default FarmerDashboard;

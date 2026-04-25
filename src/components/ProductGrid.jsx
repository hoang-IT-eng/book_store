import { useEffect, useState } from 'react';
import api from '../api';

// Fallback data khi BE chưa chạy
const FALLBACK = [
  { id: '1', name: 'Quản trị tài chính', imageUrl: '/images/Sach.jpg', price: 450000 },
  { id: '2', name: 'Tăng Lương', imageUrl: '/images/Sach_2.jpg', price: 125000 },
  { id: '3', name: 'Khởi nghiệp Online', imageUrl: '/images/Sach_3.jpg', price: 151000 },
  { id: '4', name: 'Bí Mật Bán Hàng', imageUrl: '/images/Sach_4.png', price: 89000 },
  { id: '5', name: 'Tâm Lý Học Đám Đông', imageUrl: '/images/Sach_5.jpg', price: 110000 },
  { id: '6', name: 'Đắc Nhân Tâm', imageUrl: '/images/Sach_6.jpg', price: 95000 },
];

function formatPrice(price) {
  return Number(price).toLocaleString('vi-VN') + ' đ';
}

export default function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products')
      .then((res) => setProducts(res.data?.length ? res.data : FALLBACK))
      .catch(() => setProducts(FALLBACK))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div id="content">
      <div className="section-title">Sản phẩm mới</div>
      {loading ? (
        <p style={{ textAlign: 'center', padding: '20px', color: '#999' }}>Đang tải...</p>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <div className="product-card" key={p.id}>
              <p className="product-name">{p.name}</p>
              <img src={p.imageUrl || '/images/Sach.jpg'} alt={p.name} />
              <p className="product-price">{formatPrice(p.price)}</p>
              <a href="#" className="btn-buy">🛒 Đặt mua</a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

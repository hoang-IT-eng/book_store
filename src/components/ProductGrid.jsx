const products = [
  { name: 'Quản trị tài chính', img: '/images/Sach.jpg', price: '450.000 đ' },
  { name: 'Tăng Lương', img: '/images/Sach_2.jpg', price: '125.000 đ' },
  { name: 'Khởi nghiệp Online', img: '/images/Sach_3.jpg', price: '151.000 đ' },
  { name: 'Bí Mật Bán Hàng', img: '/images/Sach_4.png', price: '89.000 đ' },
  { name: 'Tâm Lý Học Đám Đông', img: '/images/Sach_5.jpg', price: '110.000 đ' },
  { name: 'Đắc Nhân Tâm', img: '/images/Sach_6.jpg', price: '95.000 đ' },
];

export default function ProductGrid() {
  return (
    <div id="content">
      <div className="section-title">Sản phẩm mới</div>
      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p.name}>
            <p className="product-name">{p.name}</p>
            <img src={p.img} alt={p.name} />
            <p className="product-price">{p.price}</p>
            <a href="#" className="btn-buy">🛒 Đặt mua</a>
          </div>
        ))}
      </div>
    </div>
  );
}

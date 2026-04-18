const categories = ['Văn Học', 'Kinh Tế', 'Tâm Lý', 'Thiếu Nhi', 'Giáo Khoa', 'Ngoại Ngữ'];
const brands = ['CHONMUA 365', 'Deli', 'Thiên Long', 'KLONG', 'Lazy Box', 'M&G'];

const promoItems = [
  {
    img: '/images/Sach_7.jpg',
    name: 'Hoa Namiya (Tái Bản 2018)',
    newPrice: '63.000 đ',
    oldPrice: '105.000',
  },
  {
    img: '/images/Sach_8.png',
    name: 'Goth - Những Kẻ Hắc Ám (Tái Bản 2019)',
    newPrice: '72.000 đ',
    oldPrice: '120.000',
  },
];

function SideList({ items }) {
  return (
    <ul className="side-list">
      {items.map((item, i) => (
        <li key={item} className={i % 2 === 0 ? 'odd' : 'even'}>
          <a href="#">✔ &nbsp;{item}</a>
        </li>
      ))}
    </ul>
  );
}

export function LeftSidebar() {
  return (
    <div id="left">
      <div className="box">
        <div className="box-title">Loại sản phẩm</div>
        <SideList items={categories} />
      </div>

      <div className="box">
        <div className="box-title">SP Khuyến mãi</div>
        {promoItems.map((p) => (
          <div className="promo-item" key={p.name}>
            <img src={p.img} alt={p.name} />
            <p className="promo-name">{p.name}</p>
            <p className="promo-price">
              <span className="new-price">{p.newPrice}</span>
              <span className="old-price">{p.oldPrice}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RightSidebar() {
  return (
    <div id="right">
      <div className="box">
        <div className="box-title">Hãng sản xuất</div>
        <SideList items={brands} />
      </div>

      <div className="box">
        <div className="box-title">Quảng cáo</div>
        <div className="ads-box">
          <img src="/images/book-festival-banner.jpg" alt="Quảng cáo" />
        </div>
      </div>
    </div>
  );
}

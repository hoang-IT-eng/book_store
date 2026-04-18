const menuItems = [
  { label: 'TRANG CHỦ', href: '#' },
  { label: 'DỊCH VỤ', href: '#' },
  { label: 'TIN KHUYẾN MÃI', href: '#' },
  { label: 'GIAO HÀNG', href: '#' },
  { label: 'ĐĂNG NHẬP', href: '#' },
];

export default function Menu() {
  return (
    <nav className="menu">
      <ul>
        {menuItems.map((item) => (
          <li key={item.label}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

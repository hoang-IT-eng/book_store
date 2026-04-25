const menuItems = [
  { label: 'TRANG CHỦ', href: '#' },
  { label: 'DỊCH VỤ', href: '#' },
  { label: 'TIN KHUYẾN MÃI', href: '#' },
  { label: 'GIAO HÀNG', href: '#' },
];

export default function Menu({ user, onLoginClick, onLogout }) {
  return (
    <nav className="menu">
      <ul>
        {menuItems.map((item) => (
          <li key={item.label}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
        <li>
          {user ? (
            <a href="#" onClick={(e) => { e.preventDefault(); onLogout(); }}>
              👤 {user.name} &nbsp;|&nbsp; Đăng xuất
            </a>
          ) : (
            <a href="#" onClick={(e) => { e.preventDefault(); onLoginClick(); }}>
              👤 ĐĂNG NHẬP
            </a>
          )}
        </li>
      </ul>
    </nav>
  );
}

const menus = [
  {
    id: 1,
    title: 'خانه',
    href: '/',
  },
  {
    id: 2,
    title: 'فروشگاه',
    href: '/shop',
  },
  {
    id: 3,
    title: 'وبلاگ',
    href: '/blog',
  },
  {
    id: 4,
    title: 'درباره ما',
    href: '/about',
  },
  {
    id: 5,
    title: 'تماس با ما',
    href: '/contact',
  },
];

function NavMenu() {
  return (
    <nav className="hidden lg:block">
      <ul className="flex items-center gap-8">
        {menus.map((item) => (
          <li key={item.id}>
            <a href={item.href} className="text-gray-700 transition hover:text-sky-600">
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavMenu;

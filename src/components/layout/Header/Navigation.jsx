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
    title: 'محصولات',
    href: '/products',
  },
  {
    id: 4,
    title: 'دسته بندی',
    href: '/categories',
  },
  {
    id: 5,
    title: 'بلاگ',
    href: '/blog',
  },
  {
    id: 6,
    title: 'تماس با ما',
    href: '/contact',
  },
];

function Navigation() {
  return (
    <nav className="hidden lg:block">
      <ul className="flex items-center gap-8">
        {menus.map((item) => (
          <li key={item.id}>
            <a href={item.href} className="text-sm transition text-slate-700 hover:text-slate-900">
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;

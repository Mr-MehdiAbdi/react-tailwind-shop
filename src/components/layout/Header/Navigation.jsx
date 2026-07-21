import { headerMenus } from './menuData';

function Navigation() {
  return (
    <nav className="hidden lg:block">
      <ul className="flex items-center gap-8">
        {headerMenus.map((item) => (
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

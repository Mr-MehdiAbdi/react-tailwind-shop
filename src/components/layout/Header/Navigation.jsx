import { headerMenus } from './menuData';

function Navigation() {
  return (
    <nav className="hidden lg:block">
      <ul className="flex items-center gap-5 xl:gap-7">
        {headerMenus.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              className="text-[13px] font-medium text-slate-600 transition hover:text-slate-900"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;

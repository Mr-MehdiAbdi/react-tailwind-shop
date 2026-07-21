import { headerMenus } from './menuData';

function Navigation() {
  return (
    <nav className="hidden w-full lg:block" dir="rtl">
      <ul className="flex flex-row-reverse items-center justify-end gap-7 xl:gap-9">
        {headerMenus.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              className="text-right text-[14px] font-medium text-slate-600 transition hover:text-slate-900"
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

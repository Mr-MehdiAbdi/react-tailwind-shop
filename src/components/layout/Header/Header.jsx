import { useState } from 'react';
import { FiMenu, FiSearch, FiShoppingBag, FiX } from 'react-icons/fi';

import Container from '../../common/Container';
import IconButton from '../../common/IconButton';

import Logo from './Logo';
import Navigation from './Navigation';
import SearchBox from './SearchBox';
import AuthButtons from './AuthButtons';
import { headerMenus } from './menuData';

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => {
      const nextState = !prev;

      if (nextState) {
        setIsMobileSearchOpen(false);
      }

      return nextState;
    });
  };

  const toggleMobileSearch = () => {
    setIsMobileSearchOpen((prev) => {
      const nextState = !prev;

      if (nextState) {
        setIsMobileMenuOpen(false);
      }

      return nextState;
    });
  };

  return (
    <header className="border-b border-slate-100 bg-white">
      <Container className="max-w-6xl">
        <div className="flex h-16 items-center justify-between gap-2 lg:hidden">
          <div className="flex items-center gap-1 lg:hidden">
            <IconButton
              type="button"
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
              className="h-9 w-9 text-slate-700"
            >
              {isMobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </IconButton>

            <IconButton
              type="button"
              onClick={toggleMobileSearch}
              aria-label={isMobileSearchOpen ? 'بستن جستجو' : 'باز کردن جستجو'}
              className="h-9 w-9 text-slate-700"
            >
              <FiSearch size={19} />
            </IconButton>
          </div>

          <Logo />
        </div>

        <div dir="ltr" className="hidden h-24 items-center gap-8 lg:flex">
          <div className="flex min-w-64 items-center gap-4">
            <div className="relative">
              <button
                type="button"
                aria-label="سبد خرید"
                className="relative rounded-full p-2 text-slate-700 transition hover:bg-slate-100"
              >
                <FiShoppingBag size={25} />
                <span className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full bg-emerald-500 ring-2 ring-white" />
              </button>
            </div>

            <AuthButtons className="h-10 border-slate-400 px-4 py-0 text-[15px] font-medium text-slate-700" />
          </div>

          <div className="mx-auto w-full max-w-xl">
            <SearchBox className="h-10 w-full" inputClassName="text-right" />
          </div>

          <div className="min-w-44 text-right" dir="rtl">
            <Logo />
          </div>
        </div>

        <div className="hidden h-12 items-center justify-end border-t border-slate-100 lg:flex">
          <Navigation />
        </div>

        {isMobileSearchOpen && (
          <div className="pb-4 lg:hidden">
            <SearchBox className="h-10 w-full" inputClassName="w-full" />
          </div>
        )}

        {isMobileMenuOpen && (
          <div className="border-t border-gray-100 py-4 lg:hidden">
            <nav dir="rtl">
              <ul className="space-y-1">
                {headerMenus.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="block rounded-md px-3 py-2 text-right text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="pt-4">
              <AuthButtons className="w-full" />
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}

export default Header;

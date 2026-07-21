import { useState } from 'react';
import { FiHeart, FiMenu, FiSearch, FiShoppingBag, FiX } from 'react-icons/fi';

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
    <header className="border-b border-slate-100 bg-white/95 backdrop-blur">
      <Container className="max-w-6xl">
        <div className="flex h-16 items-center justify-between gap-2 lg:h-18">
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

          <Navigation />

          <div className="hidden items-center gap-2 lg:flex">
            <SearchBox
              className="hidden h-10 rounded-full border-slate-200 lg:flex"
              inputClassName="w-40 xl:w-52"
            />

            <IconButton type="button" className="h-9 w-9 text-slate-600 hover:text-slate-900">
              <FiHeart size={16} />
            </IconButton>

            <IconButton type="button" className="h-9 w-9 text-slate-600 hover:text-slate-900">
              <FiShoppingBag size={16} />
            </IconButton>

            <AuthButtons className="h-10 border-slate-300 px-5 py-0 text-slate-700 hover:border-slate-500" />
          </div>
        </div>

        {isMobileSearchOpen && (
          <div className="pb-4 lg:hidden">
            <SearchBox className="h-10 w-full rounded-full" inputClassName="w-full" />
          </div>
        )}

        {isMobileMenuOpen && (
          <div className="border-t border-gray-100 py-4 lg:hidden">
            <nav>
              <ul className="space-y-1">
                {headerMenus.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="block rounded-md px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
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

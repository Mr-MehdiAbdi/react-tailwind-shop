import Container from '../../common/Container/Container';
import NavMenu from './NavMenu';
import SearchBox from './SearchBox';
import HeaderActions from './HeaderActions';

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <Container>
        <div className="flex items-center justify-between h-20">
          {/* Logo */}

          <h1 className="text-3xl font-black text-slate-800">TipTop</h1>

          <NavMenu />

          <SearchBox />

          <HeaderActions />
        </div>
      </Container>
    </header>
  );
}

export default Header;

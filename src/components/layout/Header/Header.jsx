import Container from '../../common/Container';

import Logo from './Logo';
import Navigation from './Navigation';
import SearchBox from './SearchBox';
import AuthButtons from './AuthButtons';

function Header() {
  return (
    <header className="bg-white border-b">
      <Container>
        <div className="flex items-center justify-between h-20">
          <Logo />

          <Navigation />

          <div className="flex items-center gap-4">
            <SearchBox />

            <AuthButtons />
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Header;

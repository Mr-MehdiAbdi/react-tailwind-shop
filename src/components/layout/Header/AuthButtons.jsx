import Button from '../../common/Button';

function AuthButtons({ className = '' }) {
  return (
    <Button variant="outline" size="sm" className={className}>
      ورود
    </Button>
  );
}

export default AuthButtons;

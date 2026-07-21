import { FiLogIn } from 'react-icons/fi';

import Button from '../../common/Button';

function AuthButtons({ className = '' }) {
  return (
    <Button
      variant="outline"
      size="sm"
      className={`flex-row-reverse gap-2 rounded-lg ${className}`}
    >
      <FiLogIn size={15} />
      <span dir="rtl">ورود/ثبت نام</span>
    </Button>
  );
}

export default AuthButtons;

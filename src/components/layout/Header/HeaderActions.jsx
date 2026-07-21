import { FiHeart, FiShoppingCart, FiUser } from 'react-icons/fi';
import IconButton from '../../common/IconButton/IconButton';

function HeaderActions() {
  return (
    <div className="flex items-center gap-3">
      <IconButton>
        <FiHeart size={20} />
      </IconButton>

      <IconButton>
        <FiShoppingCart size={20} />
      </IconButton>

      <IconButton>
        <FiUser size={20} />
      </IconButton>
    </div>
  );
}

export default HeaderActions;

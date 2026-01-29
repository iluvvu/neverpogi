export {
  fetchIngredients,
  createIngredient,
  updateQuantity,
  deleteIngredient,
} from './api';

export {
  useIngredients,
  useCreateIngredient,
  useUpdateQuantity,
  useDeleteIngredient,
} from './hooks';

export {
  getExpiryStatus,
  getExpiryLabel,
  formatQuantity,
  type ExpiryStatus,
} from './lib';

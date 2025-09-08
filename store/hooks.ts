import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './index';

// React-Redux v9 typed hooks
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

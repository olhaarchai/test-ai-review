'use client';

import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectCurrentUser, selectIsAuthenticated, selectAuthToken, clearAuth } from '@/store/slices/authSlice';

export function useAuth() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const token = useAppSelector(selectAuthToken);

  const logout = () => dispatch(clearAuth());

  return { user, isAuthenticated, token, logout };
}

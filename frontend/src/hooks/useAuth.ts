import { useAuthStore } from '../store/authStore';
import { authApi } from '../api/auth';
import { message } from 'antd';
import { useNavigate } from 'react-router-dom';

export const useAuth = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, login, logout: storeLogout } = useAuthStore();

  const handleLogin = async (email: string, password: string, rememberMe: boolean) => {
    try {
      const response = await authApi.login({ email, password });
      const { accessToken, refreshToken, user: userData } = response.data;
      login(userData, accessToken, refreshToken, rememberMe);
      message.success('Login successful!');
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message || 'Login failed'
        : 'Login failed';
      message.error(errorMessage);
      return false;
    }
  };

  const handleRegister = async (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) => {
    try {
      const response = await authApi.register(data);
      const { accessToken, refreshToken, user: userData } = response.data;
      login(userData, accessToken, refreshToken, false);
      message.success('Registration successful!');
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message || 'Registration failed'
        : 'Registration failed';
      message.error(errorMessage);
      return false;
    }
  };

  const handleLogout = () => {
    storeLogout();
    message.success('Logged out successfully');
    navigate('/login');
  };

  const hasRole = (role: string) => {
    return user?.roles.includes(role) || false;
  };

  const isAdmin = () => hasRole('ADMIN');

  return {
    user,
    isAuthenticated,
    handleLogin,
    handleRegister,
    handleLogout,
    hasRole,
    isAdmin,
  };
};

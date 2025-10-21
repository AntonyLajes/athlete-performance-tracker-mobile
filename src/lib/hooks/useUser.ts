import { useAuth } from './useAuth';

// Hook para acessar dados do usuário atual
export const useUser = () => {
  const { user, isLogged, isLoading } = useAuth();

  return {
    user,
    isLogged,
    isLoading,
    // Helper methods
    isUserLoaded: !!user,
    userName: user?.name || '',
    userEmail: user?.email || '',
  };
};

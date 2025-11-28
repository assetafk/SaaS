import { api } from './api';
import { apiService } from './api';
import { AuthResponse, RegisterDto, LoginDto, User } from '../types/auth.types';

export class AuthService {
  static async register(data: RegisterDto): Promise<AuthResponse> {
    const response = await api.post<{ success: boolean; data: AuthResponse }>('/auth/register', data);
    const { accessToken, refreshToken, user } = response.data.data;
    
    // Store tokens
    apiService.setAuthTokens(accessToken, refreshToken);
    
    return response.data.data;
  }

  static async login(data: LoginDto): Promise<AuthResponse> {
    const response = await api.post<{ success: boolean; data: AuthResponse }>('/auth/login', data);
    const { accessToken, refreshToken, user } = response.data.data;
    
    // Store tokens
    apiService.setAuthTokens(accessToken, refreshToken);
    
    return response.data.data;
  }

  static async getCurrentUser(): Promise<User> {
    const response = await api.get<{ success: boolean; data: User }>('/auth/me');
    return response.data.data;
  }

  static async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear tokens regardless of API call result
      apiService.clearAuthTokens();
    }
  }

  static isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken');
  }
}


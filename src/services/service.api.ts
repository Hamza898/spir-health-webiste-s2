import axios, { AxiosError, AxiosInstance } from 'axios';
import { SpiderGraphResults } from '@/types/quiz';

// Types for Quiz API responses
export type LevelData = Array<{
  questionNumber: string;
  category: string;
  question: string;
  options: string[];
  valueToUpdate: string[] | [{}];
  type: string;
}>;

export type QuizData = {
  level1: LevelData;
  level2: LevelData;
  level3: LevelData;
};

export interface SurveySubmissionPayload {
  survey: {
    level1: Array<{ questionNumber: number; answer: string }>;
    level2: Array<{ questionNumber: number; answer: string }>;
    level3: Array<{ questionNumber: number; answer: string }>;
  };
  graphData: SpiderGraphResults;
  chatBotAnswers: Array<{ question: string; answer: string }>;
  isComplete: boolean;
  token?: string | null;
}

// Type guard to check if data is QuizData
const isQuizData = (data: unknown): data is QuizData => {
  return (
    typeof data === 'object' &&
    data !== null &&
    'level1' in data &&
    'level2' in data &&
    'level3' in data &&
    Array.isArray((data as QuizData).level1) &&
    Array.isArray((data as QuizData).level2) &&
    Array.isArray((data as QuizData).level3)
  );
};

// Create axios instance with default config
const createApiInstance = (): AxiosInstance => {
  const baseURL = import.meta.env.VITE_BACKEND_URL || import.meta.env.VITE_API_URL || 'https://api.staging.spir.health';
  
  if (!import.meta.env.VITE_BACKEND_URL && !import.meta.env.VITE_API_URL) {
    console.warn('⚠️ VITE_BACKEND_URL or VITE_API_URL not set in environment variables. Using default:', baseURL);
  }

  return axios.create({
    baseURL,
    timeout: 30000, // Increased timeout for payment operations (30 seconds)
    headers: {
      'Content-Type': 'application/json',
    },
  });
};

const apiInstance = createApiInstance();

// API service object
export const api = {
  /**
   * Fetches quiz questions from the backend
   * @returns Promise resolving to quiz data with level1, level2, level3 structure
   * @throws Error if the request fails or response format is invalid
   */
  getQuizQuestions: async (): Promise<QuizData> => {
    try {
      const response = await apiInstance.get<{ data?: QuizData } | QuizData>(
        '/api/web/web-survey/questions'
      );
      
      // Handle different response formats
      const responseData = response.data;
      const data = 'data' in responseData ? responseData.data : responseData;
      
      // Validate structure using type guard
      if (!data || !isQuizData(data)) {
        throw new Error('Invalid response format: missing or invalid quiz data');
      }

      return data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        const message = axiosError.response?.data 
          ? (typeof axiosError.response.data === 'object' && 'message' in axiosError.response.data
              ? String(axiosError.response.data.message)
              : 'Could not fetch quiz data from server')
          : axiosError.message || 'Network error occurred';
        
        console.error('Quiz API Error:', {
          message,
          status: axiosError.response?.status,
          statusText: axiosError.response?.statusText,
          data: axiosError.response?.data,
        });
        
        throw new Error(`Could not fetch quiz data from server: ${message}`);
      }
      
      console.error('Quiz API Error:', error);
      throw new Error(
        error instanceof Error 
          ? `Could not fetch quiz data from server: ${error.message}`
          : 'Could not fetch quiz data from server: Unknown error occurred'
      );
    }
  },

  submitSurvey: async (payload: SurveySubmissionPayload): Promise<void> => {
    if (!payload.token) {
      throw new Error('Authentication required to submit survey.');
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    headers['Authorization'] = `Bearer ${payload.token}`;

    await apiInstance.post('/api/web/web-survey/submit', {
      survey: payload.survey,
      graphData: payload.graphData,
      chatBotAnswers: payload.chatBotAnswers,
      isComplete: payload.isComplete,
    }, { headers });
  },

  /**
   * Creates a Stripe checkout session for XP purchase
   * @param xpAmount - Amount of XP to purchase (must be minimum 100 and in multiples of 100)
   * @returns Promise resolving to checkout session URL
   * @throws Error if the request fails
   */
  createXPCheckout: async (xpAmount: number): Promise<string> => {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        throw new Error('Authentication required. Please login first.');
      }

      // Trim token to remove any whitespace
      const cleanToken = token.trim();
      
      if (!cleanToken) {
        throw new Error('Invalid authentication token. Please login again.');
      }

      const baseURL = import.meta.env.VITE_BACKEND_URL || import.meta.env.VITE_API_URL || 'https://api.staging.spir.health';
      
      if (!baseURL || baseURL === 'undefined') {
        throw new Error('API URL not configured. Please set VITE_BACKEND_URL or VITE_API_URL in your .env file.');
      }

      // Correct format: 'Authorization': 'Bearer ${token}' (with space after Bearer)
      const response = await apiInstance.post<{
        success: boolean;
        message: string;
        data: {
          url: string;
        };
      }>(
        '/api/web/web-survey/checkout-xp',
        {
          xpAmount,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${cleanToken}`, // Correct format: 'Bearer ' + token with space
          },
          timeout: 30000, // 30 seconds for payment operations
        }
      );

      if (response.data.success && response.data.data?.url) {
        return response.data.data.url;
      } else {
        throw new Error(response.data.message || 'Failed to create checkout session');
      }
      } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        
        // Handle timeout errors specifically
        if (axiosError.code === 'ECONNABORTED' || axiosError.message.includes('timeout')) {
          const baseURL = import.meta.env.VITE_BACKEND_URL || import.meta.env.VITE_API_URL || 'https://api.staging.spir.health';
          console.error('Request timeout. Check:', {
            baseURL,
            endpoint: '/api/web/web-survey/checkout-xp',
            message: 'Backend may not be running or URL is incorrect'
          });
          throw new Error(`Request timeout. Please check:\n1. Backend server is running\n2. VITE_BACKEND_URL or VITE_API_URL is set correctly\n3. Network connection is working`);
        }
        
        const message = axiosError.response?.data 
          ? (typeof axiosError.response.data === 'object' && 'message' in axiosError.response.data
              ? String(axiosError.response.data.message)
              : 'Failed to create checkout session')
          : axiosError.message || 'Network error occurred';
        
        console.error('Stripe Checkout Error:', {
          message,
          status: axiosError.response?.status,
          statusText: axiosError.response?.statusText,
          data: axiosError.response?.data,
          baseURL: axiosError.config?.baseURL,
        });
        
        throw new Error(`Failed to create checkout session: ${message}`);
      }
      
      console.error('Stripe Checkout Error:', error);
      throw new Error(
        error instanceof Error 
          ? `Failed to create checkout session: ${error.message}`
          : 'Failed to create checkout session: Unknown error occurred'
      );
    }
  },

  /**
   * Verifies XP/Survey payment using token from Stripe redirect
   * @param token - JWT token from Stripe redirect URL
   * @returns Promise resolving to payment verification result with XP amount
   * @throws Error if the request fails or token is invalid/already used
   */
  verifyPayment: async (token: string): Promise<{ isSuccess: boolean; xp: number; message?: string }> => {
    try {
      // Clean and validate token
      const cleanToken = token.trim();
      
      if (!cleanToken) {
        throw new Error('Payment token is required');
      }

      console.log('🔍 Verifying payment with token...', { endpoint: '/api/web/web-survey/verify-payment' });
      
      // Endpoint: GET /api/web/web-survey/verify-payment?token=JWT_TOKEN
      const response = await apiInstance.get<{
        success: boolean;
        message: string;
        data: {
          isSuccess: boolean;
          xp: number;
        };
      }>(
        `/api/web/web-survey/verify-payment?token=${encodeURIComponent(cleanToken)}`
      );

      console.log('📥 Payment verification response:', response.data);

      // Handle response based on API documentation
      if (response.data.success) {
        return {
          isSuccess: response.data.data?.isSuccess ?? true,
          xp: response.data.data?.xp ?? 0,
          message: response.data.message,
        };
      } else {
        // Handle specific error cases from API
        const errorMessage = response.data.message || 'Failed to verify payment';
        
        // Check for specific error cases
        if (errorMessage.includes('already credited') || errorMessage.includes('already used')) {
          throw new Error('XP already credited for this payment. This token has been used.');
        }
        
        if (errorMessage.includes('Invalid token') || errorMessage.includes('invalid')) {
          throw new Error('Invalid or expired payment token. Please contact support.');
        }
        
        throw new Error(errorMessage);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        
        // Handle specific error responses
        if (axiosError.response?.data) {
          const errorData = axiosError.response.data as any;
          const message = errorData.message || 'Failed to verify payment';
          
          // Handle specific error cases
          if (message.includes('already credited') || message.includes('already used')) {
            throw new Error('XP already credited for this payment. This token has been used.');
          }
          
          if (message.includes('Invalid token') || message.includes('invalid')) {
            throw new Error('Invalid or expired payment token. Please contact support.');
          }
          
          console.error('Payment Verification Error:', {
            message,
            status: axiosError.response?.status,
            statusText: axiosError.response?.statusText,
            data: errorData,
          });
          
          throw new Error(message);
        }
        
        const message = axiosError.message || 'Network error occurred';
        console.error('Payment Verification Network Error:', {
          message,
          status: axiosError.response?.status,
          statusText: axiosError.response?.statusText,
        });
        
        throw new Error(`Network error: ${message}`);
      }
      
      // Re-throw if it's already an Error with our custom message
      if (error instanceof Error) {
        throw error;
      }
      
      console.error('Payment Verification Error:', error);
      throw new Error('Failed to verify payment: Unknown error occurred');
    }
  },
};

export default api;
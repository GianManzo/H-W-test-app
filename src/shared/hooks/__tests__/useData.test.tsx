import { renderHook, waitFor } from '@testing-library/react-native';
import { useData } from '../useData';
import { apiClient } from '../../api/apiClient';
import { CryptoService } from '../../services/CryptoService';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';


jest.mock('../../api/apiClient');
jest.mock('../../services/CryptoService');

const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={createTestQueryClient()}>{children}</QueryClientProvider>
);

describe('useData Hook', () => {
  it('deve buscar e descriptografar dados com sucesso', async () => {
    const mockApiResponse = {
      data: {
        success: true,
        data: {
          encrypted: {
            iv: 'iv',
            authTag: 'tag',
            encrypted: 'content',
          },
          secretKey: 'key',
          algorithm: 'aes-256-gcm',
        },
      },
    };

    const mockDecryptedData = [{ id: 1, name: 'User 1' }];

    (apiClient.get as jest.Mock).mockResolvedValue(mockApiResponse);
    (CryptoService.decrypt as jest.Mock).mockReturnValue(mockDecryptedData);

    const { result } = renderHook(() => useData(), { wrapper });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(apiClient.get).toHaveBeenCalledWith('/data-5dYbrVSlMVJxfmco');
    expect(CryptoService.decrypt).toHaveBeenCalledWith('content', 'iv', 'tag', 'key');
    expect(result.current.data).toEqual(mockDecryptedData);
  });

  it('deve lidar com erros da API', async () => {
    (apiClient.get as jest.Mock).mockRejectedValue(new Error('API Error'));

    const { result } = renderHook(() => useData(), { wrapper });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toBeDefined();
  });
});

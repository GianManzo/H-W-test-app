import { useQuery } from '@tanstack/react-query';
import { CryptoService } from '../services/CryptoService';
import { apiClient } from '../api/apiClient';


export interface UserData {
  id: string | number;
  nome: string;
  email: string;
  avatar?: string;
  row_number?: string;
}

interface EncryptedResponse {
  success: boolean;
  data: {
    encrypted: {
      iv: string;
      authTag: string;
      encrypted: string;
    };
    secretKey: string;
    algorithm: string;
  };
}

const fetchData = async (): Promise<UserData[]> => {
  const { data: json } = await apiClient.get<EncryptedResponse>('/data-5dYbrVSlMVJxfmco');

  if (!json.success || !json.data?.encrypted) {
    throw new Error('Formato de resposta inválido');
  }

  const { iv, authTag, encrypted } = json.data.encrypted;
  const { secretKey } = json.data;


  const decryptedData = CryptoService.decrypt(encrypted, iv, authTag, secretKey);


  if (Array.isArray(decryptedData)) {
    return decryptedData;
  }
  return [decryptedData];
};

export const useData = () => {
  return useQuery({
    queryKey: ['usersData'],
    queryFn: fetchData,
    staleTime: 1000 * 60 * 5,
  });
};

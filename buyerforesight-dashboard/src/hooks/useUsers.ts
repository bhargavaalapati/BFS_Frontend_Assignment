import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { User } from '../types/user';

const fetchUsers = async (): Promise<User[]> => {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/users');
  return data;
};

const fetchUserById = async (id: string): Promise<User> => {
  const { data } = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
  return data;
};

// Hook for all users (Dashboard)
export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
};

// Hook for single user (Detail Page)
export const useUser = (id: string | undefined) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => fetchUserById(id!),
    enabled: !!id, // Only run if ID exists
  });
};
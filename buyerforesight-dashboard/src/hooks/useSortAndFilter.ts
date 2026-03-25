import { useState, useMemo } from 'react';
import DOMPurify from 'dompurify';
import type { User } from '../types/user';

export type SortKey = keyof User | 'company';

export const useSortAndFilter = (users: User[] | undefined) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: 'asc' | 'desc' } | null>(null);

  const processedUsers = useMemo(() => {
    if (!users) return [];
    
    // 1. Sanitize & Filter
    const sanitizedTerm = DOMPurify.sanitize(searchTerm).toLowerCase();
    const filtered = users.filter((user) => 
      user.name.toLowerCase().includes(sanitizedTerm) || 
      user.email.toLowerCase().includes(sanitizedTerm)
    );

    // 2. Sort
    if (sortConfig !== null) {
      return [...filtered].sort((a, b) => {
        const aValue = sortConfig.key === 'company' ? a.company.name : a[sortConfig.key as keyof User];
        const bValue = sortConfig.key === 'company' ? b.company.name : b[sortConfig.key as keyof User];
        
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    
    return filtered;
  }, [users, searchTerm, sortConfig]);

  return { searchTerm, setSearchTerm, sortConfig, setSortConfig, processedUsers };
};
import { useQuery } from '@tanstack/react-query';
import { fetchPostings } from '../api/postings';
import { Posting } from '../types/posting';

export function usePostings() {
    return useQuery<Posting[]>({
        queryKey: ['postings'],
        queryFn: fetchPostings,
        staleTime: 1000 * 60 * 5,
    });
}

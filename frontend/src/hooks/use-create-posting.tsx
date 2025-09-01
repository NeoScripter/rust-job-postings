import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createPosting, Post } from '../api/postings';

export function useCreatePosting() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (posting: Post) => createPosting(posting),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['postings'] });
        },
        onError: (error: unknown) => {
            console.error(error);
        },
    });
}

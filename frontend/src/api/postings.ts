import { Posting } from '../types/posting';
import api from './api';
export type Post = Omit<Posting, 'updated_at' | 'id' | 'created_at'>;

export const fetchPostings = async () => {
    const { data } = await api.get('/postings');
    return data;
};

export const createPosting = async (post: Post): Promise<Post[]> => {
    const { data } = await api.post('/postings', post);
    return data;
};


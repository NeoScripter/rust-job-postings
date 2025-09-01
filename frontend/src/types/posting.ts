export type Posting = {
    id: number;
    created_at: string;
    updated_at: string;
    title?: string | null;
    company?: string | null;
    employment?: string | null;
    country?: string | null;
};

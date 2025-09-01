import { cn } from '@udecode/cn';
import { Posting } from '../types/posting';

type PostingCardProps = {
    posting: Posting;
    className?: string;
};

export default function PostingCard({ posting, className }: PostingCardProps) {
    return (
        <article
            className={cn(
                'px-5 py-3.5 w-full shadow-md max-w-80 rounded-sm',
                className
            )}
        >
            <h2 className="font-bold text-sm mb-3.5">{posting.company}</h2>
            <p>{posting.title}</p>
            <div className="flex text-gray-400 items-center gap-3">
                <div>
                    {new Date(posting.updated_at).toLocaleDateString('en-US')}
                </div>
                <div>{posting.employment}</div>
                <div>{posting.country}</div>
            </div>
        </article>
    );
}

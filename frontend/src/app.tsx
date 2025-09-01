import AddPosting from './components/add-posting';
import PostingCard from './components/posting-card';
import { usePostings } from './hooks/use-postings';

export default function App() {
    const { data } = usePostings();

    console.log(data)
    return (
        <div className="p-4 max-w-160 mx-auto space-y-5">
            <h1 className="font-bold text-center text-2xl">Job postings</h1>

            <ul className='grid gap-3 grid-cols-2'>
            {data && data.map(post => (
                <li key={post.id}>
                    <PostingCard posting={post} />
                </li>
            ))} 
            </ul>

            <AddPosting />
        </div>
    );
}

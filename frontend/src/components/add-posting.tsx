import { useReducer } from 'react';
import type { Post } from '../api/postings';
import { useCreatePosting } from '../hooks/use-create-posting';

type State = Post;
type Action = { field: keyof State; value: string };

function reducer(state: State, action: Action): State {
    return { ...state, [action.field]: action.value };
}

export default function AddPosting() {
    const [state, dispatch] = useReducer(reducer, {
        title: '',
        company: '',
        employment: '',
        country: '',
    });

    const createPosting = useCreatePosting();

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        createPosting.mutate(state);
    };

    return (
        <form
            onSubmit={submit}
            className="flex flex-col gap-1"
        >
            <input
                value={state.title ?? ''}
                onChange={(e) =>
                    dispatch({ field: 'title', value: e.target.value })
                }
                placeholder="Title"
                className='border border-gray-300 p-1 rounded-sm'
            />
            <input
                value={state.company ?? ''}
                onChange={(e) =>
                    dispatch({ field: 'company', value: e.target.value })
                }
                placeholder="Company"
                className='border border-gray-300 p-1 rounded-sm'
            />
            <input
                value={state.employment ?? ''}
                onChange={(e) =>
                    dispatch({ field: 'employment', value: e.target.value })
                }
                placeholder="Employment"
                className='border border-gray-300 p-1 rounded-sm'
            />
            <input
                value={state.country ?? ''}
                onChange={(e) =>
                    dispatch({ field: 'country', value: e.target.value })
                }
                placeholder="Country"
                className='border border-gray-300 p-1 rounded-sm'
            />
            <button
                type="submit"
                disabled={createPosting.isPending}
                className='mt-4 border border-black cursor-pointer'
            >
                {createPosting.isPending ? 'Adding...' : 'Add Post'}
            </button>
        </form>
    );
}

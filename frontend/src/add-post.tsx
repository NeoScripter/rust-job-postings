import { useState } from "react";

export default function AddPostForm() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        await fetch('http://localhost:3000/api/posts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, content }),
        });
        // refresh page or state after adding
    };

    return (
        <form onSubmit={submit}>
            <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
            />
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Content"
            />
            <button type="submit">Add Post</button>
        </form>
    );
}

import {  useMutation, useQueryClient } from "@tanstack/react-query"
import type { Note } from "../../types/note";
import { deleteNote } from "../../services/noteService";
import css from './NoteList.module.css';

interface NoteListProps {
    items: Note[]
}


export default function NoteList({ items }: NoteListProps) {

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: deleteNote,
        onSuccess() {
            queryClient.invalidateQueries({ queryKey: ['notes'] })
        }
    })
    return (
        <ul className={css.list}>
            {items.map(item => (
                <li key={item.id} className={css.listItem}>
                    <h2 className={css.title}>{item.title}</h2>
                    <p className={css.content}>{item.content}</p>
                    <div className={css.footer}>
                        <span className={css.tag}>{item.tag}</span>
                        <button
                        className={css.button}
                        onClick={() => mutation.mutate(item.id)}
                        >
                            Delete
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    )

}
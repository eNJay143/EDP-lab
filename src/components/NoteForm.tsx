/**
 * NoteForm Component  (LO 4.1, LO 4.3)
 * ─────────────────────────────────────────────────────────────
 * A controlled form that collects the data for a new note.
 *
 * Props:
 *   onAdd: (note: Omit<Note, 'id' | 'createdAt'>) => void
 *     Called when the user submits a valid note. The parent
 *     (App) is responsible for assigning id and createdAt.
 *
 * Fields:
 *   title     → text input    (required — do not submit if blank)
 *   body      → textarea      (optional)
 *   category  → select        (defaults to 'Work')
 *
 * Behaviour:
 *   - All three fields are controlled inputs (value + onChange).
 *   - The submit button is disabled when title is blank or
 *     contains only whitespace.
 *   - After a successful submit, reset all fields to their
 *     default values.
 *   - Prevent the default form submission event.
 *
 * CSS CLASSES AVAILABLE (already defined in index.css):
 *   .add-task-form      → reuse for the <form> wrapper
 *   .add-task-input     → reuse for title and body inputs
 *   .add-task-btn       → reuse for the submit button
 *
 * NEW CSS to add in notes.css:
 *   .note-form-grid     → two-column grid for title + category
 *   .note-form-select   → styled <select> matching the inputs
 *   .note-form-textarea → styled <textarea> for body
 * ─────────────────────────────────────────────────────────────
 */

// TODO: Import what you need and build the component
import {useState} from 'react'




interface NoteFormProps{
    addNote: (title:string, body:string, category:string)=>void
}

export default function NoteForm({addNote}:NoteFormProps){

    const [title, setTitle] = useState<string>("")
    const [category, setCategory] =useState('Work')
    const [body, setBody] = useState<string>("")
    const submitHandler = (e: React.MouseEvent<HTMLFormElement>) =>{
        e.preventDefault()
        if(title.trim() == "")
        {
            alert("Title is empty.")
            return
        }
        addNote(title,body,category)

    }

    return(
        <form className="add-task-form" onSubmit={submitHandler}>
            <div className="note-form-grid">
                <input className="add-task-input" 
                type="text"
                placeholder="Title"
                value = {title}
                onChange={(e)=>setTitle(e.target.value)}
                >
                </input>
                <select className="note-form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value='Work'>Work</option>
                    <option value='Personal'>Personal</option>
                    <option value='Study'>Study</option>
                    <option value='Other'>Other</option>
                </select>

            </div>
            <textarea className="note-form-textarea" value={body} onChange = {(e)=>setBody(e.target.value)}></textarea>
            <button type="submit" className="add-task-btn">
                Add Note
            </button>
        </form>
    )
}

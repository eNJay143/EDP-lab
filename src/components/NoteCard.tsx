/**
 * NoteCard Component  (LO 4.3, LO 4.4)
 * ─────────────────────────────────────────────────────────────
 * Displays a single note as a card.
 *
 * Props:
 *   note:     Note           — the note object to display
 *   onDelete: (id: number) => void — called when delete is clicked
 *
 * What to display:
 *   - note.title        (card heading)
 *   - note.body preview — show only the first 100 characters,
 *                         append "…" if the body is longer
 *   - note.category     — displayed as a colour-coded badge
 *   - note.createdAt    — formatted as a readable date string
 *                         (e.g. "Apr 9, 2025")
 *   - A delete button   — calls onDelete(note.id) on click
 *
 * Behaviour:
 *   - The delete button must NOT trigger any parent click handler.
 *     Think carefully about event propagation.
 *
 * CSS CLASSES AVAILABLE (already defined in index.css):
 *   .task-delete-btn    → reuse for the delete button
 *
 * NEW CSS to add in notes.css:
 *   .note-card          → card container (white, rounded, shadowed)
 *   .note-card-title    → heading style
 *   .note-card-body     → preview text (muted, small)
 *   .note-card-footer   → flex row for badge + date + delete
 *   .note-badge         → category badge (you decide the colours)
 *   .note-badge--work, --personal, --study, --other
 * ─────────────────────────────────────────────────────────────
 */

// TODO: Import what you need and build the component


export type Category = 'Work' | 'Personal' | 'Study' | 'Other' | 'All' 

export interface Note {
  id: number
  title: string
  body: string
  category: Category
  createdAt: number   // Date.now()
}
export type SortOrder = 'newest' | 'oldest'

interface NoteCardProps{
    note:Note
    onDelete:(id:number)=>void
}

export default function NoteCard({note, onDelete}: NoteCardProps){
    const deleteHandler = () =>
    {
        onDelete(note.id);
    }
    return(
        <li className = "note-card">
            <h1 className = "note-card-title">
                {note.title}
            </h1>
            <p className ="note-card-body">
                {note.body.length > 100 ? note.body.slice(0, 100) + '…' : note.body}
            </p>
            <div className="note-card-footer">
                {new Date(note.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                <span className={`note-badge--${note.category.toLowerCase()}`}>
                {note.category}
                </span>
                <button className="task-delete-btn" onClick={deleteHandler}>
                    Delete
                </button>
            </div>
        </li>
    )
}
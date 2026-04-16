/**
 * NoteList Component  (LO 4.2, LO 4.3)
 * ─────────────────────────────────────────────────────────────
 * Renders the filtered, sorted list of notes.
 *
 * Props:
 *   notes:        Note[]     — already filtered & sorted by App
 *   sortOrder:    SortOrder  — current sort ('newest' | 'oldest')
 *   onSortChange: (order: SortOrder) => void
 *   onDelete:     (id: number) => void — forwarded to each NoteCard
 *
 * What to display:
 *   - A header row with:
 *       • "Notes" heading
 *       • Visible note count badge  (notes.length, not total)
 *       • A <select> or two buttons to switch sortOrder
 *   - A <NoteCard /> for every note in the array
 *   - An empty-state message when notes.length === 0
 *     (e.g. "No notes in this category yet.")
 *
 * Key rule:
 *   Do NOT filter or sort here. The notes prop is already the
 *   correct derived list — just render it.
 *
 * CSS CLASSES AVAILABLE (already defined in index.css):
 *   .task-list-container → reuse for the outer wrapper
 *   .task-list-header    → reuse for the header row
 *   .task-list-title     → reuse for the "Notes" heading
 *   .task-count          → reuse for the count badge
 *   .task-list-empty     → reuse for the empty state message
 *
 * NEW CSS to add in notes.css:
 *   .sort-select         → styled <select> for sort order
 * ─────────────────────────────────────────────────────────────
 */

// TODO: Import what you need and build the component
import NoteCard from './NoteCard.tsx'

export type Category = 'Work' | 'Personal' | 'Study' | 'Other' | 'All' 

export interface Note {
  id: number
  title: string
  body: string
  category: Category
  createdAt: number   // Date.now()
}
export type SortOrder = 'newest' | 'oldest'

interface NoteListProps{
    notes:Note[];
    sortOrder:SortOrder;
    onSortChange:(order:SortOrder)=>void
    onDelete:(id:number)=>void
}
export default function NoteList({notes, sortOrder, onSortChange, onDelete}:NoteListProps){
    return(
        <div className="task-list-container">
            <div className="task-list-header">
                <h1 className="task-list-title">
                    Notes
                </h1>
                <span className="task-count">
                   { notes.length}
                </span>
                <select className="sort-select" value={sortOrder} onChange={(e)=>onSortChange(e.target.value as SortOrder)}>
                    <option value='newest'>newest</option>
                    <option value='oldest'>oldest</option>
                </select>

            </div>
            {
                notes.length > 0 ? (
                    <ol>
                        {
                            notes.map((note)=>(<NoteCard note={note} onDelete = {onDelete}/>))
                        }
                    </ol>
                ) : (
                    <p className="task-list-empty">
                        No Notes
                    </p>
                )
            }
            
        </div>
    )
}

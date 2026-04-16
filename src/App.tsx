/**
 * ============================================================
 * LABORATORY EXERCISE — NOTES APP
 * Course: Event Driven Programming
 * ============================================================
 *
 * LEARNING OUTCOMES:
 *  LO 4.1  Manage multi-field form state with controlled inputs
 *  LO 4.2  Derive filtered/sorted lists from a single source of truth
 *  LO 4.3  Lift state and pass callbacks across 3+ component levels
 *  LO 4.4  Use unique IDs and immutable state update patterns
 *
 * ============================================================
 * DESCRIPTION
 * ============================================================
 *
 * This is the root component of the Notes App.
 * It owns ALL shared state and passes data + callbacks down.
 *
 * State to manage here:
 *   notes          → Note[]          — the master list (never mutate directly)
 *   activeCategory → Category | 'All'— which category the FilterBar selected
 *   sortOrder      → SortOrder       — 'newest' | 'oldest'
 *
 * The app should load with 4 sample notes spread across at
 * least 3 different categories.
 *
 * Derived values (compute inside the component, do NOT store
 * them in state):
 *   filteredNotes  → filter notes by activeCategory, then sort
 *                    by createdAt according to sortOrder.
 *
 * ============================================================
 */

// ── Types ────────────────────────────────────────────────────
export type Category = 'Work' | 'Personal' | 'Study' | 'Other' | 'All' 

export interface Note {
  id: number
  title: string
  body: string
  category: Category
  createdAt: number   // Date.now()
}

export type SortOrder = 'newest' | 'oldest'

// ── Sample data ──────────────────────────────────────────────
const INITIAL_NOTES: Note[] = [
  // TODO: Replace with 4 sample notes covering at least 3 categories
  {id: Date.now()+1, title:"Work Reminders", body: "Clean the office, replace papers", category: 'Work', createdAt: Date.now()}
]

// ── Component ────────────────────────────────────────────────
import NoteForm from './components/NoteForm.tsx'
import NoteList from './components/NoteList.tsx'
import FilterBar from './components/FilterBar.tsx'
// TODO: Import useState and child components, then build App
import {useState} from 'react'

export default function App() {
  // TODO: Declare notes, activeCategory, and sortOrder state
  const [notes,setNotes] = useState<Note[]>(INITIAL_NOTES);
  const [activeCategory,setActiveCategory] = useState<Category>('All');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');

  // TODO: Derive filteredNotes here (filter → sort, no setState)
  const filteredNotes = notes.filter((note)=>(activeCategory=='All'? true : note.category == activeCategory as Category)).sort((a,b)=>(
    sortOrder == 'oldest'? a.createdAt-b.createdAt:b.createdAt-a.createdAt));

  // TODO: Implement handleAddNote, handleDeleteNote
  const onSelectCategory = (category: Category) => {
    setActiveCategory(category);
  }
  const onSortChange = (order:SortOrder) => {
    setSortOrder(order);
  }
  const addNote = (title: string, body:string, category:string) =>
  {
    setNotes(prev=>[...prev, {id:Date.now()+1, title:title, body:body, category:category as Category, createdAt:Date.now()}]);
    alert("Note Added");
  }
  const onDelete = (id:number) =>{
    setNotes(prev=>prev.filter((note)=>note.id!==id));
    alert("Note Deleted");
  }

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Notes App</h1>
        <p>Laboratory Exercise — Controlled Forms, Derived State & Filtering</p>
      </header>

      {/* TODO: Render <NoteForm onAdd={handleAddNote} /> */}
      <NoteForm addNote={addNote} />

      {/* TODO: Render <FilterBar activeCategory={…} onSelect={…} /> */}
      <FilterBar activeCategory={activeCategory} onSelect={onSelectCategory} />

      {/* TODO: Render <NoteList notes={filteredNotes} sortOrder={…}
                       onSortChange={…} onDelete={handleDeleteNote} /> */}
      <NoteList notes={filteredNotes} sortOrder={sortOrder} onSortChange={onSortChange} onDelete={onDelete}/>
    </main>
  )
}

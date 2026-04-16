/**
 * FilterBar Component  (LO 4.2, LO 4.3)
 * ─────────────────────────────────────────────────────────────
 * A row of buttons used to filter notes by category.
 *
 * Props:
 *   activeCategory: Category | 'All'
 *   onSelect:       (category: Category | 'All') => void
 *
 * What to render:
 *   One button for each option in this order:
 *     'All' | 'Work' | 'Personal' | 'Study' | 'Other'
 *
 *   The button matching activeCategory should be visually
 *   highlighted (use the 'active' class defined in index.css).
 *
 * Behaviour:
 *   - Clicking any button calls onSelect with that value.
 *   - Filtering happens in App (derived from state), NOT here.
 *     This component only reports what the user clicked.
 *
 * CSS CLASSES AVAILABLE (already defined in index.css):
 *   .filter-group  → the button row container
 *   .filter-btn    → each individual button
 *   .active        → applied to the currently selected button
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

interface FilterBarProps{
    activeCategory: Category
    onSelect:  (category:Category)=>void 
}

export default function FilterBar({activeCategory,onSelect}: FilterBarProps){

    const clickHandler = (category: Category) => {
        onSelect(category);
    }
    return(
        <div className="filter-group">
            <button value='All' className={`filter-btn${activeCategory == 'All'?" active":""}`} onClick={()=>clickHandler('All')}>
                All
            </button>
            <button value='Work' className={`filter-btn${activeCategory == 'Work'?" active":""}`} onClick={()=>clickHandler('Work')}>
                Work
            </button>
            <button value='Personal' className={`filter-btn${activeCategory == 'Personal'?" active":""}`} onClick={()=>clickHandler('Personal')}>
                Personal
            </button>
            <button value='Study' className={`filter-btn${activeCategory == 'Study'?" active":""}`} onClick={()=>clickHandler('Study')}>
                Study
            </button>
            <button value = 'Other'className={`filter-btn${activeCategory == 'Other'?" active":""}`} onClick={()=>clickHandler('Other')}>
                Other
            </button>
        </div>
    )
}

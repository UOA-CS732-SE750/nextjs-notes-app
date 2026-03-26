import { getNotes } from "@/lib/notes";
import SearchFilter from "@/lib/components/SearchFilter";
import NotesList from "@/lib/components/NotesList";
import NewNoteForm from "@/lib/components/NewNoteForm";

type HomeSearchParams = {
  search?: string;
};

type HomeProps = {
  searchParams: Promise<HomeSearchParams>;
};

// Server Component - demonstrates search params
export default async function Home({ searchParams }: HomeProps) {
  const { search } = await searchParams;
  const allNotes = getNotes();

  // Filter notes based on search param
  const filteredNotes = search
    ? allNotes.filter(
        (note) =>
          note.title.toLowerCase().includes(search.toLowerCase()) ||
          note.content.toLowerCase().includes(search.toLowerCase())
      )
    : allNotes;

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2 text-slate-900">All Notes</h2>
        <p className="text-slate-600 mb-4">
          {filteredNotes.length} note{filteredNotes.length !== 1 ? "s" : ""} found
          {search && ` for "${search}"`}
        </p>

        {/* Client Component for interactive search */}
        <SearchFilter />
      </div>

      {/* Notes List */}
      <NotesList notes={filteredNotes} />

      {/* Create New Note Form - Server Action Demo */}
      <NewNoteForm />
    </div>
  );
}

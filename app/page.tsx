import { getFilteredNotes } from "@/lib/actions/notes-actions";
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
  const filteredNotes = await getFilteredNotes(search);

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

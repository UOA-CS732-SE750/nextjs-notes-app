import Link from "next/link";
import { Note } from "@/lib/notes";

type NotesListProps = {
  notes: Note[];
};

// Server Component - renders list of notes
export default function NotesList({ notes }: NotesListProps) {
  return (
    <div className="grid gap-4 mb-8">
      {notes.map((note) => (
        <Link
          key={note.id}
          href={`/notes/${note.id}`}
          className="block bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6"
        >
          <h3 className="text-xl font-semibold mb-2 text-slate-900">{note.title}</h3>
          <p className="text-slate-600 mb-2 line-clamp-2">{note.content}</p>
          <time className="text-sm text-slate-500">{note.createdAt.toLocaleDateString()}</time>
        </Link>
      ))}

      {notes.length === 0 && (
        <p className="text-center text-slate-500 py-8">No notes found matching your search.</p>
      )}
    </div>
  );
}

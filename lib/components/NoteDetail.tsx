import { Note } from "@/lib/notes";

type NoteDetailProps = {
  note: Note;
};

// Server Component - renders note details
export default function NoteDetail({ note }: NoteDetailProps) {
  return (
    <article className="bg-white rounded-lg shadow-md p-6 mt-4">
      <h1 className="text-3xl font-bold mb-2 text-slate-900">{note.title}</h1>
      <time className="text-slate-500 text-sm block mb-4">
        {note.createdAt.toLocaleDateString()} at {note.createdAt.toLocaleTimeString()}
      </time>
      <p className="text-slate-700 text-lg whitespace-pre-wrap">{note.content}</p>
    </article>
  );
}

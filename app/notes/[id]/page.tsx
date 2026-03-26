import { getNote } from "@/lib/notes";
import Link from "next/link";
import { notFound } from "next/navigation";
import NoteDetail from "@/lib/components/NoteDetail";

type NotePageParams = {
  id: string;
};

type NotePageProps = {
  params: Promise<NotePageParams>;
};

// Server Component - demonstrates path params
export default async function NotePage({ params }: NotePageProps) {
  const { id } = await params;
  const note = getNote(id);

  if (!note) {
    notFound();
  }

  return (
    <div>
      <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Back to all notes
      </Link>

      <NoteDetail note={note} />
    </div>
  );
}

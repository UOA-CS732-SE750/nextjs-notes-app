"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { addNote, getNotes, Note } from "@/lib/notes";

// Server Action to get filtered notes based on search query
export async function getFilteredNotes(search?: string): Promise<Note[]> {
  const allNotes = getNotes();

  if (!search) {
    return allNotes;
  }

  return allNotes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase())
  );
}

// Server Action to create a new note
export async function createNote(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  if (!title || !content) {
    return;
  }

  const note = addNote(title, content);
  revalidatePath("/");
  redirect(`/notes/${note.id}`);
}

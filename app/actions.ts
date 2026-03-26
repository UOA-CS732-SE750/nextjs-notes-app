"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { addNote } from "@/lib/notes";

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

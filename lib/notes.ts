// In-memory data store for notes
export type Note = {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
};

let notes: Note[] = [
  {
    id: "1",
    title: "Welcome Note",
    content: "This is a simple note board demo app!",
    createdAt: new Date("2026-03-27T10:00:00")
  },
  {
    id: "2",
    title: "Next.js Features",
    content:
      "Demonstrates app router, layouts, server/client components, API routes, and server actions.",
    createdAt: new Date("2026-03-27T11:00:00")
  }
];

export function getNotes(): Note[] {
  return notes;
}

export function getNote(id: string): Note | undefined {
  return notes.find((note) => note.id === id);
}

export function addNote(title: string, content: string): Note {
  const newNote: Note = {
    id: String(Date.now()),
    title,
    content,
    createdAt: new Date()
  };
  notes.push(newNote);
  return newNote;
}

export function getNoteCount(): number {
  return notes.length;
}

"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  createNote,
  deleteNote,
  fetchNotes,
  updateNote,
} from "@/services/notes";
import { toast } from "sonner";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { EmptyState } from "@/components/EmptyState";
import { NoteCard } from "@/components/NoteCard";
import { ViewNoteModal } from "@/components/ViewNoteModal";
import { NoteFormModal } from "@/components/NoteFormModal";

interface Note {
  id: string;
  title: string;
  description: string;
  created_at: string;
}

export default function Dashboard() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [viewingNote, setViewingNote] = useState<Note | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      const response = await fetchNotes();

      if (!cancelled && response.ok) {
        setNotes(response.data);
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await createNote(title, description);
      if (res.ok) {
        setNotes((prev) => [...prev, res.data]);
        setIsCreating(false);
        setTitle("");
        setDescription("");
        toast.success(res.message || "Note created");
      }
    } catch (error) {
      console.log(error);
      toast.error("Error in creating note");
    }
  };

  const handleUpdate = async (e: React.FormEvent, id?: string) => {
    e.preventDefault();
    if (!editingNote || !id) return;
    try {
      const res = await updateNote(id, title, description);
      if (res.ok) {
        setEditingNote(null);
        setTitle("");
        setDescription("");
        setNotes((prev) =>
          prev.map((note) => (note.id === id ? res.data : note)),
        );
        toast.success("Note updated");
      }
    } catch (error) {
      console.log(error);
      toast.error("Error in updating note");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      if (confirm("Delete this note?")) {
        const res = await deleteNote(id);
        if (res.ok) {
          setNotes((notes) => notes.filter((note) => note.id !== id));
          toast.success("Note deleted");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("Error in deleting note");
    }
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.description.toLowerCase().includes(search.toLowerCase()),
  );

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setIsCreating(false);
    setEditingNote(null);
  };

  const openNewNote = () => {
    setIsCreating(true);
    setEditingNote(null);
    setTitle("");
    setDescription("");
  };

  const openEditNote = (note: Note) => {
    setEditingNote(note);
    setTitle(note.title);
    setDescription(note.description);
    setIsCreating(false);
    setViewingNote(null);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header
        noteCount={filteredNotes.length}
        onNewNote={openNewNote}
        onLogout={handleLogout}
      />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <SearchBar value={search} onChange={setSearch} />

        {filteredNotes.length === 0 ? (
          <EmptyState search={search} />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onView={setViewingNote}
                onEdit={openEditNote}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      <ViewNoteModal
        note={viewingNote}
        onClose={() => setViewingNote(null)}
        onEdit={openEditNote}
      />

      <NoteFormModal
        isOpen={isCreating || !!editingNote}
        editingNote={editingNote}
        onClose={resetForm}
        onSubmit={editingNote ? handleUpdate : handleCreate}
        title={title}
        description={description}
        onTitleChange={setTitle}
        onDescriptionChange={setDescription}
      />
    </div>
  );
}
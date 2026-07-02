"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  FileText,
  Plus,
  Search,
  LogOut,
  Trash2,
  Edit,
  Calendar,
  X,
  Eye,
} from "lucide-react";
import {
  createNote,
  deleteNote,
  fetchNotes,
  updateNote,
} from "@/services/notes";
import { toast } from "sonner";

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
      console.log(title, description);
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

  const handleUpdate = async (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!editingNote) return;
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

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <FileText className="h-6 w-6 text-gray-400" />
            <h1 className="text-xl font-light text-gray-100">My Notes</h1>
            <span className="text-sm text-gray-500 ml-2">
              {filteredNotes.length} notes
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setIsCreating(true);
                setEditingNote(null);
                setTitle("");
                setDescription("");
              }}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-900 rounded-md hover:bg-gray-200 transition text-sm"
            >
              <Plus className="h-4 w-4" />
              New note
            </button>
            <button
              onClick={handleLogout}
              className="p-2 text-gray-400 hover:text-gray-100 transition"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-gray-100 placeholder-gray-500 focus:outline-none focus:border-gray-500"
          />
        </div>

        {/* Notes Grid */}
        {filteredNotes.length === 0 ? (
          <div className="text-center py-20">
            <FileText className="h-16 w-16 text-gray-700 mx-auto mb-4" />
            <h2 className="text-xl text-gray-400 mb-2">No notes yet</h2>
            <p className="text-gray-500 text-sm">
              {search
                ? "Try a different search term"
                : "Create your first note"}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                onClick={() => setViewingNote(note)}
                className="bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-gray-600 transition group cursor-pointer"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-gray-100 font-medium truncate">
                    {note?.title || "Untitled"}
                  </h3>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingNote(note);
                        setTitle(note?.title);
                        setDescription(note?.description);
                        setIsCreating(false);
                      }}
                      className="p-1 text-gray-400 hover:text-gray-100"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(note.id);
                      }}
                      className="p-1 text-gray-400 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="text-gray-400 text-sm line-clamp-3 mb-3">
                  {note?.description || "No description"}
                </p>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Calendar className="h-3 w-3" />
                  {new Date(note.created_at).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* View Note Modal */}
      {viewingNote && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setViewingNote(null)}
        >
          <div 
            className="bg-gray-800 rounded-lg p-6 w-full max-w-2xl border border-gray-700 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h2 className="text-2xl text-gray-100 font-medium">
                  {viewingNote.title || "Untitled"}
                </h2>
                <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                  <Calendar className="h-3 w-3" />
                  {new Date(viewingNote.created_at).toLocaleString()}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setViewingNote(null);
                    setEditingNote(viewingNote);
                    setTitle(viewingNote.title);
                    setDescription(viewingNote.description);
                    setIsCreating(false);
                  }}
                  className="p-2 text-gray-400 hover:text-gray-100 transition"
                >
                  <Edit className="h-5 w-5" />
                </button>
                <button
                  onClick={() => {
                    setViewingNote(null);
                  }}
                  className="p-2 text-gray-400 hover:text-gray-100 transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="border-t border-gray-700 pt-4 mt-2">
              <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
                {viewingNote.description || "No content"}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create/Edit Modal */}
      {(isCreating || editingNote) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md border border-gray-700">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl text-gray-100">
                {editingNote ? "Edit note" : "New note"}
              </h2>
              <button
                onClick={() => {
                  setIsCreating(false);
                  setEditingNote(null);
                  setTitle("");
                  setDescription("");
                }}
                className="text-gray-400 hover:text-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form
              onSubmit={(e) =>
                editingNote ? handleUpdate(e, editingNote.id) : handleCreate(e)
              }
            >
              <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:border-gray-400 mb-3"
              />
              <textarea
                placeholder="Write your note..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:border-gray-400 resize-none"
              />
              <button
                type="submit"
                className="w-full mt-3 py-2 bg-gray-100 text-gray-900 rounded-md hover:bg-gray-200 transition"
              >
                {editingNote ? "Update" : "Create"} note
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
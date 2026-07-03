import { Edit, Trash2, Calendar } from "lucide-react";

interface Note {
  id: string;
  title: string;
  description: string;
  created_at: string;
}

interface NoteCardProps {
  note: Note;
  onView: (note: Note) => void;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

export function NoteCard({ note, onView, onEdit, onDelete }: NoteCardProps) {
  return (
    <div
      onClick={() => onView(note)}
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
              onEdit(note);
            }}
            className="p-1 text-gray-400 hover:text-gray-100"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(note.id);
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
  );
}
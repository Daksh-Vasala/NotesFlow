import { Calendar, Edit, X } from "lucide-react";

interface Note {
  id: string;
  title: string;
  description: string;
  created_at: string;
}

interface ViewNoteModalProps {
  note: Note | null;
  onClose: () => void;
  onEdit: (note: Note) => void;
}

export function ViewNoteModal({ note, onClose, onEdit }: ViewNoteModalProps) {
  if (!note) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-gray-800 rounded-lg p-6 w-full max-w-2xl border border-gray-700 max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h2 className="text-2xl text-gray-100 font-medium">
              {note.title || "Untitled"}
            </h2>
            <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
              <Calendar className="h-3 w-3" />
              {new Date(note.created_at).toLocaleString()}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => {
                onEdit(note);
                onClose();
              }}
              className="p-2 text-gray-400 hover:text-gray-100 transition"
            >
              <Edit className="h-5 w-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-100 transition"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-4 mt-2">
          <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
            {note.description || "No content"}
          </div>
        </div>
      </div>
    </div>
  );
}
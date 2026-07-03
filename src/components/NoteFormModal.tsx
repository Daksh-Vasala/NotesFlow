import { X } from "lucide-react";

interface Note {
  id: string;
  title: string;
  description: string;
  created_at: string;
}

interface NoteFormModalProps {
  isOpen: boolean;
  editingNote: Note | null;
  onClose: () => void;
  onSubmit: (e: React.FormEvent, id?: string) => void;
  title: string;
  description: string;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
}

export function NoteFormModal({
  isOpen,
  editingNote,
  onClose,
  onSubmit,
  title,
  description,
  onTitleChange,
  onDescriptionChange,
}: NoteFormModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md border border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl text-gray-100">
            {editingNote ? "Edit note" : "New note"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(e, editingNote?.id);
          }}
        >
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:border-gray-400 mb-3"
          />
          <textarea
            placeholder="Write your note..."
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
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
  );
}
import { FileText, Plus, LogOut } from "lucide-react";

interface HeaderProps {
  noteCount: number;
  onNewNote: () => void;
  onLogout: () => void;
}

export function Header({ noteCount, onNewNote, onLogout }: HeaderProps) {
  return (
    <header className="border-b border-gray-800 bg-gray-900 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <FileText className="h-6 w-6 text-gray-400" />
          <h1 className="text-xl font-light text-gray-100">My Notes</h1>
          <span className="text-sm text-gray-500 ml-2">
            {noteCount} notes
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onNewNote}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-900 rounded-md hover:bg-gray-200 transition text-sm"
          >
            <Plus className="h-4 w-4" />
            New note
          </button>
          <button
            onClick={onLogout}
            className="p-2 text-gray-400 hover:text-gray-100 transition"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
import { FileText } from "lucide-react";

interface EmptyStateProps {
  search: string;
}

export function EmptyState({ search }: EmptyStateProps) {
  return (
    <div className="text-center py-20">
      <FileText className="h-16 w-16 text-gray-700 mx-auto mb-4" />
      <h2 className="text-xl text-gray-400 mb-2">No notes yet</h2>
      <p className="text-gray-500 text-sm">
        {search
          ? "Try a different search term"
          : "Create your first note"}
      </p>
    </div>
  );
}
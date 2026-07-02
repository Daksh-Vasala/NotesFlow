export async function fetchNotes() {
  try {
    const res = await fetch("/api/notes", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();
    return {
      ok: res.ok,
      message: data?.message || "Notes fetched",
      data: Array.isArray(data?.data) ? data.data : [],
    };
  } catch (error) {
    console.log(error);
    return { ok: false, message: "Failed to fetch notes", data: [] };
  }
}

export async function createNote(title: string, description: string) {
  try {
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });
    const data = await res.json();
    return {
      ok: res.ok,
      message: data?.message || "Note created",
      data: data?.data,
    };
  } catch (error) {
    console.log(error);
    return { ok: false, message: "Failed to create note", data: null };
  }
}

export async function deleteNote(id: string) {
  try {
    const res = await fetch(`/api/notes/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();
    return {
      ok: res.ok,
      message: data?.message || "Note deleted",
      data: data?.data,
    };
  } catch (error) {
    console.log(error);
    return { ok: false, message: "Failed to delete note", data: null };
  }
}

export async function updateNote(id: string, title: string, description: string) {
  try {
    const res = await fetch(`/api/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description })
    });
    const data = await res.json();
    return {
      ok: res.ok,
      message: data?.message || "Note updated",
      data: data?.data,
    };
  } catch (error) {
    console.log(error);
    return { ok: false, message: "Failed to delete note", data: null };
  }
}

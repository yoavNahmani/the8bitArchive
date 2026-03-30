export type ActionStatus = "idle" | "saving" | "saved" | "error";

export async function saveHighlight(
 songId: string,
 coverLink: string,
 setStatus: (s: ActionStatus) => void,
 onRefresh?: () => void
) {
 setStatus("saving");
 try {
  const res = await fetch("/api/admin/highlight", {
   method: "POST",
   headers: { "Content-Type": "application/json" },
   body: JSON.stringify({ songId, coverLink }),
  });
  if (res.ok) {
   setStatus("saved");
   onRefresh?.();
  } else {
   setStatus("error");
  }
 } catch {
  setStatus("error");
 }
}

export async function renameSong(
 songId: string,
 newName: string,
 setStatus: (s: ActionStatus) => void,
 onRefresh?: () => void
) {
 setStatus("saving");
 try {
  const res = await fetch("/api/admin/rename-song", {
   method: "PUT",
   headers: { "Content-Type": "application/json" },
   body: JSON.stringify({ songId, newName }),
  });
  if (res.ok) {
   setStatus("saved");
   onRefresh?.();
  } else {
   setStatus("error");
  }
 } catch {
  setStatus("error");
 }
}

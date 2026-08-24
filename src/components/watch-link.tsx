import { Play } from "lucide-react";

/** Placeholder "watch the video" entry (F13). */
export default function WatchLink() {
  return (
    <a
      href="#"
      aria-disabled="true"
      title="Video coming soon"
      className="no-print inline-flex items-center gap-1.5 font-sans text-small text-muted"
    >
      <Play className="h-3.5 w-3.5" aria-hidden />
      Watch the video
    </a>
  );
}

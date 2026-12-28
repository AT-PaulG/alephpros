/** Words and shared rules for the private upload page (/admin). Not linked from the site. */

export const INBOX = "inbox/";

/** One upload's folder: UTC date and time, then a random part (2026-12-27-0554-k3f9qa). */
export const BATCH = /^\d{4}-\d{2}-\d{2}-\d{4}-[a-z0-9]{6}$/;

/** A file inside it: its place in the selection, then its cleaned-up name. */
export const UPLOAD_PATH =
  /^inbox\/\d{4}-\d{2}-\d{2}-\d{4}-[a-z0-9]{6}\/\d{3,4}-[A-Za-z0-9._-]{1,80}$/;

/** Header that carries the pickup key (see "Uploading job photos" in the README). */
export const PICKUP_HEADER = "x-upload-key";

/** Starts Claude's "Job photo pickup on upload" task. Useless without PICKUP_TOKEN. */
export const PICKUP_URL =
  "https://api.anthropic.com/v1/claude_code/routines/trig_01C5FmipZu255GZF8ENkccHW/fire";

export const ALLOWED_TYPES = ["image/*", "video/*"];
export const MAX_FILE_BYTES = 2 * 1024 ** 3;

export type UploadDetails = { job: string; city: string };
export type Upload = {
  batch: string;
  details: UploadDetails | null;
  files: { path: string; size: number }[];
};

export const page = {
  title: "Upload job photos",
  lead: "Photos and videos you add here stay private until they're sorted and added to Projects. Sorting starts by itself when an upload finishes.",
};

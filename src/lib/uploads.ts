import { fileExtension } from "@/lib/collectionForm";

/**
 * Server-side content check for uploaded files: the first bytes must match the
 * declared extension, so a renamed executable or script is rejected even if
 * its name looks like a photo or a spreadsheet.
 */
const startsWith = (b: Uint8Array, sig: number[], offset = 0) => sig.every((v, i) => b[offset + i] === v);
const ascii = (b: Uint8Array, from: number, to: number) => String.fromCharCode(...b.subarray(from, to));

const HEIF_BRANDS = ["heic", "heix", "hevc", "hevx", "heim", "heis", "mif1", "msf1"];

export function contentMatchesExtension(name: string, bytes: Uint8Array): boolean {
  const ext = fileExtension(name);
  switch (ext) {
    case "jpg":
    case "jpeg":
      return startsWith(bytes, [0xff, 0xd8, 0xff]);
    case "png":
      return startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    case "webp":
      return ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WEBP";
    case "heic":
    case "heif":
      return ascii(bytes, 4, 8) === "ftyp" && HEIF_BRANDS.includes(ascii(bytes, 8, 12));
    case "pdf":
      return ascii(bytes, 0, 5) === "%PDF-";
    case "xlsx":
      return startsWith(bytes, [0x50, 0x4b, 0x03, 0x04]);
    case "xls":
      return startsWith(bytes, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]);
    case "csv": {
      // Plain text: no NUL bytes in the first 8 KB.
      const head = bytes.subarray(0, 8192);
      return head.length > 0 && !head.includes(0);
    }
    default:
      return false;
  }
}

/** Keeps a safe, readable attachment name (no paths or control characters). */
export function safeFileName(name: string, index: number): string {
  const base = name.split(/[\\/]/).pop() ?? "";
  const ext = fileExtension(base);
  const stem = base
    .slice(0, base.length - (ext ? ext.length + 1 : 0))
    .normalize("NFKD")
    .replace(/[^\w.\- ]+/g, "")
    .trim()
    .slice(0, 80);
  return `${stem || `attachment-${index + 1}`}.${ext}`;
}

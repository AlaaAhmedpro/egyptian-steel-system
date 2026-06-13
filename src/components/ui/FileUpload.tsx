import { useRef, useState } from "react";
import { FileText, Trash2, UploadCloud, Eye } from "lucide-react";
import { cn } from "../../lib/cn";
import { fileSize } from "../../lib/format";
import type { Attachment } from "../../lib/types";
import { Modal } from "./Modal";

export function FileUpload({
  attachments,
  onChange,
  compact = false,
}: {
  attachments: Attachment[];
  onChange: (next: Attachment[]) => void;
  compact?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState<Attachment | null>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const pdfs = Array.from(files).filter((f) => f.type === "application/pdf");
    pdfs.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        onChange([
          ...attachments,
          {
            id: crypto.randomUUID(),
            name: file.name,
            size: file.size,
            dataUrl: reader.result as string,
          },
        ]);
      };
      reader.readAsDataURL(file);
    });
  };

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 text-center transition-colors",
          compact ? "py-4" : "py-8",
          dragging
            ? "border-brand-500 bg-brand-500/5"
            : "border-steel-300 hover:border-brand-500/50 hover:bg-steel-50 dark:border-steel-700 dark:hover:bg-steel-800/40",
        )}
      >
        <UploadCloud className={cn("text-brand-500", compact ? "h-6 w-6" : "h-8 w-8")} />
        <p className="text-sm font-semibold text-steel-700 dark:text-steel-200">
          {compact ? "رفع PDF للإجراء" : "اسحب وأفلت ملف PDF هنا، أو اضغط للاختيار"}
        </p>
        {!compact && (
          <p className="text-xs text-steel-400">يدعم ملفات PDF فقط</p>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          multiple
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {attachments.length > 0 && (
        <div className="space-y-2">
          {attachments.map((a) => (
            <div
              key={a.id}
              className="flex items-center gap-3 rounded-xl border border-steel-200 bg-white p-3 dark:border-steel-700 dark:bg-steel-900"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10 text-red-500">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-steel-700 dark:text-steel-200">
                  {a.name}
                </p>
                <p className="text-xs text-steel-400">{fileSize(a.size)}</p>
              </div>
              {a.dataUrl && (
                <button
                  type="button"
                  onClick={() => setPreview(a)}
                  className="rounded-lg p-2 text-steel-400 hover:bg-steel-100 hover:text-brand-600 dark:hover:bg-steel-800"
                  title="استعراض"
                >
                  <Eye className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onChange(attachments.filter((x) => x.id !== a.id))}
                className="rounded-lg p-2 text-steel-400 hover:bg-red-500/10 hover:text-red-500"
                title="حذف"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={!!preview}
        onClose={() => setPreview(null)}
        title={preview?.name}
        size="lg"
      >
        {preview?.dataUrl ? (
          <iframe
            src={preview.dataUrl}
            title={preview.name}
            className="h-[70vh] w-full rounded-lg border border-steel-200 dark:border-steel-700"
          />
        ) : (
          <p className="py-8 text-center text-sm text-steel-400">
            لا يمكن استعراض هذا الملف (بيانات توضيحية).
          </p>
        )}
      </Modal>
    </div>
  );
}

import { useState, useRef } from 'react';
import { Upload, X, FileText, Image } from 'lucide-react';

interface UploadedFile {
  file: File;
  preview: string | null;
}

interface FileUploadBoxProps {
  label: string;
  condition: string;
  files: UploadedFile[];
  onFilesChange: (files: UploadedFile[]) => void;
}

const ACCEPTED = '.jpg,.jpeg,.png,.pdf';

const FileUploadBox = ({ label, condition, files, onFilesChange }: FileUploadBoxProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    const newFiles: UploadedFile[] = Array.from(fileList)
      .filter(f => /\.(jpe?g|png|pdf)$/i.test(f.name))
      .map(file => ({
        file,
        preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      }));
    onFilesChange([...files, ...newFiles]);
  };

  const removeFile = (idx: number) => {
    const updated = [...files];
    if (updated[idx].preview) URL.revokeObjectURL(updated[idx].preview!);
    updated.splice(idx, 1);
    onFilesChange(updated);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-foreground">{label}</label>
      <div
        className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-colors ${
          dragOver ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
        }`}
        onClick={() => inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={e => { e.preventDefault(); setDragOver(false); addFiles(e.dataTransfer.files); }}
      >
        <Upload size={24} className="mx-auto text-muted-foreground mb-2" />
        <p className="text-sm text-muted-foreground">Drag & drop or click to upload</p>
        <p className="text-xs text-muted-foreground mt-1">JPG, PNG, PDF</p>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED}
          multiple
          className="hidden"
          onChange={e => { addFiles(e.target.files); e.target.value = ''; }}
        />
      </div>

      {files.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {files.map((f, i) => (
            <div key={i} className="relative group w-16 h-16 rounded-lg border border-border overflow-hidden bg-secondary flex items-center justify-center">
              {f.preview ? (
                <img src={f.preview} alt="" className="w-full h-full object-cover" />
              ) : (
                <FileText size={20} className="text-muted-foreground" />
              )}
              <button
                type="button"
                onClick={e => { e.stopPropagation(); removeFile(i); }}
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={12} />
              </button>
              <span className="absolute bottom-0 left-0 right-0 bg-foreground/70 text-background text-[8px] truncate px-0.5 text-center">
                {f.file.name}
              </span>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-warning font-medium">⚠️ {condition}</p>
    </div>
  );
};

export type { UploadedFile };
export default FileUploadBox;

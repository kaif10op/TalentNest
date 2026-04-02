"use client";

import { useState } from "react";
import { UploadCloud, FileText, CheckCircle2, Loader2, XCircle } from "lucide-react";

interface Props {
  onMatchComplete: (data: any) => void;
}

export default function ResumeUploader({ onMatchComplete }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (selectedFile: File) => {
    if (selectedFile.type !== "application/pdf") {
      setError("Please upload a PDF file.");
      return;
    }
    
    setFile(selectedFile);
    setError(null);
    setLoading(true);
    setSuccess(false);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const res = await fetch("/api/resume/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to process resume");
      }

      setSuccess(true);
      onMatchComplete(data);
    } catch (err: any) {
      setError(err.message);
      setFile(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-card border border-border rounded-xl p-6 shadow-sm">
      <h3 className="text-xl font-semibold mb-2">AI Resume Match</h3>
      <p className="text-muted-foreground text-sm mb-4">
        Upload your PDF resume. Our AI will extract your skills and instantly match you with the most relevant jobs!
      </p>
      
      {!file ? (
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className="flex flex-col items-center justify-center w-full h-32 border-2 text-muted-foreground border-dashed border-border rounded-xl cursor-pointer hover:bg-muted/50 hover:border-primary/50 transition-colors"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <UploadCloud className="w-8 h-8 mb-3 text-muted-foreground" />
            <p className="mb-2 text-sm">
              <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs">PDF (MAX. 5MB)</p>
          </div>
          <input type="file" accept="application/pdf" className="hidden" onChange={handleFileChange} />
        </label>
      ) : (
        <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-background">
          <div className="flex items-center gap-3">
            <FileText className="text-primary w-6 h-6" />
            <div className="flex flex-col">
              <span className="text-sm font-medium">{file.name}</span>
              <span className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>
          </div>
          <div>
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
            ) : success ? (
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            ) : (
              <XCircle className="w-5 h-5 text-destructive" />
            )}
          </div>
        </div>
      )}

      {error && (
        <p className="text-sm text-destructive mt-3 flex items-center gap-2">
          <XCircle className="w-4 h-4" /> {error}
        </p>
      )}
    </div>
  );
}

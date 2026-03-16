import React, { useState, useRef } from 'react';
import { Camera, Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import imageCompression from 'browser-image-compression';

const FileUpload = ({ value, onChange, label = "Upload Attachment", multiple = false, accept = "image/*" }) => {
  const [compressing, setCompressing] = useState(false);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setCompressing(true);
    try {
      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1024,
        useWebWorker: true,
      };

      const processedFiles = await Promise.all(
        files.map(async (file) => {
          if (file.type.startsWith('image/')) {
            const compressedFile = await imageCompression(file, options);
            return {
              url: URL.createObjectURL(compressedFile),
              name: file.name,
              file: compressedFile
            };
          }
          return {
            url: URL.createObjectURL(file),
            name: file.name,
            file: file
          };
        })
      );

      if (multiple) {
        onChange([...(value || []), ...processedFiles]);
      } else {
        onChange(processedFiles[0]);
      }
    } catch (error) {
      console.error("Compression error:", error);
    } finally {
      setCompressing(false);
      // Reset inputs
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (cameraInputRef.current) cameraInputRef.current.value = '';
    }
  };

  const removeFile = (index) => {
    if (multiple) {
      const newValue = [...value];
      URL.revokeObjectURL(newValue[index].url);
      newValue.splice(index, 1);
      onChange(newValue);
    } else {
      URL.revokeObjectURL(value.url);
      onChange(null);
    }
  };

  const currentFiles = multiple ? (value || []) : (value ? [value] : []);

  return (
    <div className="space-y-3">
      {label && (
        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block pl-1">
          {label}
        </label>
      )}
      
      <div className="flex flex-wrap gap-3">
        {/* Upload Buttons */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center gap-2 w-20 h-20 md:w-24 md:h-24 bg-white border-2 border-dashed border-gray-200 rounded-2xl hover:border-primary hover:bg-primary/5 transition-all group"
          >
            <Upload size={20} className="text-gray-400 group-hover:text-primary transition-colors" />
            <span className="text-[10px] font-bold text-gray-400 uppercase group-hover:text-primary">File</span>
          </button>

          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="flex flex-col items-center justify-center gap-2 w-20 h-20 md:w-24 md:h-24 bg-white border-2 border-dashed border-gray-200 rounded-2xl hover:border-primary hover:bg-primary/5 transition-all group"
          >
            <Camera size={20} className="text-gray-400 group-hover:text-primary transition-colors" />
            <span className="text-[10px] font-bold text-gray-400 uppercase group-hover:text-primary">Camera</span>
          </button>
        </div>

        {/* Hidden Inputs */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept={accept}
          multiple={multiple}
          className="hidden"
        />
        <input
          type="file"
          ref={cameraInputRef}
          onChange={handleFileChange}
          accept="image/*"
          capture="environment"
          className="hidden"
        />

        {/* Previews */}
        {currentFiles.map((file, i) => (
          <div key={i} className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden border border-gray-200 shadow-sm animate-fade-in group">
            {file.file.type.startsWith('image/') ? (
              <img src={file.url} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50 p-2 text-center">
                <ImageIcon size={20} className="text-gray-300 mb-1" />
                <span className="text-[8px] text-gray-400 font-medium truncate w-full">{file.name}</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => removeFile(i)}
              className="absolute top-1 right-1 w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X size={12} />
            </button>
          </div>
        ))}

        {/* Loading State */}
        {compressing && (
          <div className="flex flex-col items-center justify-center gap-2 w-20 h-20 md:w-24 md:h-24 bg-gray-50 border-2 border-gray-100 rounded-2xl">
            <Loader2 size={18} className="text-primary animate-spin" />
            <span className="text-[9px] font-bold text-primary uppercase">Optimizing</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;

import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Loader2 } from 'lucide-react';
import { extractTextFromFile } from '../utils/fileParser';
import { motion } from 'motion/react';
import clsx from 'clsx';

interface FileUploadProps {
  onUpload: (text: string, fileName: string) => void;
  isProcessing: boolean;
}

export function FileUpload({ onUpload, isProcessing }: FileUploadProps) {
  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        try {
          const text = await extractTextFromFile(file);
          onUpload(text, file.name);
        } catch (error) {
          console.error('Error extracting text:', error);
          alert('Failed to read file. Please try again.');
        }
      }
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
    },
    multiple: false,
    disabled: isProcessing,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
      className="w-full max-w-2xl mx-auto"
    >
      <motion.div
        whileHover={isProcessing ? {} : { scale: 1.02 }}
        whileTap={isProcessing ? {} : { scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        {...getRootProps()}
        className={clsx(
          'border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-colors duration-200 ease-in-out shadow-sm hover:shadow-xl',
          isDragActive ? 'border-indigo-500 bg-indigo-50 shadow-indigo-100' : 'border-slate-300 hover:border-indigo-400 hover:bg-white',
          isProcessing && 'opacity-50 cursor-not-allowed'
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center space-y-4">
          {isProcessing ? (
            <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
          ) : (
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: 'spring', bounce: 0.5 }}
              className="p-4 bg-indigo-100 rounded-full"
            >
              <Upload className="w-8 h-8 text-indigo-600" />
            </motion.div>
          )}
          <div className="space-y-2">
            <p className="text-xl font-semibold text-slate-700">
              {isProcessing ? 'Analyzing Resume...' : 'Upload your resume'}
            </p>
            <p className="text-sm text-slate-500">
              Drag & drop or click to select (PDF, DOCX, TXT)
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

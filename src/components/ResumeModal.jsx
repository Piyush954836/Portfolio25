import { X, Download, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ResumeModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          
          {/* Backdrop (Dark Overlay) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-4xl h-[85vh] bg-surface rounded-xl border border-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-surface">
              <div className="flex items-center gap-2 text-primary">
                <FileText size={20} />
                <h2 className="font-bold text-lg">My Resume</h2>
              </div>
              
              <div className="flex gap-2">
                {/* Download Button */}
                <a 
                  href="/resume.pdf" 
                  download="My_Name_Resume.pdf"
                  className="flex items-center gap-2 bg-primary text-background px-4 py-2 rounded-lg text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  <Download size={16} />
                  <span className="hidden sm:inline">Download</span>
                </a>

                {/* Close Button */}
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-lg text-secondary hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* PDF Viewer (Iframe) */}
            <div className="flex-1 bg-gray-100 w-full h-full relative">
              <iframe 
                src="/resume.pdf" 
                className="w-full h-full"
                title="Resume Preview"
              >
                <p className="text-black p-4">
                    Your browser does not support PDFs. 
                    <a href="/resume.pdf" className="text-blue-600 underline">Download the PDF</a> to view it:
                </p>
              </iframe>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
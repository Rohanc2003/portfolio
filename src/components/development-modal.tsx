"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface DevelopmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
}

export function DevelopmentModal({ isOpen, onClose, projectName }: DevelopmentModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 bg-zinc-950 border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-3">
                Coming Soon
              </h2>
              <p className="text-zinc-400 mb-2">
                <span className="font-semibold text-white">{projectName}</span>
              </p>
              <p className="text-zinc-500 text-sm mb-6">
                This project is currently under development and deployment is coming soon. Check back later for the live demo!
              </p>

              <button
                onClick={onClose}
                className="w-full px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-zinc-200 transition-colors"
              >
                Got It
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

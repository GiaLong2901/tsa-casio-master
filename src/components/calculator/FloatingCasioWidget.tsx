import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { GripHorizontal, Minus, Maximize2, X, Calculator } from 'lucide-react';
import type { FloatingCasioWidgetProps } from '../../types/curriculum';
import { Casio580VNX } from './Casio580VNX';

export const FloatingCasioWidget: React.FC<FloatingCasioWidgetProps> = ({
  isOpen,
  onClose,
  initialCalculatorMode = 'COMP',
}) => {
  const [minimized, setMinimized] = useState(false);
  const constraintsRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();

  return (
    <>
      {/* Full-viewport invisible drag constraint boundary */}
      <div
        ref={constraintsRef}
        className="fixed inset-2 pointer-events-none z-50"
        aria-hidden="true"
      />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            drag
            dragControls={dragControls}
            dragListener={false}
            dragMomentum={false}
            dragElastic={0.05}
            dragConstraints={constraintsRef}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="fixed bottom-4 right-4 z-50 pointer-events-auto w-[348px] max-w-[calc(100vw-16px)] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-[#3B424D] bg-[#181B20] overflow-hidden"
          >
            {/* Drag Handle Header */}
            <div
              onPointerDown={(e) => dragControls.start(e)}
              className="flex items-center justify-between px-3 py-2 bg-gradient-to-r from-[#1F242C] to-[#272D37] border-b border-[#343B46] cursor-grab active:cursor-grabbing select-none touch-none"
            >
              <div className="flex items-center gap-2 text-[#E5E7EB]">
                <GripHorizontal className="w-4 h-4 text-[#9CA3AF]" />
                <Calculator className="w-3.5 h-3.5 text-sky-400" />
                <span className="text-xs font-bold tracking-wide">CASIO fx-580VN X</span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMinimized((m) => !m)}
                  aria-label={minimized ? 'Mở rộng máy tính' : 'Thu gọn máy tính'}
                  title={minimized ? 'Mở rộng' : 'Thu gọn'}
                  className="p-1 rounded-md text-[#9CA3AF] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {minimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Đóng máy tính"
                  title="Đóng"
                  className="p-1 rounded-md text-[#9CA3AF] hover:text-red-400 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Collapsible Calculator Body */}
            {!minimized && (
              <div className="p-1.5 bg-[#14171C]">
                <Casio580VNX
                  mode="floating"
                  initialCalculatorMode={initialCalculatorMode}
                  className="shadow-none border-0"
                />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingCasioWidget;

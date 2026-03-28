import { useState } from 'react';
import { Rnd } from 'react-rnd';
import { motion } from 'framer-motion';

const Window = ({
  id,
  title,
  children,
  onClose,
  onMinimize,
  onMaximize,
  isActive,
  isMaximized,
  zIndex,
  defaultPosition,
  defaultSize,
  bringToFront
}) => {
  // Local state to track position and size during drag/resize
  const [position, setPosition] = useState(defaultPosition);
  const [size, setSize] = useState(defaultSize);

  // When maximized: fill entire viewport
  // When restored: use last known position/size
  const rndSize = isMaximized ? { width: '100vw', height: '100vh' } : size;
  const rndPosition = isMaximized ? { x: 0, y: 0 } : position;

  return (
    <Rnd
      size={rndSize}
      position={rndPosition}
      disableDragging={isMaximized}
      enableResizing={!isMaximized}
      minWidth={320}
      minHeight={240}
      bounds="parent"
      dragHandleClassName="window-drag-handle"
      style={{ zIndex }}
      onMouseDown={() => bringToFront(id)}
      onDragStop={(e, d) => {
        if (!isMaximized) setPosition({ x: d.x, y: d.y });
      }}
      onResizeStop={(e, direction, ref, delta, pos) => {
        if (!isMaximized) {
          setSize({ width: ref.style.width, height: ref.style.height });
          setPosition(pos);
        }
      }}
    >
      <motion.div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: '#0d1117',
          borderRadius: '12px',
          overflow: 'hidden'
        }}
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{
          type: 'spring',
          stiffness: 300, 
          damping: 25
        }}
        className={`glass-window ${isActive ? 'window-active' : ''}`}
      >
        <div className="window-titlebar window-drag-handle flex items-center justify-between px-4 cursor-move select-none">
          <div className="flex items-center gap-2 px-3">
            <button
              className="traffic-btn t-close cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                onClose(id);
              }}
            />
            <button
              className="traffic-btn t-min cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                onMinimize(id);
              }}
            />
            <button
              className="traffic-btn t-max cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                onMaximize(id);
              }}
            />
          </div>
          <span className="font-mono text-white/50 text-xs absolute left-1/2 -translate-x-1/2">
            {title}
          </span>
          <div />
        </div>

        {/* Window body — this must NEVER be transparent */}
        <div
          style={{
            background: '#0d1117',
            flex: 1,
            overflow: 'hidden',
            borderRadius: '0 0 12px 12px',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {children}
        </div>
      </motion.div>
    </Rnd>
  );
};

export default Window;

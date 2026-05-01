import React, { useState } from 'react';
import { motion, useDragControls } from 'framer-motion';

const HEIGHTS = {
  collapsed: 140,
  half: 360,
  expanded: 640,
};

export const BottomSheet = ({ children, defaultState = 'half', states = ['collapsed', 'half', 'expanded'] }) => {
  const [state, setState] = useState(defaultState);
  const dragControls = useDragControls();

  const handleDragEnd = (_, info) => {
    const offset = info.offset.y;
    const velocity = info.velocity.y;
    const cur = states.indexOf(state);
    if ((offset > 60 || velocity > 500) && cur > 0) setState(states[cur - 1]);
    else if ((offset < -60 || velocity < -500) && cur < states.length - 1) setState(states[cur + 1]);
  };

  return (
    <motion.div
      data-testid="bottom-sheet"
      drag="y"
      dragControls={dragControls}
      dragListener={false}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={0.2}
      onDragEnd={handleDragEnd}
      animate={{ height: HEIGHTS[state] }}
      transition={{ type: 'spring', damping: 30, stiffness: 250 }}
      className="absolute bottom-0 left-0 right-0 bg-card border-t border-border rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.12)] overflow-hidden"
      style={{ zIndex: 1000 }}
    >
      <div
        onPointerDown={(e) => dragControls.start(e)}
        className="w-full pt-3 pb-1 cursor-grab active:cursor-grabbing flex justify-center"
        data-testid="bottom-sheet-handle"
      >
        <div className="w-12 h-1.5 bg-muted-foreground/40 rounded-full" />
      </div>
      <div className="px-5 pb-5 h-full overflow-y-auto no-scrollbar">
        {typeof children === 'function' ? children({ state, setState }) : children}
      </div>
    </motion.div>
  );
};

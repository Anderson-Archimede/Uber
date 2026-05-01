import React from 'react';
import { Signal, Wifi, BatteryFull } from 'lucide-react';

export const PhoneFrame = ({ children, hideStatus = false }) => {
  return (
    <div className="phone-shell" data-testid="phone-frame">
      <div className="phone-notch" />
      <div className="phone-viewport bg-background">
        {!hideStatus && (
          <div className="phone-status-bar">
            <span>9:41</span>
            <div className="flex items-center gap-1.5">
              <Signal className="w-4 h-4" strokeWidth={2.5} />
              <Wifi className="w-4 h-4" strokeWidth={2.5} />
              <BatteryFull className="w-5 h-5" strokeWidth={2} />
            </div>
          </div>
        )}
        <div className="absolute inset-0 pt-[50px] pb-[34px]">
          {children}
        </div>
      </div>
      <div className="phone-home-indicator" />
    </div>
  );
};

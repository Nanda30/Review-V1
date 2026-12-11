import React from 'react';
import { CustomizerConfig, PlaceIdParseResult } from '../types/customizer';
import { StepContentQr } from './StepContentQr';
import { StepStyleShape } from './StepStyleShape';

export type MobileTab = 'content' | 'style' | 'preview';

interface EditorPanelProps {
  config: CustomizerConfig;
  placeIdResult: PlaceIdParseResult;
  mobileTab?: MobileTab;
  onUpdate: (patch: Partial<CustomizerConfig>) => void;
  onOpenGuide: () => void;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
  config,
  placeIdResult,
  mobileTab = 'content',
  onUpdate,
  onOpenGuide,
}) => {
  return (
    <div className="space-y-5">
      <div className={mobileTab === 'style' ? 'hidden md:block' : 'block'}>
        <StepContentQr
          config={config}
          placeIdResult={placeIdResult}
          onUpdate={onUpdate}
          onOpenGuide={onOpenGuide}
        />
      </div>
      <div className={mobileTab === 'content' ? 'hidden md:block' : 'block'}>
        <StepStyleShape config={config} onUpdate={onUpdate} />
      </div>
    </div>
  );
};

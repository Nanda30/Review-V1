import React from 'react';
import { CustomizerConfig, PlaceIdParseResult } from '../types/customizer';
import { StepContentQr } from './StepContentQr';
import { StepStyleShape } from './StepStyleShape';

interface EditorPanelProps {
  config: CustomizerConfig;
  placeIdResult: PlaceIdParseResult;
  onUpdate: (patch: Partial<CustomizerConfig>) => void;
  onOpenGuide: () => void;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
  config,
  placeIdResult,
  onUpdate,
  onOpenGuide,
}) => {
  return (
    <div className="space-y-5">
      <StepContentQr
        config={config}
        placeIdResult={placeIdResult}
        onUpdate={onUpdate}
        onOpenGuide={onOpenGuide}
      />
      <StepStyleShape config={config} onUpdate={onUpdate} />
    </div>
  );
};

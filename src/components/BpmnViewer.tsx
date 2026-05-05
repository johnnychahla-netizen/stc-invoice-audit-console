import React from 'react';
interface BpmnViewerProps {
  bpmnXml: string;
  className?: string;
}
export function BpmnViewer({ bpmnXml, className }: BpmnViewerProps) {
  return (
    <div className={className}>
      <div className="text-sm text-gray-500 p-4">
        BPMN Viewer component placeholder. Install bpmn-js to enable diagram rendering.
      </div>
    </div>
  );
}
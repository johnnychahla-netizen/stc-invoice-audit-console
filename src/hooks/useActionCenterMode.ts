import { useState, useEffect } from 'react';
interface ActionCenterMode {
  isEmbedded: boolean;
  taskId: string | null;
  instanceId: string | null;
}
export function useActionCenterMode(): ActionCenterMode {
  const [mode, setMode] = useState<ActionCenterMode>({
    isEmbedded: false,
    taskId: null,
    instanceId: null,
  });
  useEffect(() => {
    const isEmbedded = window.parent !== window;
    if (!isEmbedded) {
      setMode({ isEmbedded: false, taskId: null, instanceId: null });
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const taskId = params.get('taskId');
    const instanceId = params.get('instanceId');
    setMode({ isEmbedded: true, taskId, instanceId });
    const handleMessage = (event: MessageEvent) => {
      if (event.data && typeof event.data === 'object') {
        const { taskId: msgTaskId, instanceId: msgInstanceId } = event.data;
        if (msgTaskId || msgInstanceId) {
          setMode(prev => ({
            ...prev,
            taskId: msgTaskId || prev.taskId,
            instanceId: msgInstanceId || prev.instanceId,
          }));
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);
  return mode;
}
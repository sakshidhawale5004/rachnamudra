import React from 'react';
import { Icon } from './Icons.jsx';
import { useWorkspace } from '../data/workspaceStore.jsx';

export function ToastContainer() {
  const { toasts } = useWorkspace();
  if (!toasts.length) return null;
  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast">
          <Icon
            name={t.tone === 'error' ? 'x' : 'checkCircle'}
            size={16}
            style={{ color: t.tone === 'error' ? '#f08a84' : '#73c29f', flexShrink: 0 }}
          />
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}

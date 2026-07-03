import type { PropsWithChildren } from 'react';
import { Card } from './Card';

interface ModalProps extends PropsWithChildren {
  isOpen: boolean;
  onClose: () => void;
}
export function Modal({ isOpen, onClose, children }: ModalProps) {
  if (!isOpen) return;
  return (
    <Card>
      {children}
      <button onClick={() => onClose()}>Cerrar</button>
    </Card>
  );
}

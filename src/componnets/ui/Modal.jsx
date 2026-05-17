import { Modal as AntModal } from 'antd';

export default function SBModal({ open, onClose, title, children, footer = null, width = 480 }) {
  return (
    <AntModal
      open={open} onCancel={onClose} title={null} footer={footer}
      width={width} centered styles={{ body: { padding: 0 } }}
    >
      {title && (
        <div className="px-6 pt-5 pb-3 border-b border-[#EDE8FF]">
          <h3 className="text-[16px] font-bold text-[#1A1535] m-0">{title}</h3>
        </div>
      )}
      <div className={title ? 'p-6' : ''}>{children}</div>
    </AntModal>
  );
}
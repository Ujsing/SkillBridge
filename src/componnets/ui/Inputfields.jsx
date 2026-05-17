import { Input, Select } from 'antd';

export function SBInput({ label, placeholder, value, onChange, type = 'text', prefix, suffix, size = 'large', className = '' }) {
  return (
    <div className={className}>
      {label && <label className="block text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider mb-1.5">{label}</label>}
      <Input
        type={type} placeholder={placeholder} value={value}
        onChange={onChange} size={size} prefix={prefix} suffix={suffix}
        style={{ borderRadius: 10, borderColor: '#EDE8FF', fontFamily: 'Nunito, sans-serif' }}
      />
    </div>
  );
}

export function SBSelect({ label, placeholder, value, onChange, options, size = 'large', className = '' }) {
  return (
    <div className={className}>
      {label && <label className="block text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider mb-1.5">{label}</label>}
      <Select
        placeholder={placeholder} value={value} onChange={onChange}
        options={options} size={size} style={{ width: '100%', fontFamily: 'Nunito, sans-serif' }}
      />
    </div>
  );
}
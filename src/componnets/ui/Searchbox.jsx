import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

export default function Searchbox({ placeholder = 'Search...', value, onChange, className = '' }) {
  return (
    <Input
      size="large"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      allowClear
      prefix={<SearchOutlined style={{ color: '#8E84A8' }} />}
      className={className}
      style={{ borderRadius: 12, borderColor: '#EDE8FF', background: '#fff', fontFamily: 'Nunito, sans-serif' }}
    />
  );
}
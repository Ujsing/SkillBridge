export function BtnPrimary({ children, onClick, className = '', loading = false, disabled = false, block = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] text-[13px] font-bold text-white cursor-pointer border-0 transition-all
        ${block ? 'w-full' : ''}
        ${disabled || loading ? 'opacity-60 cursor-not-allowed' : 'hover:opacity-90 active:scale-95'}
        ${className}`}
      style={{ background: '#FF6FA3', fontFamily: 'inherit' }}
    >
      {loading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
      {children}
    </button>
  );
}

export function BtnSecondary({ children, onClick, className = '', block = false }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] text-[13px] font-bold text-white cursor-pointer border-0 transition-all hover:opacity-90 active:scale-95
        ${block ? 'w-full' : ''} ${className}`}
      style={{ background: '#9B8FFF', fontFamily: 'inherit' }}
    >
      {children}
    </button>
  );
}

export function BtnGhost({ children, onClick, className = '', block = false }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] text-[13px] font-semibold cursor-pointer transition-all hover:bg-[#FAF8FF] active:scale-95
        ${block ? 'w-full' : ''} ${className}`}
      style={{ background: '#fff', border: '1.5px solid #D5CFFF', color: '#1A1535', fontFamily: 'inherit' }}
    >
      {children}
    </button>
  );
}

export function BtnDanger({ children, onClick, className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-[10px] text-[13px] font-semibold cursor-pointer border-0 transition-all hover:bg-red-50 ${className}`}
      style={{ background: 'transparent', color: '#E05252', fontFamily: 'inherit' }}
    >
      {children}
    </button>
  );
}
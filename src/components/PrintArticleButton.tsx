'use client';

import React from 'react';
import { Printer } from 'lucide-react';

export default function PrintArticleButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a2a44] hover:bg-yellow-400 hover:text-[#1a2a44] text-white text-xs font-bold rounded-xl transition-all shadow-md active:scale-95"
    >
      <Printer size={16} /> Exportar a PDF / Imprimir Artículo
    </button>
  );
}

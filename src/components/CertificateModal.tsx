import React from 'react';
import { 
  X, 
  Award, 
  Printer, 
  Download, 
  CheckCircle2, 
  Building2, 
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { CertificateInfo } from '../types';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  certificate: CertificateInfo | null;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  certificate
}) => {
  if (!isOpen || !certificate) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 rounded-3xl border border-amber-500/40 shadow-2xl overflow-hidden my-8">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2 text-amber-400">
            <Award className="w-5 h-5" />
            <span className="font-bold text-sm text-white">Diploma Oficial de Acreditación Inmobiliaria</span>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-md shadow-amber-500/20"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir Certificado</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Certificate Frame */}
        <div className="p-6 sm:p-10 bg-slate-950 print:p-0">
          <div className="relative border-8 border-double border-amber-500/60 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 p-8 sm:p-12 text-center rounded-2xl shadow-inner space-y-6">
            
            {/* Watermark Logo */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <Building2 className="w-96 h-96 text-amber-400" />
            </div>

            {/* Certificate Header */}
            <div className="space-y-2 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                ACADEMIA NACIONAL DE CORRETAJE DE PROPIEDADES
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-amber-300 tracking-wider">
                CERTIFICADO DE ACREDITACIÓN PROFESIONAL
              </h2>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
                CURSO MASTER EN CORRETAJE, GESTIÓN LEGAL & MARKETING INMOBILIARIO
              </p>
            </div>

            {/* Recipient */}
            <div className="space-y-1 relative z-10 pt-4">
              <span className="text-xs text-slate-400 font-medium">Se confiere el presente título y reconocimiento a:</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight border-b-2 border-amber-500/50 pb-2 inline-block px-8">
                {certificate.studentName}
              </h3>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed relative z-10">
              Por haber completado satisfactoriamente los módulos de formación especializada en <strong className="text-amber-300">Captación de Propiedades al 2%</strong>, <strong className="text-amber-300">Gestión Legal & Estudio de Títulos en el CBR</strong>, y <strong className="text-amber-300">Marketing Inmobiliario 360°</strong>, aprobando con distinción máxima el examen de competencias con una calificación de <strong className="text-emerald-400">{certificate.score}%</strong>.
            </p>

            {/* Seal & Signatures */}
            <div className="grid grid-cols-3 gap-4 items-end pt-8 relative z-10 border-t border-slate-800">
              <div className="text-center space-y-1">
                <div className="h-8 flex items-end justify-center">
                  <span className="font-serif italic text-amber-400 text-sm">Dirección Académica</span>
                </div>
                <div className="w-32 h-0.5 bg-slate-700 mx-auto" />
                <span className="text-[10px] text-slate-400 uppercase block font-semibold">Comité Evaluador</span>
              </div>

              {/* Gold Ribbon Seal */}
              <div className="flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-300 p-1 shadow-lg shadow-amber-500/30 flex items-center justify-center">
                  <div className="w-full h-full bg-slate-950 rounded-full flex flex-col items-center justify-center text-amber-400 p-1">
                    <ShieldCheck className="w-6 h-6" />
                    <span className="text-[7px] font-black uppercase tracking-tighter">VERIFICADO</span>
                  </div>
                </div>
              </div>

              <div className="text-center space-y-1">
                <div className="h-8 flex items-end justify-center">
                  <span className="font-serif italic text-amber-400 text-sm">Registro Legal</span>
                </div>
                <div className="w-32 h-0.5 bg-slate-700 mx-auto" />
                <span className="text-[10px] text-slate-400 uppercase block font-semibold">Reg. Inmobiliario 2026</span>
              </div>
            </div>

            {/* Certificate Footer Metadata */}
            <div className="flex flex-wrap items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-800/60 relative z-10">
              <span>Fecha de Emisión: {new Date(certificate.date).toLocaleDateString('es-CL')}</span>
              <span>Código de Verificación Único: <strong className="text-slate-400 font-mono">{certificate.code}</strong></span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

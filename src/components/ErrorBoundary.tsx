import React, { ErrorInfo, ReactNode } from 'react';
import { Building2, AlertTriangle, RefreshCw, Trash2, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an unhandled error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetCache = () => {
    try {
      // Clear app localStorage keys in case of corrupted data
      const keysToClear = [
        'corretaje_pro_progress_v1',
        'corretaje_pro_last_session_v1',
        'corretaje_pro_career_v1',
        'corretaje_pro_certificate_v1',
        'corretaje_pro_manuals_v2'
      ];
      keysToClear.forEach(key => localStorage.removeItem(key));
    } catch (e) {
      console.warn('Error clearing localStorage:', e);
    }
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 selection:bg-amber-500 selection:text-slate-950 font-sans">
          <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl text-center space-y-6">
            
            {/* Brand Logo */}
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-amber-500 via-amber-400 to-orange-500 p-0.5 shadow-lg shadow-amber-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <Building2 className="w-8 h-8 text-amber-400" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold">
                <AlertTriangle className="w-3.5 h-3.5" /> Corretaje Pro • Asistente de Recuperación
              </div>
              <h1 className="text-xl font-extrabold text-white">
                Ocurrió un problema al cargar la aplicación
              </h1>
              <p className="text-xs text-slate-400 leading-relaxed">
                Detectamos un detalle en la sesión activa. Puedes recargar inmediatamente o restablecer los datos locales temporales para iniciar normalmente.
              </p>
            </div>

            {/* Error Detail preview (collapsible or brief) */}
            {this.state.error && (
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 text-left overflow-x-auto text-[11px] font-mono text-red-300 max-h-32">
                {this.state.error.message || String(this.state.error)}
              </div>
            )}

            {/* Recovery Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={this.handleReload}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 transition-all cursor-pointer active:scale-95"
              >
                <RefreshCw className="w-4 h-4" /> Recargar Aplicación
              </button>

              <button
                onClick={this.handleResetCache}
                className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5 text-amber-400" /> Limpiar Caché Local & Iniciar Limpio
              </button>
            </div>

          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

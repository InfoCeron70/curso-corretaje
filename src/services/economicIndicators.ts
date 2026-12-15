export interface EconomicIndicators {
  uf: number;
  utm: number;
  dolar: number;
  ipc: number;
  ivp: number;
  lastUpdated: string;
  isLive: boolean;
}

export const DEFAULT_UF_VALUE = 38100;

export const FALLBACK_INDICATORS: EconomicIndicators = {
  uf: DEFAULT_UF_VALUE,
  utm: 66362,
  dolar: 940,
  ipc: 0.3,
  ivp: 39500,
  lastUpdated: new Date().toLocaleDateString('es-CL'),
  isLive: false
};

const CACHE_KEY = 'corretaje_pro_chile_indicators';
const CACHE_TIME_KEY = 'corretaje_pro_chile_indicators_time';
const CACHE_DURATION_MS = 1000 * 60 * 60; // 1 hora de caché

export async function fetchLiveEconomicIndicators(): Promise<EconomicIndicators> {
  // 1. Revisar caché local primero
  try {
    const cachedData = localStorage.getItem(CACHE_KEY);
    const cachedTime = localStorage.getItem(CACHE_TIME_KEY);
    
    if (cachedData && cachedTime) {
      const age = Date.now() - Number(cachedTime);
      if (age < CACHE_DURATION_MS) {
        return JSON.parse(cachedData);
      }
    }
  } catch (e) {
    // Si falla localstorage continúa
  }

  // 2. Intentar obtener desde mindicador.cl API pública
  try {
    const response = await fetch('https://mindicador.cl/api', {
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      const data = await response.json();
      const indicators: EconomicIndicators = {
        uf: data.uf?.valor ? Math.round(data.uf.valor) : FALLBACK_INDICATORS.uf,
        utm: data.utm?.valor ? Math.round(data.utm.valor) : FALLBACK_INDICATORS.utm,
        dolar: data.dolar?.valor ? Math.round(data.dolar.valor) : FALLBACK_INDICATORS.dolar,
        ipc: data.ipc?.valor || FALLBACK_INDICATORS.ipc,
        ivp: data.ivp?.valor ? Math.round(data.ivp.valor) : FALLBACK_INDICATORS.ivp,
        lastUpdated: new Date(data.fecha || Date.now()).toLocaleDateString('es-CL'),
        isLive: true
      };

      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(indicators));
        localStorage.setItem(CACHE_TIME_KEY, Date.now().toString());
      } catch (e) {
        // Ignore storage write errors
      }

      return indicators;
    }
  } catch (err) {
    console.warn('No se pudo conectar a la API de indicadores en vivo, usando respaldo referencial.', err);
  }

  return FALLBACK_INDICATORS;
}

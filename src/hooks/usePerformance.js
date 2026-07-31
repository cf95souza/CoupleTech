import { useState, useEffect } from 'react';

export const usePerformance = () => {
  const [isLowEnd, setIsLowEnd] = useState(false);

  useEffect(() => {
    const checkPerformance = () => {
      // Regras para classificar um dispositivo como Low-End (fraco)
      // 1. Aparelhos móveis pequenos
      const isSmallScreen = window.innerWidth <= 768;
      
      // 2. Hardware limitado (Memória RAM < 4GB se suportado pelo navegador)
      const hasLowMemory = navigator.deviceMemory ? navigator.deviceMemory < 4 : false;
      
      // 3. Processador fraco (Menos de 4 cores)
      const hasLowCores = navigator.hardwareConcurrency ? navigator.hardwareConcurrency < 4 : false;

      setIsLowEnd(isSmallScreen || hasLowMemory || hasLowCores);
    };

    checkPerformance();
    window.addEventListener('resize', checkPerformance);
    return () => window.removeEventListener('resize', checkPerformance);
  }, []);

  return { isLowEnd };
};

'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

declare global {
  interface Window {
    tf?: {
      createWidget?: (formId: string, options: { containerEl: HTMLElement }) => void;
    } | (() => void);
  }
}

export default function TypeformEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear any existing content
    container.innerHTML = '';

    const loadTypeform = () => {
      // Check if Typeform script is already loaded
      if (window.tf && typeof window.tf === 'object' && window.tf.createWidget) {
        // Use createWidget API if available
        window.tf.createWidget('01KEQQ5MQZQ9K4VKVGP7XV2SJ4', {
          containerEl: container,
        });
        return;
      }

      // Check if script tag exists
      const existingScript = document.querySelector('script[src="//embed.typeform.com/next/embed.js"]');
      
      if (existingScript) {
        // Script exists, wait a bit and try again or use data attribute method
        const embedDiv = document.createElement('div');
        embedDiv.setAttribute('data-tf-live', '01KEQQ5MQZQ9K4VKVGP7XV2SJ4');
        embedDiv.style.width = '100%';
        embedDiv.style.minHeight = '600px';
        container.appendChild(embedDiv);

        // Try to trigger re-scan after a delay
        setTimeout(() => {
          if (window.tf && typeof window.tf === 'function') {
            (window.tf as () => void)();
          } else if (window.tf && typeof window.tf === 'object' && window.tf.createWidget) {
            container.innerHTML = '';
            window.tf.createWidget('01KEQQ5MQZQ9K4VKVGP7XV2SJ4', {
              containerEl: container,
            });
          }
        }, 200);
        return;
      }

      // Load the script
      const embedDiv = document.createElement('div');
      embedDiv.setAttribute('data-tf-live', '01KEQQ5MQZQ9K4VKVGP7XV2SJ4');
      embedDiv.style.width = '100%';
      embedDiv.style.minHeight = '600px';
      container.appendChild(embedDiv);

      const script = document.createElement('script');
      script.src = '//embed.typeform.com/next/embed.js';
      script.async = true;
      document.body.appendChild(script);
    };

    // Small delay to ensure DOM is ready
    const timeout = setTimeout(loadTypeform, 100);

    return () => {
      clearTimeout(timeout);
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [pathname]);

  return (
    <div 
      ref={containerRef}
      style={{ width: '100%', minHeight: '600px' }}
    />
  );
}

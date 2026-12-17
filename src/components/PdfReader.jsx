import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

// يعرض الصفحة المطلوبة فور توفر بياناتها، مع السماح لـ PDF.js بطلب أجزاء الملف عند الحاجة.
export default function PdfReader({ url, page, zoom, onLoaded, onFirstPage, onError }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const docRef = useRef(null);
  const renderTaskRef = useRef(null);
  const loadStartedAtRef = useRef(0);
  const firstRenderedRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [rendering, setRendering] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!url) return undefined;
    let cancelled = false;
    loadStartedAtRef.current = performance.now();
    firstRenderedRef.current = false;
    setReady(false);
    setRendering(false);
    setProgress(0);
    docRef.current = null;

    const loadingTask = pdfjsLib.getDocument({
      url,
      // اترك PDF.js يستخدم البث التدريجي الافتراضي لبدء عرض الصفحة الأولى
      // قبل اكتمال تنزيل الملف، مع إبقاء طلبات النطاق متاحة عند دعم الخادم.
      rangeChunkSize: 65536,
      disableStream: false,
      disableAutoFetch: false
    });

    loadingTask.onProgress = ({ loaded, total }) => {
      if (!cancelled && total > 0) setProgress(Math.min(99, Math.round((loaded / total) * 100)));
    };

    loadingTask.promise.then((doc) => {
      if (cancelled) { doc.destroy(); return; }
      docRef.current = doc;
      setReady(true);
      setProgress(100);
      onLoaded?.(doc.numPages, Math.round(performance.now() - loadStartedAtRef.current));
    }).catch((error) => {
      if (!cancelled) onError?.(error);
    });

    return () => {
      cancelled = true;
      renderTaskRef.current?.cancel();
      docRef.current = null;
      loadingTask.destroy();
    };
  }, [url]);

  useEffect(() => {
    const doc = docRef.current;
    const canvas = canvasRef.current;
    if (!ready || !doc || !canvas) return undefined;
    let cancelled = false;
    let activeRender = null;
    setRendering(true);

    doc.getPage(page).then(async (pdfPage) => {
      if (cancelled) return;
      const base = pdfPage.getViewport({ scale: 1 });
      const availableWidth = Math.max(240, (wrapRef.current?.clientWidth || base.width) - 8);
      const scale = (availableWidth / base.width) * (zoom / 100);
      const viewport = pdfPage.getViewport({ scale });
      // تقليل عدد بكسلات الرسم على الهواتف لتخفيف وقت المعالجة والذاكرة.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.ceil(viewport.width * dpr);
      canvas.height = Math.ceil(viewport.height * dpr);
      canvas.style.width = `${Math.ceil(viewport.width)}px`;
      canvas.style.height = `${Math.ceil(viewport.height)}px`;

      renderTaskRef.current?.cancel();
      activeRender = pdfPage.render({
        canvasContext: canvas.getContext('2d', { alpha: false, desynchronized: true }),
        viewport,
        transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null
      });
      renderTaskRef.current = activeRender;
      await activeRender.promise;
      if (!cancelled) {
        setRendering(false);
        if (!firstRenderedRef.current) {
          firstRenderedRef.current = true;
          onFirstPage?.(Math.round(performance.now() - loadStartedAtRef.current));
        }
      }
    }).catch((error) => {
      if (!cancelled && error?.name !== 'RenderingCancelledException') onError?.(error);
    });

    return () => {
      cancelled = true;
      activeRender?.cancel();
    };
  }, [ready, page, zoom]);

  return (
    <div ref={wrapRef} style={{ width: '100%', overflow: 'auto', background: '#F8F7FC', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '2px', textAlign: 'center', direction: 'ltr', minHeight: '180px' }}>
      {!ready && (
        <div style={{ padding: '40px 16px', color: '#6D28D9', fontWeight: 700 }} role="status" aria-live="polite">
          جاري تجهيز الكتاب{progress > 0 ? `... ${progress}%` : '...'}
        </div>
      )}
      <canvas ref={canvasRef} style={{ display: ready ? 'inline-block' : 'none', opacity: rendering ? 0.85 : 1 }} />
    </div>
  );
}

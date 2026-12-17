import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

// قارئ PDF حقيقي: يعرض صفحات الملف الأصلي كما هي دون أي تعديل.
export default function PdfReader({ url, page, zoom, onLoaded, onError }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const docRef = useRef(null);
  const renderTaskRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [rendering, setRendering] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    const task = pdfjsLib.getDocument({ url });
    task.promise
      .then((doc) => {
        if (cancelled) { doc.destroy(); return; }
        docRef.current = doc;
        setReady(true);
        if (onLoaded) onLoaded(doc.numPages);
      })
      .catch(() => { if (!cancelled && onError) onError(); });
    return () => {
      cancelled = true;
      if (renderTaskRef.current) renderTaskRef.current.cancel();
      task.destroy();
      docRef.current = null;
    };
  }, [url]);

  useEffect(() => {
    const doc = docRef.current;
    if (!ready || !doc || !canvasRef.current) return undefined;
    let cancelled = false;
    setRendering(true);
    doc.getPage(page).then((pdfPage) => {
      if (cancelled) return;
      const base = pdfPage.getViewport({ scale: 1 });
      const width = (wrapRef.current?.clientWidth || base.width) - 4;
      const scale = (width / base.width) * (zoom / 100);
      const viewport = pdfPage.getViewport({ scale });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const canvas = canvasRef.current;
      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;
      if (renderTaskRef.current) renderTaskRef.current.cancel();
      const task = pdfPage.render({
        canvasContext: canvas.getContext('2d'),
        viewport,
        transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null
      });
      renderTaskRef.current = task;
      task.promise.then(() => { if (!cancelled) setRendering(false); }).catch(() => {});
    }).catch(() => { if (!cancelled && onError) onError(); });
    return () => { cancelled = true; };
  }, [ready, page, zoom]);

  return (
    <div ref={wrapRef} style={{ width: '100%', overflow: 'auto', background: '#F8F7FC', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '2px', textAlign: 'center', direction: 'ltr' }}>
      {!ready && <div style={{ padding: '40px', color: '#6D28D9', fontWeight: 700 }}>جاري تحميل الكتاب...</div>}
      <canvas ref={canvasRef} style={{ display: ready ? 'inline-block' : 'none', opacity: rendering ? 0.6 : 1 }} />
    </div>
  );
}

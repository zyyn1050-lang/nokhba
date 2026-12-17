import React, { Suspense, useEffect, useState } from 'react';
import { STAGES, SUBJECTS } from '../data/curriculum';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';
import { fetchBookEditions, getBookUrl } from '../services/booksService';
const loadPdfReader = () => import('./PdfReader');
const PdfReader = React.lazy(loadPdfReader);

const EXTRA_SUBJECTS = { national: 'التربية الوطنية', quran: 'القرآن الكريم' };
const subjectName = (id) => SUBJECTS.find((s) => s.id === id)?.name || EXTRA_SUBJECTS[id] || id || 'غير مصنّف';

function readStore(key, fallback) {
  try { const v = window.localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function writeStore(key, value) {
  try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* التخزين المحلي غير متاح */ }
}

export default function LibrarySection() {
  const [books, setBooks] = useState([]);
  const [loadState, setLoadState] = useState('loading'); // loading | ok | not_signed_in | not_configured | error
  const [selectedStage, setSelectedStage] = useState('all');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBook, setActiveBook] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [openError, setOpenError] = useState('');
  const [opening, setOpening] = useState(false);
  const [openTimings, setOpenTimings] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [page, setPage] = useState(1);
  const [pageJump, setPageJump] = useState('1');
  const [zoom, setZoom] = useState(100);
  const [bookmarks, setBookmarks] = useState([]);
  const [notes, setNotes] = useState({});
  const [noteInput, setNoteInput] = useState('');

  const load = async () => {
    setLoadState('loading');
    const res = await fetchBookEditions();
    setBooks(res.books);
    setLoadState(res.ok ? 'ok' : res.reason);
  };

  useEffect(() => {
    load();
    if (!isSupabaseConfigured) return undefined;
    const { data: sub } = supabase.auth.onAuthStateChange(() => { setTimeout(load, 0); });
    return () => sub.subscription.unsubscribe();
  }, []);

  const subjectsInUse = [...new Set(books.map((b) => b.subject_id).filter(Boolean))];

  const filteredBooks = books.filter((b) => {
    const stageMatch = selectedStage === 'all' || b.stage_id === selectedStage;
    const subjectMatch = selectedSubject === 'all' || b.subject_id === selectedSubject;
    const q = searchQuery.trim().toLowerCase();
    const hay = `${b.title || ''} ${b.grade || ''} ${b.original_filename || ''} ${b.edition_year || ''}`.toLowerCase();
    return stageMatch && subjectMatch && (!q || hay.includes(q));
  });

  const openBook = async (book) => {
    setOpening(true);
    setOpenError('');
    setOpenTimings({ phase: 'جاري إنشاء رابط آمن...', signedUrlMs: null, pdfReadyMs: null, firstPageMs: null });
    const openStartedAt = performance.now();
    try {
      // لا تنتظر تنزيل شيفرة القارئ قبل إظهار واجهته؛ React.lazy سيحمّلها داخل Suspense
      // بعد إظهار القارئ، بالتوازي مع بدء تحميل ملف PDF.
      const url = await getBookUrl(book.storage_path);
      setOpenTimings({ phase: 'تم تجهيز الرابط، جاري تحميل بيانات PDF...', signedUrlMs: Math.round(performance.now() - openStartedAt), pdfReadyMs: null, firstPageMs: null });
      if (!url) {
        setOpenError('تعذّر فتح هذا الكتاب الآن. حاول مرة أخرى بعد قليل.');
        return;
      }
      const saved = readStore(`nokhba-lib-${book.id}`, { page: 1, bookmarks: [], notes: {} });
      setActiveBook(book);
      setPdfUrl(url);
      setNumPages(0);
      setPage(saved.page || 1);
      setPageJump(String(saved.page || 1));
      setBookmarks(saved.bookmarks || []);
      setNotes(saved.notes || {});
      setZoom(100);
    } catch {
      setOpenError('تعذّر تجهيز قارئ الكتاب. تحققي من الاتصال ثم حاولي مرة أخرى.');
    } finally {
      setOpening(false);
    }
  };

  const persist = (next) => {
    if (!activeBook) return;
    writeStore(`nokhba-lib-${activeBook.id}`, { page, bookmarks, notes, ...next });
  };

  const goPage = (p) => {
    const clamped = Math.min(Math.max(1, p), numPages || 1);
    setPage(clamped);
    setPageJump(String(clamped));
    persist({ page: clamped });
  };

  const toggleBookmark = () => {
    const next = bookmarks.includes(page) ? bookmarks.filter((k) => k !== page) : [...bookmarks, page].sort((a, b) => a - b);
    setBookmarks(next);
    persist({ bookmarks: next });
  };

  const saveNote = () => {
    if (!noteInput.trim()) return;
    const next = { ...notes, [page]: noteInput.trim() };
    setNotes(next);
    setNoteInput('');
    persist({ notes: next });
  };

  const closeReader = () => { setActiveBook(null); setPdfUrl(null); };

  return (
    <div>
      <h2 className="section-title">المكتبة التعليمية للمنهج اليمني</h2>
      <p className="section-sub">
        كتب المنهج الأصلية بصيغة PDF داخل المنصة — قارئ مع تكبير وتصغير وتنقل وإشارات مرجعية وملاحظات.
      </p>

      {loadState === 'loading' && <div className="status-banner">جاري تحميل المكتبة...</div>}
      {loadState === 'not_signed_in' && (
        <div className="status-banner">سجّل الدخول لعرض الكتب وفتحها. الكتب متاحة لأعضاء المنصة المسجّلين.</div>
      )}
      {loadState === 'not_configured' && (
        <div className="status-banner">خدمة المكتبة غير مهيأة حالياً (إعدادات الاتصال بقاعدة البيانات غير مضبوطة).</div>
      )}
      {loadState === 'error' && (
        <div className="status-banner">
          تعذّر تحميل قائمة الكتب. <button type="button" className="btn-secondary" onClick={load}>إعادة المحاولة</button>
        </div>
      )}
      {loadState === 'ok' && books.length === 0 && (
        <div className="status-banner">لا توجد كتب مرفوعة بعد.</div>
      )}
      {openError && <div className="status-banner">{openError}</div>}

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '18px' }}>
        <button type="button" className={selectedStage === 'all' ? 'btn-primary' : 'btn-secondary'} onClick={() => setSelectedStage('all')}>
          جميع المراحل
        </button>
        {STAGES.map((st) => (
          <button key={st.id} type="button" className={selectedStage === st.id ? 'btn-primary' : 'btn-secondary'} onClick={() => setSelectedStage(st.id)}>
            {st.name}
          </button>
        ))}
        <select className="input-field" style={{ maxWidth: '200px' }} value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
          <option value="all">كل المواد</option>
          {subjectsInUse.map((id) => <option key={id} value={id}>{subjectName(id)}</option>)}
        </select>
        <input className="input-field" style={{ maxWidth: '280px' }} placeholder="ابحث عن كتاب أو مادة..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      </div>

      {activeBook && pdfUrl && (
        <div className="card" style={{ marginBottom: '22px', border: '2px solid #6D28D9' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
            <div>
              <span className="badge">{activeBook.grade}</span>
              <span className="badge badge-dark" style={{ marginRight: '6px' }}>{subjectName(activeBook.subject_id)}</span>
              <h3 style={{ fontSize: '18px', fontWeight: 800, marginTop: '6px' }}>{activeBook.title}</h3>
            </div>
            <button type="button" className="btn-secondary" onClick={closeReader}>إغلاق القارئ</button>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px', alignItems: 'center' }}>
            <button type="button" className="btn-secondary" disabled={page <= 1} onClick={() => goPage(page - 1)}>الصفحة السابقة</button>
            <button type="button" className="btn-secondary" disabled={!numPages || page >= numPages} onClick={() => goPage(page + 1)}>الصفحة التالية</button>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const target = Number.parseInt(pageJump, 10);
                if (Number.isInteger(target) && target >= 1 && target <= numPages) goPage(target);
                else setPageJump(String(page));
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <label htmlFor="pdf-page-jump" style={{ fontSize: '13px', fontWeight: 700 }}>انتقال إلى صفحة:</label>
              <input
                id="pdf-page-jump"
                className="input-field"
                type="number"
                inputMode="numeric"
                min="1"
                max={numPages || undefined}
                value={pageJump}
                onChange={(e) => setPageJump(e.target.value)}
                disabled={!numPages}
                aria-label="رقم صفحة PDF"
                style={{ width: '76px', minWidth: '76px', padding: '8px' }}
              />
              <button type="submit" className="btn-secondary" disabled={!numPages}>انتقال</button>
            </form>
            <button type="button" className="btn-secondary" onClick={() => setZoom((z) => Math.min(250, z + 20))}>تكبير +</button>
            <button type="button" className="btn-secondary" onClick={() => setZoom((z) => Math.max(60, z - 20))}>تصغير -</button>
            <button type="button" className="btn-primary" onClick={toggleBookmark}>
              {bookmarks.includes(page) ? 'إزالة الإشارة المرجعية' : 'حفظ إشارة مرجعية'}
            </button>
          </div>

          {openTimings && <div className="status-banner" role="status" style={{ marginBottom: '8px', fontSize: '12px' }}>
        {openTimings.phase}{openTimings.signedUrlMs != null ? ` | الرابط: ${(openTimings.signedUrlMs / 1000).toFixed(2)} ث` : ''}{openTimings.pdfReadyMs != null ? ` | تجهيز PDF: ${(openTimings.pdfReadyMs / 1000).toFixed(2)} ث` : ''}{openTimings.firstPageMs != null ? ` | ظهور الصفحة: ${(openTimings.firstPageMs / 1000).toFixed(2)} ث` : ''}
      </div>}
      <div style={{ fontSize: '12px', color: '#6D28D9', fontWeight: 700, marginBottom: '6px' }}>
            صفحة {page} من {numPages || '...'} (التكبير: {zoom}%)
          </div>

          <Suspense fallback={<div className="status-banner">جاري تجهيز قارئ PDF...</div>}>
            <PdfReader
              url={pdfUrl}
              page={page}
              zoom={zoom}
              onLoaded={(n, elapsedMs) => {
                setNumPages(n);
                setOpenTimings((t) => ({ ...t, phase: 'تم تجهيز بيانات PDF، جاري رسم الصفحة الأولى...', pdfReadyMs: elapsedMs }));
              }}
              onFirstPage={(elapsedMs) => setOpenTimings((t) => ({ ...t, phase: 'ظهرت الصفحة الأولى بنجاح.', firstPageMs: elapsedMs }))}
              onError={() => setOpenError('تعذّر عرض صفحات هذا الكتاب. أغلق القارئ وافتحه من جديد.')}
            />
          </Suspense>

          <div className="grid-2" style={{ marginTop: '14px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 700 }}>إضافة ملاحظة شخصية لهذه الصفحة:</label>
              <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                <input className="input-field" value={noteInput} onChange={(e) => setNoteInput(e.target.value)} placeholder="اكتب ملاحظتك الدراسية..." />
                <button type="button" className="btn-primary" onClick={saveNote}>حفظ</button>
              </div>
              {notes[page] && <div className="status-banner" style={{ marginTop: '8px' }}>ملاحظتك المحفوظة: {notes[page]}</div>}
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>الإشارات المرجعية المحفوظة ({bookmarks.length}):</div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {bookmarks.length === 0 ? (
                  <span style={{ fontSize: '13px', color: '#4B5563' }}>لا توجد إشارات مرجعية بعد.</span>
                ) : (
                  bookmarks.map((bm) => (
                    <button key={bm} type="button" className="badge" style={{ cursor: 'pointer', border: 'none' }} onClick={() => goPage(bm)}>
                      صفحة {bm}
                    </button>
                  ))
                )}
              </div>
              <div style={{ fontSize: '11px', color: '#6B7280', marginTop: '8px' }}>الإشارات والملاحظات تُحفظ على هذا الجهاز.</div>
            </div>
          </div>
        </div>
      )}

      <div className="grid-3">
        {filteredBooks.map((book) => (
          <div key={book.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span className="badge">{book.grade}</span>
              <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '8px 0 6px' }}>{book.title}</h3>
              <p style={{ fontSize: '13px', color: '#4B5563', marginBottom: '4px' }}>المادة: {subjectName(book.subject_id)}</p>
              {book.edition_year && <p style={{ fontSize: '12px', color: '#4B5563' }}>سنة الإصدار: {book.edition_year}</p>}
              <p dir="ltr" style={{ fontSize: '11px', color: '#9CA3AF', marginBottom: '12px', textAlign: 'right', wordBreak: 'break-all' }}>
                {(book.original_filename || '').replace(/^نسخة من /, '')}
              </p>
            </div>
            <button type="button" className="btn-primary" disabled={opening} onClick={() => openBook(book)}>
              {opening ? 'جاري الفتح...' : 'فتح الكتاب في القارئ'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

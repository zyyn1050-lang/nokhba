import React, { useState } from 'react';
import { STAGES, SAMPLE_BOOKS } from '../data/curriculum';

export default function LibrarySection({ books, onAwardPoints }) {
  const [selectedStage, setSelectedStage] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBook, setActiveBook] = useState(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [bookmarks, setBookmarks] = useState([]);
  const [notes, setNotes] = useState({});
  const [noteInput, setNoteInput] = useState('');

  const allBooks = books && books.length > 0 ? books : SAMPLE_BOOKS;
  const filteredBooks = allBooks.filter((b) => {
    const stageMatch = selectedStage === 'all' || b.stageId === selectedStage;
    const q = searchQuery.trim().toLowerCase();
    const queryMatch = !q || b.title.toLowerCase().includes(q) || b.grade.toLowerCase().includes(q) || b.subjectName.toLowerCase().includes(q);
    return stageMatch && queryMatch;
  });

  const openBook = (book) => {
    setActiveBook(book);
    setPageIndex(0);
    setZoom(100);
    if (onAwardPoints) onAwardPoints(10, 'فتح كتاب في المكتبة الرقمية');
  };

  const toggleBookmark = () => {
    if (!activeBook) return;
    const key = `${activeBook.id}-p${pageIndex + 1}`;
    setBookmarks((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  const saveNote = () => {
    if (!activeBook || !noteInput.trim()) return;
    const key = `${activeBook.id}-p${pageIndex + 1}`;
    setNotes((prev) => ({ ...prev, [key]: noteInput.trim() }));
    setNoteInput('');
  };

  return (
    <div>
      <h2 className="section-title">المكتبة التعليمية للمنهج اليمني</h2>
      <p className="section-sub">
        من الصف الأول الابتدائي إلى الصف الثالث الثانوي — قارئ إلكتروني تفاعلي مع حفظ الصفحة والإشارات والملاحظات.
      </p>
      {(!books || books.length === 0) && <div className="status-banner">المعروض حالياً نماذج توضيحية لواجهة المكتبة، وليس كتباً مدرسية رسمية. ستُضاف المناهج والكتب المعتمدة بعد استلام مصادرها.</div>}

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '18px' }}>
        <button type="button" className={selectedStage === 'all' ? 'btn-primary' : 'btn-secondary'} onClick={() => setSelectedStage('all')}>
          جميع المراحل
        </button>
        {STAGES.map((st) => (
          <button
            key={st.id}
            type="button"
            className={selectedStage === st.id ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setSelectedStage(st.id)}
          >
            {st.name}
          </button>
        ))}
        <input
          className="input-field"
          style={{ maxWidth: '280px' }}
          placeholder="ابحث عن كتاب أو صف أو مادة..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {activeBook && (
        <div className="card" style={{ marginBottom: '22px', border: '2px solid #6D28D9' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
            <div>
              <span className="badge">{activeBook.grade}</span>
              <span className="badge badge-dark" style={{ marginRight: '6px' }}>{activeBook.subjectName}</span>
              <h3 style={{ fontSize: '18px', fontWeight: 800, marginTop: '6px' }}>{activeBook.title}</h3>
            </div>
            <button type="button" className="btn-secondary" onClick={() => setActiveBook(null)}>إغلاق القارئ</button>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
            <button type="button" className="btn-secondary" disabled={pageIndex <= 0} onClick={() => setPageIndex((p) => Math.max(0, p - 1))}>
              الصفحة السابقة
            </button>
            <button
              type="button"
              className="btn-secondary"
              disabled={pageIndex >= activeBook.pages.length - 1}
              onClick={() => setPageIndex((p) => Math.min(activeBook.pages.length - 1, p + 1))}
            >
              الصفحة التالية
            </button>
            <button type="button" className="btn-secondary" onClick={() => setZoom((z) => Math.min(130, z + 10))}>تكبير +</button>
            <button type="button" className="btn-secondary" onClick={() => setZoom((z) => Math.max(85, z - 10))}>تصغير -</button>
            <button type="button" className="btn-primary" onClick={toggleBookmark}>
              {bookmarks.includes(`${activeBook.id}-p${pageIndex + 1}`) ? 'إزالة الإشارة المرجعية' : 'حفظ إشارة مرجعية'}
            </button>
          </div>

          {activeBook.chapters && activeBook.chapters.length > 0 && (
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
              {activeBook.chapters.map((ch, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="btn-secondary"
                  style={{ fontSize: '12px' }}
                  onClick={() => setPageIndex(Math.min(activeBook.pages.length - 1, Math.max(0, (ch.pageStart || 1) - 1)))}
                >
                  {ch.title}
                </button>
              ))}
            </div>
          )}

          <div
            style={{
              background: '#F8F7FC',
              borderRadius: '14px',
              padding: '20px',
              fontSize: `${Math.round((15 * zoom) / 100)}px`,
              border: '1px solid #E5E7EB',
              marginBottom: '14px'
            }}
          >
            <div style={{ fontSize: '12px', color: '#6D28D9', fontWeight: 700, marginBottom: '6px' }}>
              صفحة {pageIndex + 1} من {activeBook.pages.length} (التكبير: {zoom}%)
            </div>
            <p>{activeBook.pages[pageIndex]}</p>
          </div>

          <div className="grid-2">
            <div>
              <label style={{ fontSize: '13px', fontWeight: 700 }}>إضافة ملاحظة شخصية لهذه الصفحة:</label>
              <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                <input className="input-field" value={noteInput} onChange={(e) => setNoteInput(e.target.value)} placeholder="اكتب ملاحظتك الدراسية..." />
                <button type="button" className="btn-primary" onClick={saveNote}>حفظ</button>
              </div>
              {notes[`${activeBook.id}-p${pageIndex + 1}`] && (
                <div className="status-banner" style={{ marginTop: '8px' }}>
                  ملاحظتك المحفوظة: {notes[`${activeBook.id}-p${pageIndex + 1}`]}
                </div>
              )}
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>الإشارات المرجعية المحفوظة ({bookmarks.length}):</div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {bookmarks.length === 0 ? (
                  <span style={{ fontSize: '13px', color: '#4B5563' }}>لا توجد إشارات مرجعية بعد.</span>
                ) : (
                  bookmarks.map((bm) => <span key={bm} className="badge">{bm}</span>)
                )}
              </div>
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
              <p style={{ fontSize: '13px', color: '#4B5563', marginBottom: '12px' }}>المادة: {book.subjectName}</p>
            </div>
            <button type="button" className="btn-primary" onClick={() => openBook(book)}>
              فتح الكتاب في القارئ
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

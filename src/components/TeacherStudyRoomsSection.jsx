import React, { useState } from 'react';

export default function TeacherStudyRoomsSection({ user }) {
  const [rooms, setRooms] = useState([
    { id: 'r1', name: 'غرفة مراجعة الرياضيات - الصف التاسع', subject: 'الرياضيات', members: 6 },
    { id: 'r2', name: 'مذاكرة العلوم والأحياء - الإعدادية', subject: 'العلوم', members: 4 }
  ]);
  const [newRoomName, setNewRoomName] = useState('');
  const [boardNote, setBoardNote] = useState('السبورة التفاعلية المشتركة: اكتب هنا خطوات حل المسألة أو ملخص الدرس.');

  const createRoom = (e) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;
    setRooms((prev) => [{ id: `r-${Date.now()}`, name: newRoomName.trim(), subject: 'عام', members: 1 }, ...prev]);
    setNewRoomName('');
  };

  return (
    <div className="grid-2">
      <div>
        <h2 className="section-title">غرف الدراسة الجماعية والسبورة التفاعلية</h2>
        <p className="section-sub">انضم إلى غرفة مذاكرة أو أنشئ غرفة جديدة لحل الواجبات ومشاركة الملاحظات.</p>

        <form onSubmit={createRoom} className="card" style={{ marginBottom: '14px', display: 'flex', gap: '8px' }}>
          <input className="input-field" value={newRoomName} onChange={(e) => setNewRoomName(e.target.value)} placeholder="اسم غرفة المذاكرة الجديدة..." />
          <button type="submit" className="btn-primary">إنشاء غرفة</button>
        </form>

        <div style={{ display: 'grid', gap: '10px' }}>
          {rooms.map((r) => (
            <div key={r.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 800 }}>{r.name}</div>
                <div style={{ fontSize: '12px', color: '#4B5563' }}>المشاركون: {r.members}</div>
              </div>
              <span className="badge">نشطة</span>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginTop: '14px' }}>
          <label style={{ fontSize: '13px', fontWeight: 700 }}>السبورة التفاعلية المشتركة:</label>
          <textarea className="textarea-field" rows="4" value={boardNote} onChange={(e) => setBoardNote(e.target.value)} style={{ marginTop: '6px' }} />
        </div>
      </div>

      <div>
        <h2 className="section-title">بوابة المعلمين والمجموعات التعليمية</h2>
        <p className="section-sub">صلاحيات المعلم محصورة بمجموعاته وطلابه دون صلاحيات إدارة الموقع الكاملة.</p>
        <div className="card">
          <span className="badge badge-dark">الدور الحالي: {user?.role === 'teacher' ? 'معلم' : 'معاينة بوابة المعلم'}</span>
          <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '10px 0 6px' }}>إدارة المجموعات والواجبات</h3>
          <ul style={{ paddingRight: '18px', fontSize: '14px', color: '#374151', display: 'grid', gap: '6px' }}>
            <li>إنشاء مجموعات دراسية ودعوة الطلاب برمز انضمام خاص.</li>
            <li>إرسال واجبات منزلية واختبارات قصيرة مخصصة للمجموعة.</li>
            <li>متابعة تقارير تقدم طلاب المجموعة وإضافة ملاحظات تربوية.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

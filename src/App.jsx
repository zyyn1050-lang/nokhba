import React, { useState, useEffect, useCallback } from 'react';
import RobotAssistant from './components/RobotAssistant';
import AuthModal from './components/AuthModal';
import LibrarySection from './components/LibrarySection';
import InteractiveLabsSection from './components/InteractiveLabsSection';
import AiAssistantSection from './components/AiAssistantSection';
import WeeklyQuizSection from './components/WeeklyQuizSection';
import LiveCompetitionsSection from './components/LiveCompetitionsSection';
import CommunitySafeChatSection from './components/CommunitySafeChatSection';
import TeacherStudyRoomsSection from './components/TeacherStudyRoomsSection';
import ProfileReportsSection from './components/ProfileReportsSection';
import OwnerAndFounderSection from './components/OwnerAndFounderSection';
import { checkBackendHealth } from './services/apiClient';
import { supabase, isSupabaseConfigured } from './services/supabaseClient';
import { loadUserFromSession, signOutAccount } from './services/authService';

const GUEST_USER = {
  firstName: 'زائر',
  lastName: 'نُخبة',
  displayName: 'طالب نُخبة',
  grade: 'الصف التاسع الأساسي',
  schoolName: 'غير محددة (سجّل دخولك لتحديدها)',
  role: 'guest',
  points: 0,
  preferences: {
    difficultSubject: 'الرياضيات',
    learningStyle: 'الأمثلة والخطوات',
    targetGrade: 'امتياز (95%+)'
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(GUEST_USER);
  const [authMode, setAuthMode] = useState('register');
  const isSignedIn = Boolean(user.id);
  const [quizHistory, setQuizHistory] = useState([]);
  const [dailyAnswered, setDailyAnswered] = useState(false);
  const [backendStatus, setBackendStatus] = useState(false);
  const [appearance, setAppearance] = useState({ theme: null, navOrder: null, homeOrder: null });
  const [siteConfig, setSiteConfig] = useState({
    tagline: 'تعلّم اليوم، وتفوّق غداً',
    founderName: 'مؤسسة ومطورة منصة NOKHBA',
    founderBio:
      'تأسست منصة NOKHBA | نُخبة برؤية تعليمية تهدف إلى تمكين طلاب المنهج اليمني من الأول الابتدائي وحتى الثالث الثانوي بأدوات رقمية مجانية وتفاعلية.'
  });

  useEffect(() => {
    checkBackendHealth().then((res) => setBackendStatus(res.connected));
    if (isSupabaseConfigured) {
      supabase.from('site_settings').select('tagline,founder_name,founder_bio,theme,nav_order,home_order').eq('id','main').maybeSingle().then(({data}) => {
        if (!data) return;
        setSiteConfig({tagline:data.tagline,founderName:data.founder_name,founderBio:data.founder_bio});
        setAppearance({theme:data.theme,navOrder:data.nav_order,homeOrder:data.home_order});
      });
    }
  }, []);
  const handleSiteConfigUpdate = useCallback((cfg) => setSiteConfig(prev => ({...prev,...cfg})), []);
  const handleAppearanceUpdate = useCallback((value) => setAppearance(value), []);

  // استعادة الجلسة ومراقبة تسجيل الدخول والخروج واستعادة كلمة المرور
  useEffect(() => {
    if (!isSupabaseConfigured) return undefined;
    supabase.auth.getSession().then(({ data }) => {
      loadUserFromSession(data.session).then((u) => { if (u) setUser(u); });
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      // ملاحظة: لا نستدعي Supabase مباشرة داخل المراقب لتفادي التعليق؛ نؤجله
      setTimeout(async () => {
        if (event === 'SIGNED_OUT') {
          setUser(GUEST_USER);
        } else if (event === 'PASSWORD_RECOVERY') {
          setAuthMode('newpass');
          setShowAuth(true);
        } else if (session) {
          const u = await loadUserFromSession(session);
          if (u) setUser(u);
        }
      }, 0);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const openAuth = (mode = 'register') => {
    setAuthMode(mode);
    setShowAuth(true);
  };

  const awardPoints = (pts) => {
    setUser((prev) => ({ ...prev, points: (prev.points || 0) + pts }));
  };

  const navItems = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'library', label: 'المكتبة التعليمية' },
    { id: 'labs', label: 'الأنشطة والمختبرات' },
    { id: 'ai', label: 'المساعد الذكي' },
    { id: 'quizzes', label: 'الاختبارات' },
    { id: 'competitions', label: 'المسابقات المباشرة' },
    { id: 'community', label: 'المجتمع والدردشة' },
    { id: 'rooms', label: 'غرف الدراسة والمعلمون' },
    { id: 'profile', label: 'ملفي والتقارير' },
    { id: 'owner', label: 'المؤسسة ولوحة المالكة' }
  ];
  const orderedNavItems = appearance.navOrder?.length ? [...navItems].sort((a,b) => appearance.navOrder.indexOf(a.id) - appearance.navOrder.indexOf(b.id)) : navItems;
  const themeVars = appearance.theme ? {
    '--purple-main': appearance.theme.primary, '--purple-dark': appearance.theme.primaryDark,
    '--purple-light': appearance.theme.soft, '--bg-primary': appearance.theme.background,
    '--bg-soft': appearance.theme.soft, '--bg-card': appearance.theme.card,
    '--black-ink': appearance.theme.text, '--border-light': appearance.theme.border
  } : {};
  const homeOrder = appearance.homeOrder || ['robot','daily','plan','status'];

  return (
    <div className="app-shell" style={themeVars}>
      <header className="topbar">
        <div className="brand-group" onClick={() => setActiveTab('home')}>
          <img src="/assets/nokhba-logo.svg" alt="NOKHBA" style={{ height: '42px' }} />
          <div>
            <div className="brand-tagline">{siteConfig.tagline}</div>
          </div>
        </div>

        <nav className="nav-scroll" aria-label="التنقل الرئيسي">
          {orderedNavItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="user-actions">
          <span className="badge">{user.points} نقطة</span>
          {isSignedIn ? (
            <>
              <span className="badge">{user.displayName}</span>
              <button type="button" className="btn-secondary" onClick={signOutAccount}>
                تسجيل الخروج
              </button>
            </>
          ) : (
            <button type="button" className="btn-primary" onClick={() => openAuth('register')}>
              الحساب والتسجيل
            </button>
          )}
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'home' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="card" style={{ background: 'linear-gradient(135deg, #FFFFFF 0%, #F3E8FF 100%)' }}>
              <span className="badge">منصة المنهج اليمني الذكية • مجانية للطلاب</span>
              <h1 style={{ fontSize: '26px', fontWeight: 800, margin: '10px 0 6px' }}>
                أهلاً بك، {user.displayName} 👋
              </h1>
              <p style={{ fontSize: '14px', color: '#4B5563', marginBottom: '14px' }}>
                {user.grade} • <strong>{user.schoolName}</strong>
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button type="button" className="btn-primary" onClick={() => setActiveTab('library')}>
                  استكشف المكتبة الرقمية
                </button>
                <button type="button" className="btn-secondary" onClick={() => setActiveTab('ai')}>
                  اسأل NOKHBA AI
                </button>
                <button type="button" className="btn-secondary" onClick={() => setActiveTab('competitions')}>
                  المسابقات المباشرة
                </button>
              </div>
            </div>

            <div style={{ order: homeOrder.indexOf('robot') }}><RobotAssistant
              message="مرحباً! أنا روبوت نُخبة الذكي. يمكنك بدء تحدي اليوم لكسب 20 نقطة، أو فتح كتب المنهج اليمني التفاعلية."
              onAskAi={() => setActiveTab('ai')}
            /></div>

            <div className="grid-3" style={{ order: Math.min(...['daily','plan','status'].map(id => homeOrder.indexOf(id) < 0 ? 99 : homeOrder.indexOf(id))) }}>
              <div className="card" style={{ order: homeOrder.indexOf('daily') }}>
                <span className="badge">تحدي اليوم</span>
                <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '8px 0' }}>سؤال سريع في العلوم</h3>
                <p style={{ fontSize: '13px', color: '#4B5563', marginBottom: '10px' }}>
                  ما العضية المسؤولة عن إنتاج الطاقة في الخلية الحية؟
                </p>
                {!dailyAnswered ? (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => { setDailyAnswered(true); awardPoints(20); }}
                    >
                      الميتوكوندريا
                    </button>
                    <button type="button" className="btn-secondary" onClick={() => setDailyAnswered(true)}>
                      الريبوسومات
                    </button>
                  </div>
                ) : (
                  <div className="status-banner">الإجابة الصحيحة هي الميتوكوندريا (+20 نقطة).</div>
                )}
              </div>

              <div className="card" style={{ order: homeOrder.indexOf('plan') }}>
                <span className="badge">خطة الدراسة الشخصية</span>
                <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '8px 0' }}>تركيزك الحالي</h3>
                <p style={{ fontSize: '13px', color: '#4B5563', marginBottom: '10px' }}>
                  المادة: {user.preferences?.difficultSubject || 'الرياضيات'} • الأسلوب: {user.preferences?.learningStyle}
                </p>
                <button type="button" className="btn-secondary" onClick={() => setActiveTab('profile')}>
                  عرض الخطة والتقارير
                </button>
              </div>

              <div className="card" style={{ order: homeOrder.indexOf('status') }}>
                <span className="badge badge-dark">حالة الربط التقني</span>
                <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '8px 0' }}>الخادم والخدمات</h3>
                <p style={{ fontSize: '13px', color: '#4B5563', marginBottom: '10px' }}>
                  الخادم المحلي: {backendStatus ? 'متصل (Port 4000)' : 'وضع الواجهة المستقلة'}
                  <br />
                  الحسابات وقاعدة البيانات: {isSupabaseConfigured ? 'مهيّأة (Supabase)' : 'غير مهيّأة'}
                </p>
                <button type="button" className="btn-secondary" onClick={() => setActiveTab('owner')}>
                  إعدادات الإدارة والمؤسسة
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'library' && <LibrarySection onAwardPoints={awardPoints} />}
        {activeTab === 'labs' && <InteractiveLabsSection onAwardPoints={awardPoints} />}
        {activeTab === 'ai' && <AiAssistantSection user={user} />}
        {activeTab === 'quizzes' && (
          <WeeklyQuizSection
            onAwardPoints={awardPoints}
            onSaveQuizResult={(res) => setQuizHistory((prev) => [res, ...prev])}
          />
        )}
        {activeTab === 'competitions' && <LiveCompetitionsSection onAwardPoints={awardPoints} />}
        {activeTab === 'community' && <CommunitySafeChatSection user={user} />}
        {activeTab === 'rooms' && <TeacherStudyRoomsSection user={user} />}
        {activeTab === 'profile' && (
          <ProfileReportsSection
            user={user}
            quizHistory={quizHistory}
            onUpdateSchool={(newSc) => setUser((prev) => ({ ...prev, schoolName: newSc }))}
          />
        )}
        {activeTab === 'owner' && (
          <OwnerAndFounderSection
            siteConfig={siteConfig}
            onUpdateSiteConfig={handleSiteConfigUpdate}
            onUpdateAppearance={handleAppearanceUpdate}
          />
        )}
      </main>

      <footer className="footer">
        NOKHBA | نُخبة — {siteConfig.tagline} • منصة تعليمية مخصصة لطلاب المنهج اليمني
      </footer>

      {showAuth && (
        <AuthModal
          key={authMode}
          initialMode={authMode}
          onClose={() => setShowAuth(false)}
        />
      )}
    </div>
  );
}

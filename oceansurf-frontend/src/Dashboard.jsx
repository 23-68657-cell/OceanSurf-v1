import { useState, useEffect, useRef } from 'react';
import LearningModules from './LearningModules.jsx';
import AIQuestionGenerator from './AIQuestionGenerator.jsx';

// ── Inline styles as JS objects ──────────────────────────────────────────────
const colors = {
  primary: '#0EA5E9',
  primaryDark: '#2563EB',
  primaryLight: '#38BDF8',
  bg: '#F8FAFC',
  white: '#FFFFFF',
  text: '#0F172A',
  textMuted: '#64748B',
  border: '#E2E8F0',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#8B5CF6',
};

// ── Sample Data ──────────────────────────────────────────────────────────────
const students = [
  { name: 'Maria Santos', grade: '5', subject: 'Science', progress: 85, score: 92, last: '2 hrs ago', status: 'Active' },
  { name: 'Juan dela Cruz', grade: '5', subject: 'Math', progress: 62, score: 78, last: '5 hrs ago', status: 'In Progress' },
  { name: 'Ana Reyes', grade: '5', subject: 'English', progress: 40, score: 55, last: '1 day ago', status: 'Needs Help' },
  { name: 'Carlo Mendoza', grade: '5', subject: 'Science', progress: 90, score: 95, last: '30 mins ago', status: 'Active' },
  { name: 'Sofia Garcia', grade: '5', subject: 'Math', progress: 73, score: 84, last: '3 hrs ago', status: 'In Progress' },
  { name: 'Luis Torres', grade: '5', subject: 'English', progress: 55, score: 68, last: '2 days ago', status: 'Needs Help' },
];

const activities = [
  { icon: '📦', time: '10 mins ago', text: 'You uploaded Science Module 3' },
  { icon: '🤖', time: '1 hr ago', text: 'AI generated 15 new questions for Math' },
  { icon: '🎮', time: '2 hrs ago', text: 'Maria Santos completed OceanSurf Run' },
  { icon: '✏️', time: '3 hrs ago', text: 'You edited questions in English Module 1' },
  { icon: '👥', time: '5 hrs ago', text: 'Multiplayer session started — 12 students joined' },
];

const quickActions = [
  { icon: '📤', label: 'Upload Module', desc: 'Add new learning material', color: '#0EA5E9' },
  { icon: '🤖', label: 'Generate AI Questions', desc: 'Let AI build your quiz', color: '#8B5CF6' },
  { icon: '📝', label: 'Review Questions', desc: 'Check AI-generated Qs', color: '#10B981' },
  { icon: '🎮', label: 'Create Multiplayer', desc: 'Start a live game room', color: '#F59E0B' },
  { icon: '📊', label: 'View Reports', desc: 'Track student progress', color: '#EF4444' },
];

const navItems = [
  { icon: '🏠', label: 'Dashboard', id: 'dashboard' },
  { icon: '📚', label: 'Learning Modules', id: 'modules' },
  { icon: '🤖', label: 'AI Question Generator', id: 'ai' },
  { icon: '👥', label: 'Students', id: 'students' },
  { icon: '🎮', label: 'Multiplayer', id: 'multiplayer' },
  { icon: '📊', label: 'Reports', id: 'reports' },
  { icon: '⚙️', label: 'Settings', id: 'settings' },
];

const tasks = [
  { label: 'Review AI Questions', due: 'Today', color: colors.danger },
  { label: 'Upload Science Module', due: 'Tomorrow', color: colors.warning },
  { label: 'Check Student Reports', due: 'Friday', color: colors.primary },
];

// ── Calendar Widget ──────────────────────────────────────────────────────────
function CalendarWidget() {
  const today = new Date();
  const month = today.toLocaleString('default', { month: 'long', year: 'numeric' });
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div>
      <p style={{ fontWeight: 600, fontSize: 13, color: colors.text, marginBottom: 10 }}>{month}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2, fontSize: 11 }}>
        {['S','M','T','W','T','F','S'].map((d, i) => (
          <div key={i} style={{ textAlign: 'center', color: colors.textMuted, fontWeight: 600, padding: '2px 0' }}>{d}</div>
        ))}
        {cells.map((d, i) => (
          <div key={i} style={{
            textAlign: 'center', padding: '4px 2px', borderRadius: 6,
            background: d === today.getDate() ? colors.primary : 'transparent',
            color: d === today.getDate() ? '#fff' : d ? colors.text : 'transparent',
            fontWeight: d === today.getDate() ? 700 : 400,
            cursor: d ? 'pointer' : 'default',
          }}>{d || ''}</div>
        ))}
      </div>
    </div>
  );
}

// ── Interactive Line Chart ────────────────────────────────────────────────────
function LineChart() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const hoverRef = useRef(-1);
  const progressRef = useRef(0);

  const data = [65, 78, 55, 90, 82, 95, 88];
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const pad = { top: 24, right: 20, bottom: 32, left: 40 };

  const draw = (canvas, progress, hoverIdx) => {
    const ctx = canvas.getContext('2d');
    const W = canvas.offsetWidth * window.devicePixelRatio;
    const H = canvas.offsetHeight * window.devicePixelRatio;
    canvas.width = W;
    canvas.height = H;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    const w = canvas.offsetWidth, h = canvas.offsetHeight;
    const chartW = w - pad.left - pad.right;
    const chartH = h - pad.top - pad.bottom;

    ctx.clearRect(0, 0, w, h);

    // Grid + Y labels
    for (let i = 0; i <= 4; i++) {
      const y = pad.top + (chartH / 4) * i;
      const val = 100 - i * 25;
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(w - pad.right, y); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '10px system-ui';
      ctx.textAlign = 'right';
      ctx.fillText(val, pad.left - 6, y + 4);
    }

    // X labels
    labels.forEach((label, i) => {
      const x = pad.left + (chartW / (data.length - 1)) * i;
      ctx.fillStyle = '#94A3B8';
      ctx.font = '10px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, h - 6);
    });

    // Animated progress — only draw up to `progress` fraction
    const visiblePoints = Math.floor(progress * (data.length - 1));
    const frac = (progress * (data.length - 1)) - visiblePoints;

    const pts = data.map((val, i) => ({
      x: pad.left + (chartW / (data.length - 1)) * i,
      y: pad.top + chartH - ((val / 100) * chartH),
    }));

    // Gradient fill
    const gradient = ctx.createLinearGradient(0, pad.top, 0, h - pad.bottom);
    gradient.addColorStop(0, 'rgba(14,165,233,0.25)');
    gradient.addColorStop(1, 'rgba(14,165,233,0)');

    ctx.beginPath();
    pts.slice(0, visiblePoints + 2).forEach((pt, i) => {
      const actualPt = i <= visiblePoints ? pt : {
        x: pts[visiblePoints].x + (pts[visiblePoints + 1]?.x - pts[visiblePoints].x) * frac,
        y: pts[visiblePoints].y + (pts[visiblePoints + 1]?.y - pts[visiblePoints].y) * frac,
      };
      i === 0 ? ctx.moveTo(actualPt.x, actualPt.y) : ctx.lineTo(actualPt.x, actualPt.y);
    });
    const lastPt = visiblePoints < data.length - 1 ? {
      x: pts[visiblePoints].x + (pts[visiblePoints + 1]?.x - pts[visiblePoints].x) * frac,
      y: pts[visiblePoints].y + (pts[visiblePoints + 1]?.y - pts[visiblePoints].y) * frac,
    } : pts[pts.length - 1];
    ctx.lineTo(lastPt.x, h - pad.bottom);
    ctx.lineTo(pad.left, h - pad.bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.strokeStyle = '#0EA5E9';
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    pts.slice(0, visiblePoints + 2).forEach((pt, i) => {
      const actualPt = i <= visiblePoints ? pt : lastPt;
      i === 0 ? ctx.moveTo(actualPt.x, actualPt.y) : ctx.lineTo(actualPt.x, actualPt.y);
    });
    ctx.stroke();

    // Dots + hover tooltip
    pts.slice(0, visiblePoints + 1).forEach((pt, i) => {
      const isHovered = i === hoverIdx;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, isHovered ? 6 : 4, 0, Math.PI * 2);
      ctx.fillStyle = isHovered ? '#0EA5E9' : '#fff';
      ctx.fill();
      ctx.strokeStyle = '#0EA5E9';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      if (isHovered) {
        // Tooltip
        const tipW = 80, tipH = 36, tipX = Math.min(pt.x - tipW / 2, w - pad.right - tipW), tipY = pt.y - tipH - 10;
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.roundRect(tipX, tipY, tipW, tipH, 6);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText(`${data[i]} students`, tipX + tipW / 2, tipY + 14);
        ctx.font = '10px system-ui';
        ctx.fillStyle = '#94A3B8';
        ctx.fillText(labels[i], tipX + tipW / 2, tipY + 28);
      }
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const start = performance.now();
    const duration = 900;

    const animate = (now) => {
      progressRef.current = Math.min((now - start) / duration, 1);
      draw(canvas, progressRef.current, hoverRef.current);
      if (progressRef.current < 1) animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const w = canvas.offsetWidth;
      const chartW = w - pad.left - pad.right;
      let closest = -1, minDist = 20;
      data.forEach((_, i) => {
        const x = pad.left + (chartW / (data.length - 1)) * i;
        if (Math.abs(mx - x) < minDist) { minDist = Math.abs(mx - x); closest = i; }
      });
      hoverRef.current = closest;
      draw(canvas, progressRef.current, hoverRef.current);
    };
    const onMouseLeave = () => { hoverRef.current = -1; draw(canvas, progressRef.current, -1); };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);
    return () => {
      cancelAnimationFrame(animRef.current);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: 200, cursor: 'crosshair', display: 'block' }} />;
}

// ── Interactive Donut Chart ───────────────────────────────────────────────────
function DonutChart() {
  const canvasRef = useRef(null);
  const hoverRef = useRef(-1);
  const animRef = useRef(null);
  const progressRef = useRef(0);

  const data = [35, 28, 22, 15];
  const labels = ['Science', 'Math', 'English', 'Other'];
  const clrs = ['#0EA5E9', '#2563EB', '#10B981', '#F59E0B'];
  const total = data.reduce((a, b) => a + b, 0);

  const draw = (canvas, progress, hoverIdx) => {
    const ctx = canvas.getContext('2d');
    const W = canvas.offsetWidth * window.devicePixelRatio;
    const H = canvas.offsetHeight * window.devicePixelRatio;
    canvas.width = W;
    canvas.height = H;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    const w = canvas.offsetWidth, h = canvas.offsetHeight;

    ctx.clearRect(0, 0, w, h);

    const cx = 110, cy = h / 2, r = 72, inner = 48;
    let startAngle = -Math.PI / 2;
    const totalAngle = progress * 2 * Math.PI;
    let drawn = 0;

    data.forEach((val, i) => {
      const slice = (val / total) * 2 * Math.PI;
      const drawSlice = Math.min(slice, Math.max(0, totalAngle - drawn));
      if (drawSlice <= 0) { drawn += slice; return; }

      const isHovered = i === hoverIdx;
      const offset = isHovered ? 8 : 0;
      const midAngle = startAngle + drawSlice / 2;
      const ox = Math.cos(midAngle) * offset;
      const oy = Math.sin(midAngle) * offset;

      ctx.beginPath();
      ctx.moveTo(cx + ox, cy + oy);
      ctx.arc(cx + ox, cy + oy, r, startAngle, startAngle + drawSlice);
      ctx.closePath();
      ctx.fillStyle = clrs[i];
      ctx.shadowColor = isHovered ? clrs[i] : 'transparent';
      ctx.shadowBlur = isHovered ? 12 : 0;
      ctx.fill();
      ctx.shadowBlur = 0;

      startAngle += slice;
      drawn += slice;
    });

    // Donut hole
    ctx.beginPath();
    ctx.arc(cx, cy, inner, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();

    // Center label
    if (progress >= 1) {
      const hoveredLabel = hoverIdx >= 0 ? `${data[hoverIdx]}%` : '245';
      const hoveredSub = hoverIdx >= 0 ? labels[hoverIdx] : 'Students';
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 15px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(hoveredLabel, cx, cy + 5);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '10px system-ui';
      ctx.fillText(hoveredSub, cx, cy + 19);
    }

    // Legend
    labels.forEach((label, i) => {
      const y = h / 2 - (labels.length * 22) / 2 + i * 24 + 8;
      const isHovered = i === hoverIdx;
      ctx.fillStyle = clrs[i];
      ctx.beginPath();
      ctx.roundRect(w - 110, y, 12, 12, 3);
      ctx.fill();
      ctx.fillStyle = isHovered ? '#0F172A' : '#64748B';
      ctx.font = isHovered ? 'bold 11px system-ui' : '11px system-ui';
      ctx.textAlign = 'left';
      ctx.fillText(`${label}  ${data[i]}%`, w - 92, y + 10);
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const start = performance.now();
    const duration = 1000;

    const animate = (now) => {
      const t = Math.min((now - start) / duration, 1);
      progressRef.current = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t; // ease in-out
      draw(canvas, progressRef.current, hoverRef.current);
      if (t < 1) animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left, my = e.clientY - rect.top;
      const cx = 110, cy = canvas.offsetHeight / 2, r = 72, inner = 48;
      const dx = mx - cx, dy = my - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < inner || dist > r) { hoverRef.current = -1; }
      else {
        let angle = Math.atan2(dy, dx) + Math.PI / 2;
        if (angle < 0) angle += 2 * Math.PI;
        let start = 0, found = -1;
        data.forEach((val, i) => {
          const slice = (val / total) * 2 * Math.PI;
          if (angle >= start && angle < start + slice) found = i;
          start += slice;
        });
        hoverRef.current = found;
      }
      draw(canvas, progressRef.current, hoverRef.current);
    };
    const onMouseLeave = () => { hoverRef.current = -1; draw(canvas, progressRef.current, -1); };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);
    return () => {
      cancelAnimationFrame(animRef.current);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: 200, cursor: 'pointer', display: 'block' }} />;
}

// ── Main Dashboard Component ─────────────────────────────────────────────────
export default function Dashboard({ teacher, onLogout }) {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const teacherName = teacher?.name || 'Teacher';

  const statusStyle = (status) => {
    const map = {
      'Active': { background: '#D1FAE5', color: '#065F46' },
      'In Progress': { background: '#DBEAFE', color: '#1E40AF' },
      'Needs Help': { background: '#FEE2E2', color: '#991B1B' },
    };
    return { ...map[status], padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600 };
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Poppins', sans-serif", background: colors.bg }}>

      {/* ── Sidebar ── */}
      <aside style={{
        width: sidebarCollapsed ? 68 : 240,
        background: `linear-gradient(180deg, #0F172A 0%, #1E3A5F 100%)`,
        display: 'flex', flexDirection: 'column',
        transition: 'width 0.25s ease',
        flexShrink: 0, position: 'sticky', top: 0, height: '100vh', overflow: 'hidden',
      }}>
        {/* Logo */}
        <div style={{ padding: '20px 16px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #0EA5E9, #2563EB)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>🌊</div>
          {!sidebarCollapsed && <span style={{ color: '#fff', fontWeight: 700, fontSize: 16, whiteSpace: 'nowrap' }}>OceanSurf</span>}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setActivePage(item.id)} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: sidebarCollapsed ? '10px 14px' : '10px 14px',
              borderRadius: 10, border: 'none', cursor: 'pointer',
              background: activePage === item.id ? 'rgba(14,165,233,0.2)' : 'transparent',
              color: activePage === item.id ? colors.primaryLight : 'rgba(255,255,255,0.6)',
              fontSize: 13, fontWeight: activePage === item.id ? 600 : 400,
              textAlign: 'left', width: '100%', whiteSpace: 'nowrap',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={e => { if (activePage !== item.id) e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
            onMouseLeave={e => { if (activePage !== item.id) e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ fontSize: 17, flexShrink: 0 }}>{item.icon}</span>
              {!sidebarCollapsed && item.label}
            </button>
          ))}
        </nav>

        {/* Collapse toggle */}
        <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} style={{
          margin: '12px 8px', padding: '10px', borderRadius: 10, border: 'none',
          background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)',
          cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center',
          justifyContent: sidebarCollapsed ? 'center' : 'flex-start', gap: 10,
        }}>
          {sidebarCollapsed ? '→' : '← Collapse'}
        </button>
      </aside>

      {/* ── Main Content ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>

        {/* Top Nav */}
        <header style={{
          position: 'sticky', top: 0, zIndex: 100,
          background: 'rgba(248,250,252,0.9)', backdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${colors.border}`,
          padding: '0 24px', height: 64,
          display: 'flex', alignItems: 'center', gap: 16,
        }}>
          <h1 style={{ fontSize: 18, fontWeight: 700, color: colors.text, margin: 0, flex: 1 }}>
            {navItems.find(n => n.id === activePage)?.label || 'Dashboard'}
          </h1>
          <div style={{ position: 'relative' }}>
            <input
              placeholder="Search students, modules..."
              style={{
                padding: '8px 14px 8px 36px', borderRadius: 10, border: `1px solid ${colors.border}`,
                fontSize: 13, outline: 'none', background: '#fff', width: 220, color: colors.text,
              }}
            />
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 14 }}>🔍</span>
          </div>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, position: 'relative' }}>
            🔔
            <span style={{ position: 'absolute', top: 0, right: 0, width: 8, height: 8, background: colors.danger, borderRadius: '50%', border: '2px solid white' }} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 14 }}>
              {teacherName.charAt(0).toUpperCase()}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: colors.text }}>{teacherName}</span>
              <span style={{ fontSize: 11, color: colors.textMuted }}>Teacher</span>
            </div>
            <span style={{ color: colors.textMuted, fontSize: 12 }}>▾</span>
          </div>
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, display: 'flex', gap: 0, overflow: 'hidden' }}>
          {activePage === 'modules' ? <LearningModules /> : activePage === 'ai' ? <AIQuestionGenerator /> : (
          <div style={{ flex: 1, padding: 24, display: 'flex', gap: 20, overflowY: 'auto' }}>
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Welcome Card */}
            <div style={{
              borderRadius: 18, overflow: 'hidden', position: 'relative',
              background: `linear-gradient(135deg, #0F172A 0%, #1E3A5F 60%, #0EA5E9 100%)`,
              padding: '28px 32px', color: '#fff',
            }}>
              {/* Wave SVG decoration */}
              <svg style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', opacity: 0.15 }} viewBox="0 0 800 80" preserveAspectRatio="none">
                <path d="M0,40 Q100,0 200,40 T400,40 T600,40 T800,40 L800,80 L0,80 Z" fill="#38BDF8"/>
                <path d="M0,55 Q100,20 200,55 T400,55 T600,55 T800,55 L800,80 L0,80 Z" fill="#0EA5E9" opacity="0.6"/>
              </svg>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <p style={{ margin: '0 0 4px', fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>Good morning 🌊</p>
                <h2 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 700 }}>Welcome back, {teacherName}!</h2>
                <p style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>Here's an overview of your students' learning progress today.</p>
              </div>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {[
                { label: 'Total Students', value: '245', icon: '👨‍🎓', color: '#0EA5E9', bg: '#E0F2FE' },
                { label: 'Learning Modules', value: '18', icon: '📚', color: '#8B5CF6', bg: '#EDE9FE' },
                { label: 'Games Played', value: '3,420', icon: '🎮', color: '#10B981', bg: '#D1FAE5' },
                { label: 'Average Score', value: '92%', icon: '⭐', color: '#F59E0B', bg: '#FEF3C7' },
              ].map((stat, i) => (
                <div key={i} style={{
                  background: '#fff', borderRadius: 14, padding: '20px 18px',
                  border: `1px solid ${colors.border}`, cursor: 'default',
                  transition: 'transform 0.15s, box-shadow 0.15s',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.09)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <p style={{ margin: '0 0 4px', fontSize: 12, color: colors.textMuted, fontWeight: 500 }}>{stat.label}</p>
                      <p style={{ margin: 0, fontSize: 26, fontWeight: 700, color: colors.text }}>{stat.value}</p>
                    </div>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                      {stat.icon}
                    </div>
                  </div>
                  <p style={{ margin: '8px 0 0', fontSize: 11, color: stat.color, fontWeight: 500 }}>↑ 12% vs last week</p>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div style={{ background: '#fff', borderRadius: 14, padding: 20, border: `1px solid ${colors.border}` }}>
                <p style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 600, color: colors.text }}>📈 Weekly Student Activity</p>
                <LineChart />
              </div>
              <div style={{ background: '#fff', borderRadius: 14, padding: 20, border: `1px solid ${colors.border}` }}>
                <p style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 600, color: colors.text }}>📊 Subject Completion</p>
                <DonutChart />
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{ background: '#fff', borderRadius: 14, padding: 20, border: `1px solid ${colors.border}` }}>
              <p style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 600, color: colors.text }}>⚡ Quick Actions</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
                {quickActions.map((action, i) => (
                  <button key={i} style={{
                    padding: '14px 10px', borderRadius: 12, border: `1px solid ${colors.border}`,
                    background: '#fff', cursor: 'pointer', textAlign: 'center',
                    transition: 'all 0.15s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = action.color; e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = colors.text; e.currentTarget.style.transform = 'none'; }}
                  >
                    <div style={{ fontSize: 24, marginBottom: 6 }}>{action.icon}</div>
                    <p style={{ margin: '0 0 3px', fontSize: 12, fontWeight: 600 }}>{action.label}</p>
                    <p style={{ margin: 0, fontSize: 10, color: colors.textMuted }}>{action.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Student Table */}
            <div style={{ background: '#fff', borderRadius: 14, border: `1px solid ${colors.border}`, overflow: 'hidden' }}>
              <div style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: `1px solid ${colors.border}` }}>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: colors.text, flex: 1 }}>👨‍🎓 Student Progress</p>
                <input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  style={{ padding: '6px 12px', borderRadius: 8, border: `1px solid ${colors.border}`, fontSize: 12, outline: 'none', width: 160 }}
                />
                <button style={{ padding: '6px 14px', borderRadius: 8, border: `1px solid ${colors.border}`, background: '#fff', fontSize: 12, cursor: 'pointer' }}>Filter ▾</button>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: colors.bg }}>
                      {['Student', 'Grade', 'Subject', 'Progress', 'Avg Score', 'Last Played', 'Status'].map(h => (
                        <th key={h} style={{ padding: '10px 16px', textAlign: 'left', color: colors.textMuted, fontWeight: 600, fontSize: 12, whiteSpace: 'nowrap' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((s, i) => (
                      <tr key={i} style={{ borderTop: `1px solid ${colors.border}` }}
                        onMouseEnter={e => e.currentTarget.style.background = colors.bg}
                        onMouseLeave={e => e.currentTarget.style.background = '#fff'}
                      >
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{ width: 32, height: 32, borderRadius: '50%', background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12, flexShrink: 0 }}>
                              {s.name.charAt(0)}
                            </div>
                            <span style={{ fontWeight: 500, color: colors.text }}>{s.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: '12px 16px', color: colors.textMuted }}>Grade {s.grade}</td>
                        <td style={{ padding: '12px 16px', color: colors.textMuted }}>{s.subject}</td>
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ flex: 1, height: 6, background: colors.border, borderRadius: 3 }}>
                              <div style={{ width: `${s.progress}%`, height: '100%', background: s.progress >= 80 ? colors.success : s.progress >= 60 ? colors.primary : colors.danger, borderRadius: 3 }} />
                            </div>
                            <span style={{ fontSize: 11, color: colors.textMuted, width: 30 }}>{s.progress}%</span>
                          </div>
                        </td>
                        <td style={{ padding: '12px 16px', fontWeight: 600, color: colors.text }}>{s.score}%</td>
                        <td style={{ padding: '12px 16px', color: colors.textMuted }}>{s.last}</td>
                        <td style={{ padding: '12px 16px' }}>
                          <span style={statusStyle(s.status)}>{s.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Pagination */}
              <div style={{ padding: '12px 20px', borderTop: `1px solid ${colors.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: colors.textMuted }}>
                <span>Showing {filteredStudents.length} of {students.length} students</span>
                <div style={{ display: 'flex', gap: 4 }}>
                  {['‹', '1', '2', '3', '›'].map((p, i) => (
                    <button key={i} style={{ width: 28, height: 28, borderRadius: 6, border: `1px solid ${p === '1' ? colors.primary : colors.border}`, background: p === '1' ? colors.primary : '#fff', color: p === '1' ? '#fff' : colors.textMuted, cursor: 'pointer', fontSize: 12 }}>{p}</button>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* ── Right Sidebar ── */}
          <aside style={{ width: 260, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Teacher Profile */}
            <div style={{ background: '#fff', borderRadius: 14, padding: 20, border: `1px solid ${colors.border}`, textAlign: 'center' }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 24, margin: '0 auto 10px' }}>
                {teacherName.charAt(0).toUpperCase()}
              </div>
              <p style={{ margin: '0 0 2px', fontSize: 14, fontWeight: 700, color: colors.text }}>{teacherName}</p>
              <p style={{ margin: '0 0 10px', fontSize: 12, color: colors.textMuted }}>Grade 5 Science Teacher</p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#D1FAE5', padding: '4px 10px', borderRadius: 20 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: colors.success }} />
                <span style={{ fontSize: 11, color: '#065F46', fontWeight: 600 }}>Online</span>
              </div>
              <button onClick={onLogout} style={{ display: 'block', width: '100%', marginTop: 14, padding: '8px', borderRadius: 8, border: `1px solid ${colors.border}`, background: '#fff', color: colors.textMuted, cursor: 'pointer', fontSize: 12 }}>Log out</button>
            </div>

            {/* Recent Activity */}
            <div style={{ background: '#fff', borderRadius: 14, padding: 20, border: `1px solid ${colors.border}` }}>
              <p style={{ margin: '0 0 14px', fontSize: 14, fontWeight: 600, color: colors.text }}>🕐 Recent Activity</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {activities.map((a, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 16, flexShrink: 0 }}>{a.icon}</span>
                    <div>
                      <p style={{ margin: '0 0 2px', fontSize: 12, color: colors.text, lineHeight: 1.4 }}>{a.text}</p>
                      <p style={{ margin: 0, fontSize: 11, color: colors.textMuted }}>{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Tasks */}
            <div style={{ background: '#fff', borderRadius: 14, padding: 20, border: `1px solid ${colors.border}` }}>
              <p style={{ margin: '0 0 14px', fontSize: 14, fontWeight: 600, color: colors.text }}>📋 Upcoming Tasks</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {tasks.map((task, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, background: colors.bg, border: `1px solid ${colors.border}` }}>
                    <div style={{ width: 4, height: 36, borderRadius: 2, background: task.color, flexShrink: 0 }} />
                    <div>
                      <p style={{ margin: '0 0 2px', fontSize: 12, fontWeight: 500, color: colors.text }}>{task.label}</p>
                      <p style={{ margin: 0, fontSize: 11, color: colors.textMuted }}>Due: {task.due}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Calendar */}
            <div style={{ background: '#fff', borderRadius: 14, padding: 20, border: `1px solid ${colors.border}` }}>
              <p style={{ margin: '0 0 14px', fontSize: 14, fontWeight: 600, color: colors.text }}>📅 Calendar</p>
              <CalendarWidget />
            </div>

          </aside>
          </div>
          )}
        </main>

        {/* Footer */}
        <footer style={{ textAlign: 'center', padding: '16px', borderTop: `1px solid ${colors.border}`, fontSize: 12, color: colors.textMuted }}>
          OceanSurf © 2026 — Gamified Learning Platform
        </footer>
      </div>
    </div>
  );
}
import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  ChevronRight,
  Clock,
  Code2,
  Cpu,
  Eye,
  Flame,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Network,
  Phone,
  Play,
  Search,
  ShieldCheck,
  Terminal,
  Trophy,
  X,
} from 'lucide-react';
import { NahaLogo } from './NahaLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../lib/i18n';
import type { Article, Course, HonorStudent, UserProfile } from '../types';

interface PublicPortalProps {
  courses: Course[];
  articles: Article[];
  honors: HonorStudent[];
  catalogLoading: boolean;
  userProfile: UserProfile | null;
  onOpenLms: (preferredView?: 'student' | 'teacher' | 'admin') => void;
  onStartTrialExam: () => void;
  onEnrollCourse: (course: Course) => void;
  showToast: (msg: string, type?: 'success' | 'warning') => void;
}

const COURSE_GROUP_ORDER = [
  'Tin học văn phòng & Luyện thi MOS',
  'Lắp ráp, cài đặt và sửa chữa cơ bản phần cứng máy tính',
  'Khóa học mạng và quản trị mạng',
  'Lập trình & Phát triển phần mềm',
];

function getGroupIcon(category: string) {
  if (category.includes('MOS') || category.includes('văn phòng')) return Monitor;
  if (category.includes('phần cứng') || category.includes('Lắp ráp')) return Cpu;
  if (category.includes('mạng')) return Network;
  return Code2;
}

export function PublicPortal({
  courses,
  articles,
  honors,
  catalogLoading,
  userProfile,
  onOpenLms,
  onStartTrialExam,
  onEnrollCourse,
  showToast,
}: PublicPortalProps) {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [detailCourse, setDetailCourse] = useState<Course | null>(null);
  const [consultModalCourse, setConsultModalCourse] = useState<string | null>(null);
  const [consultForm, setConsultForm] = useState({ name: '', phone: '', email: '' });
  const [consultSubmitting, setConsultSubmitting] = useState(false);
  const [consultError, setConsultError] = useState<string | null>(null);
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const present = Array.from(new Set(courses.map((c) => c.category)));
    const ordered = [
      ...COURSE_GROUP_ORDER.filter((g) => present.includes(g)),
      ...present.filter((g) => !COURSE_GROUP_ORDER.includes(g)),
    ];
    return ['ALL', ...ordered];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    if (selectedCategory === 'ALL') return courses;
    return courses.filter((c) => c.category === selectedCategory);
  }, [courses, selectedCategory]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultModalCourse) return;
    setConsultError(null);
    setConsultSubmitting(true);

    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: consultForm.name.trim(),
          phone: consultForm.phone.trim(),
          email: consultForm.email.trim(),
          course: consultModalCourse,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setConsultError(
          data.error ||
            t('Không thể gửi yêu cầu tư vấn. Vui lòng kiểm tra lại thông tin.', 'Failed to send consultation request.')
        );
        return;
      }
      setConsultForm({ name: '', phone: '', email: '' });
      setConsultModalCourse(null);
      showToast(
        t(
          'Đăng ký tư vấn thành công! Đội ngũ tư vấn NAHA EDU sẽ liên hệ sớm nhất.',
          'Consultation request received! Our NAHA EDU team will contact you shortly.'
        )
      );
    } catch {
      setConsultError(
        t(
          'Kết nối tạm gián đoạn. Vui lòng thử lại hoặc gọi hotline 0877 952 666.',
          'Connection interrupted. Please retry or call Hotline 0877 952 666.'
        )
      );
    } finally {
      setConsultSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Modern Tech Top Accent Bar */}
      <div className="h-1.5 w-full naha-tech-bar" />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
          <button
            type="button"
            id="brand-home-btn"
            className="flex items-center gap-3 text-left group cursor-pointer shrink-0"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <NahaLogo className="h-11 w-11 shadow-md rounded-2xl group-hover:scale-105 transition duration-200" />
            <div>
              <div className="leading-none flex items-baseline gap-1">
                <span className="text-xl font-extrabold tracking-tight text-[#0F172A]">NAHA</span>
                <span className="text-xl font-extrabold text-[#2563EB]">EDU</span>
              </div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#0891B2] mt-1">
                edu.naha.com.vn
              </p>
            </div>
          </button>

          <nav
            className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-600"
            aria-label={t('Điều hướng chính', 'Main Navigation')}
          >
            <button
              type="button"
              onClick={() => scrollToSection('tracks')}
              className="hover:text-[#2563EB] transition cursor-pointer"
            >
              {t('4 Nhóm Đào Tạo', '4 Tracks')}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('courses')}
              className="hover:text-[#2563EB] transition cursor-pointer"
            >
              {t('Khóa học & Học phí', 'Courses & Tuition')}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('honors')}
              className="hover:text-[#2563EB] transition cursor-pointer"
            >
              {t('Vinh danh', 'Honor Roll')}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('news')}
              className="hover:text-[#2563EB] transition cursor-pointer"
            >
              {t('Góc Công nghệ', 'Tech Blog')}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('footer')}
              className="hover:text-[#2563EB] transition cursor-pointer"
            >
              {t('Liên hệ', 'Contact')}
            </button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher variant="light" />
            <button
              type="button"
              aria-label={t('Tìm kiếm khóa học, bài viết, học viên', 'Search courses, articles, students')}
              title={t('Tìm kiếm', 'Search')}
              onClick={() => {
                setSearchQuery('');
                setSearchOpen(true);
              }}
              className="p-2.5 rounded-full text-slate-600 hover:text-[#2563EB] hover:bg-slate-100 border border-slate-200 transition cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              id="header-lms-btn"
              onClick={() => onOpenLms()}
              className="flex items-center gap-2 rounded-full bg-[#2563EB] hover:bg-blue-700 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <GraduationCap className="h-4 w-4 text-[#06B6D4]" />
              <span>{userProfile ? t('Vào Cổng LMS', 'Open LMS') : t('Đăng nhập LMS', 'LMS Login')}</span>
            </button>

            <button
              type="button"
              aria-label={t('Mở menu điều hướng', 'Toggle navigation menu')}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg animate-naha-fade">
            <button
              type="button"
              onClick={() => scrollToSection('tracks')}
              className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              {t('4 Nhóm Đào Tạo IT', '4 IT Training Tracks')}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('courses')}
              className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              {t('Khóa học & Học phí', 'Courses & Tuition')}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('honors')}
              className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              {t('Vinh danh Học viên Xuất sắc', 'Top Students')}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('news')}
              className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              {t('Góc Công nghệ & Học tập', 'Tech Blog & Guides')}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('footer')}
              className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              {t('Liên hệ (Hotline: 0877 952 666)', 'Contact (Hotline: 0877 952 666)')}
            </button>
          </div>
        )}
      </header>

      {/* Hero Section — Deep Navy + Electric Blue + Cyan Glow */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#0E4A6F] text-white py-20 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#2563EB]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-[#06B6D4]/20 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#38BDF8] bg-white/10 border border-cyan-400/30 rounded-full px-4 py-1.5">
              <Terminal className="h-3.5 w-3.5 text-[#06B6D4]" />
              {t('NAHA EDU — Nền tảng Đào tạo Công nghệ & LMS', 'NAHA EDU — Tech Training & LMS Platform')}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.14] tracking-tight">
              {t('Học thực chiến –', 'Learn Hands-On –')}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#06B6D4]">
                {t('Làm chủ công nghệ', 'Master Technology')}
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-200 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t(
                'Đào tạo bài bản từ con số 0 đến làm việc thực tế với 4 mảng trọng tâm: Tin học văn phòng MOS, Phần cứng máy tính, Quản trị mạng & Bảo mật, Lập trình Python và Full-Stack Web.',
                'Hands-on IT education from zero to production across 4 core tracks: Office & MOS Certification, PC Hardware & Windows, Networking & Security, and Python / Full-Stack Development.'
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <button
                type="button"
                id="hero-courses-btn"
                onClick={() => scrollToSection('courses')}
                className="rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white font-bold px-7 py-3.5 shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2 cursor-pointer"
              >
                {t('Khám phá 9 khóa học', 'Explore 9 Courses')} <ArrowRight className="h-4 w-4 text-[#06B6D4]" />
              </button>
              <button
                type="button"
                id="hero-exam-btn"
                onClick={onStartTrialExam}
                className="rounded-xl bg-white/10 hover:bg-white/20 border border-[#06B6D4]/50 text-white font-bold px-7 py-3.5 backdrop-blur-sm transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current text-[#06B6D4]" /> {t('Thi thử đánh giá năng lực IT', 'Take IT Assessment')}
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 text-sm text-slate-200">
              <span className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-[#06B6D4] shrink-0" />{' '}
                {t('80% thực hành phòng Lab & Dự án thật', '80% Lab Practice & Real Projects')}
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-[#06B6D4] shrink-0" />{' '}
                {t('Kỹ sư NAHA Software kèm 1-1', '1-on-1 NAHA Software Engineers')}
              </span>
            </div>
          </div>

          {/* Hero Visual Tech LMS Panel */}
          <div className="hidden lg:block">
            <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md border border-cyan-400/25 p-7 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] flex items-center justify-center text-white shadow-md">
                    <Flame className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-xs text-cyan-300 uppercase font-semibold tracking-wider">
                      {t('Tiến độ thực hành LMS', 'LMS Practice Streak')}
                    </p>
                    <p className="text-xl font-extrabold">{t('24 ngày thực chiến liên tiếp', '24-Day Coding & Lab Streak')}</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#06B6D4]/20 border border-[#06B6D4]/50 px-3 py-1 text-xs font-bold text-cyan-200">
                  NAHA LMS v2.3
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-950/60 p-4 border border-white/10">
                  <p className="text-xs text-slate-300">{t('Lộ trình Full-Stack & Python', 'Full-Stack & Python Track')}</p>
                  <p className="text-2xl font-bold mt-1">86%</p>
                  <div className="w-full h-2 bg-white/15 rounded-full mt-2.5 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] rounded-full w-[86%]" />
                  </div>
                </div>
                <div className="rounded-xl bg-slate-950/60 p-4 border border-white/10">
                  <p className="text-xs text-slate-300">{t('Điểm thi thử MOS / IT', 'MOS / IT Mock Score')}</p>
                  <p className="text-2xl font-bold mt-1 text-[#06B6D4]">950 / 1000</p>
                  <p className="text-xs text-slate-300 mt-1">MOS • Hardware • Network</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 text-xs text-slate-200">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#06B6D4]" />{' '}
                  {t('Nộp bài Lab, Thi trắc nghiệm & Giáo án chuẩn LMS', 'Lab Submissions, Timed Tests & Syllabus')}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenLms()}
                  className="font-bold text-[#38BDF8] hover:text-cyan-200 underline underline-offset-4 cursor-pointer"
                >
                  {t('Vào LMS →', 'Open LMS →')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Training Tracks Overview */}
      <section id="tracks" className="py-14 bg-white border-b border-slate-200 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                group: COURSE_GROUP_ORDER[0],
                short: t('Nhóm 1 • Tin học & MOS', 'Track 1 • Office & MOS'),
                desc: t('Máy tính từ số 0, Word–Excel–PowerPoint & Chứng chỉ quốc tế MOS.', 'PC basics, Office mastery & international MOS certification.'),
                icon: Monitor,
                count: '3 khóa học',
              },
              {
                group: COURSE_GROUP_ORDER[1],
                short: t('Nhóm 2 • Phần cứng PC/Laptop', 'Track 2 • PC Hardware'),
                desc: t('Lắp ráp, cài Windows/phần mềm, xử lý sự cố & bảo trì toàn tập.', 'PC assembly, Windows deployment, diagnostics & maintenance.'),
                icon: Cpu,
                count: '2 khóa học',
              },
              {
                group: COURSE_GROUP_ORDER[2],
                short: t('Nhóm 3 • Mạng & Bảo mật', 'Track 3 • Networking'),
                desc: t('Triển khai LAN/Wi-Fi, VLAN, Windows/Linux Server & Firewall.', 'LAN/Wi-Fi deployment, VLANs, Server Admin & Security.'),
                icon: Network,
                count: '2 khóa học',
              },
              {
                group: COURSE_GROUP_ORDER[3],
                short: t('Nhóm 4 • Lập trình Phần mềm', 'Track 4 • Coding & Web'),
                desc: t('Lập trình Python ứng dụng thực tế & Website Full-Stack từ Zero.', 'Practical Python automation & Full-Stack Web to Cloud Deploy.'),
                icon: Code2,
                count: '2 khóa học',
              },
            ].map((item) => (
              <button
                key={item.group}
                type="button"
                onClick={() => {
                  setSelectedCategory(item.group);
                  scrollToSection('courses');
                }}
                className={`text-left rounded-2xl p-5 border transition cursor-pointer group ${
                  selectedCategory === item.group
                    ? 'bg-blue-50/80 border-[#2563EB] shadow-md'
                    : 'bg-slate-50 border-slate-200 hover:border-[#2563EB] hover:bg-white hover:shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="h-10 w-10 rounded-xl bg-[#0F172A] text-[#06B6D4] flex items-center justify-center group-hover:bg-[#2563EB] group-hover:text-white transition">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-bold text-[#2563EB] bg-blue-100/80 px-2.5 py-0.5 rounded-full">
                    {item.count}
                  </span>
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">{item.short}</p>
                <h3 className="font-bold text-slate-900 text-sm mt-1 leading-snug">{item.group}</h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{item.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Courses & Tuition Section */}
      <section id="courses" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-sm font-bold uppercase tracking-wider text-[#2563EB]">
            {t('Chương trình đào tạo NAHA EDU', 'NAHA EDU Course Catalog')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mt-2">
            {t('4 Nhóm Khóa Học & Học Phí Minh Bạch', '4 Tech Tracks & Transparent Tuition')}
          </h2>
          <p className="text-slate-600 mt-3 leading-relaxed">
            {t(
              'Lọc nhanh theo nhóm kỹ năng bạn muốn chinh phục. Mọi khóa học đều kèm tài khoản LMS edu.naha.com.vn, giáo trình thực hành và hỗ trợ kỹ thuật trực tiếp.',
              'Filter by your target tech track. Every course includes full edu.naha.com.vn LMS access, lab materials, and instructor support.'
            )}
          </p>
        </div>

        {/* Filter Tabs for 4 Groups */}
        {categories.length > 2 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0F172A] text-[#06B6D4] shadow-sm ring-2 ring-[#2563EB]/30'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#2563EB] hover:text-[#2563EB]'
                }`}
              >
                {cat === 'ALL' ? t('Tất cả (9 khóa học)', 'All Courses (9)') : cat}
              </button>
            ))}
          </div>
        )}

        {catalogLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((skeleton) => (
              <div key={skeleton} className="bg-white rounded-2xl border border-slate-200 p-6 h-96 animate-pulse">
                <div className="h-24 rounded-xl bg-slate-200 mb-4" />
                <div className="h-6 bg-slate-200 rounded w-1/2 mb-3" />
                <div className="space-y-2">
                  <div className="h-4 bg-slate-100 rounded" />
                  <div className="h-4 bg-slate-100 rounded w-5/6" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const GroupIcon = getGroupIcon(course.category);
              return (
                <div
                  key={course.id}
                  className="group flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition duration-300 overflow-hidden"
                >
                  <div className={`bg-gradient-to-r ${course.color} p-5 text-white`}>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm px-3 py-1 text-[11px] font-bold">
                        <GroupIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
                        {course.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug">{course.title}</h3>
                    <p className="text-xs text-cyan-100 mt-1.5">{course.level}</p>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#0891B2] mb-2">
                      {course.category}
                    </p>
                    <div className="mb-4 pb-4 border-b border-slate-100 flex items-baseline justify-between gap-2">
                      <p className="text-2xl font-extrabold text-[#0F172A]">{course.price}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#2563EB]" /> {course.sessions}
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-sm text-slate-600 mb-6 flex-1">
                      {course.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-[#06B6D4] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => onEnrollCourse(course)}
                        className="w-full rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold py-2.5 text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                      >
                        {t('Đăng ký & Thanh toán', 'Enroll & Pay')} <ChevronRight className="h-4 w-4 text-[#06B6D4]" />
                      </button>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setDetailCourse(course)}
                          className="rounded-xl border border-slate-200 hover:border-[#2563EB] text-slate-700 hover:text-[#2563EB] font-semibold py-2 text-xs transition inline-flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" /> {t('Xem chi tiết', 'Details')}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setConsultError(null);
                            setConsultModalCourse(course.title);
                          }}
                          className="rounded-xl border border-slate-200 hover:border-[#0F172A] text-slate-700 hover:text-[#0F172A] font-semibold py-2 text-xs transition cursor-pointer"
                        >
                          {t('Tư vấn miễn phí', 'Free Advice')}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Honor Roll / Vinh danh Học viên */}
      {honors.length > 0 && (
        <section id="honors" className="py-16 bg-gradient-to-b from-slate-100/70 to-white border-t border-slate-200 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[#2563EB]">
                <Trophy className="h-4 w-4 text-[#06B6D4]" /> {t('Bảng Vàng Công Nghệ', 'Tech Honor Roll')}
              </span>
              <h2 className="text-3xl font-extrabold text-[#0F172A] mt-2">
                {t('Vinh danh Học viên Xuất sắc NAHA EDU', 'Outstanding NAHA EDU Learners')}
              </h2>
              <p className="text-slate-600 mt-2 text-sm">
                {t(
                  'Chúc mừng các học viên đạt điểm cao chứng chỉ MOS, hoàn thành xuất sắc Lab Phần cứng/Mạng và triển khai đồ án Python/Full-Stack thực tế.',
                  'Celebrating top scorers in MOS certifications, Hardware/Network labs, and live Python/Full-Stack deployments.'
                )}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {honors.map((h) => {
                const isTop3 = h.rank <= 3;
                const badgeStyle =
                  h.rank === 1
                    ? 'bg-[#06B6D4] text-[#0F172A]'
                    : h.rank === 2
                    ? 'bg-[#2563EB] text-white'
                    : h.rank === 3
                    ? 'bg-[#0F172A] text-[#38BDF8]'
                    : 'bg-slate-200 text-slate-800';
                return (
                  <div
                    key={h.id}
                    className={`rounded-2xl p-5 border transition shadow-sm hover:shadow-md flex items-center gap-4 ${
                      h.rank === 1
                        ? 'bg-gradient-to-br from-cyan-50/80 to-white border-[#06B6D4]'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="relative shrink-0">
                      <img
                        src={h.avatarUrl}
                        alt={h.name}
                        className="h-16 w-16 rounded-full object-cover border-2 border-white shadow"
                      />
                      <span
                        className={`absolute -bottom-1 -right-1 h-6 w-6 rounded-full flex items-center justify-center text-xs font-extrabold shadow ${badgeStyle}`}
                      >
                        #{h.rank}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-slate-900 truncate">{h.name}</h3>
                        <span className="text-xs font-extrabold text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded-full shrink-0">
                          {h.score}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#0F172A] truncate mt-0.5">{h.className}</p>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">{h.achievement}</p>
                      {isTop3 && (
                        <span className="inline-block text-[10px] font-bold text-[#0891B2] mt-1">
                          ★ TOP {h.rank} {t('XUẤT SẮC', 'EXCELLENCE')}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Tech Blog & Study Corner */}
      <section id="news" className="py-20 bg-white border-t border-slate-200 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-[#2563EB]">
                {t('Tri thức Thực chiến', 'Practical Tech Guides')}
              </span>
              <h2 className="text-3xl font-extrabold text-[#0F172A] mt-2">
                {t('Góc Công nghệ & Kinh nghiệm Học IT', 'Tech Blog & Learning Corner')}
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md">
              {t(
                'Chia sẻ bí quyết thi MOS điểm cao, chẩn đoán phần cứng máy tính, cấu hình mạng LAN và định hướng lập trình từ đội ngũ NAHA Software.',
                'MOS exam strategies, PC hardware diagnostics, LAN/Security tips, and coding roadmaps from NAHA Software engineers.'
              )}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {articles.map((item) => (
              <article
                key={item.id}
                className="bg-slate-50 rounded-2xl border border-slate-200 p-6 hover:border-[#2563EB] hover:shadow-md transition flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.tagColor}`}>
                    {item.category}
                  </span>
                  <span className="text-xs text-slate-400">{item.readTime}</span>
                </div>
                <h3
                  onClick={() => setReadingArticle(item)}
                  className="text-lg font-bold text-slate-900 mb-3 leading-snug hover:text-[#2563EB] cursor-pointer"
                >
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 mb-6 flex-1 leading-relaxed">{item.summary}</p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-xs text-slate-500">
                  <span>{item.date}</span>
                  <button
                    type="button"
                    onClick={() => setReadingArticle(item)}
                    className="font-bold text-[#2563EB] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {t('Đọc tiếp', 'Read more')} <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="bg-[#0F172A] text-slate-300 mt-auto">
        <div className="h-1 w-full naha-tech-bar" />
        <div className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-10">
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <NahaLogo variant="dark" className="h-10 w-10 rounded-xl shadow" />
                <div>
                  <span className="text-xl font-extrabold text-white">NAHA </span>
                  <span className="text-xl font-extrabold text-[#06B6D4]">EDU</span>
                </div>
              </div>
              <p className="text-sm font-semibold text-[#38BDF8]">
                {t('Học thực chiến – Làm chủ công nghệ', 'Learn Hands-On – Master Technology')}
              </p>
              <p className="text-sm text-slate-400 max-w-md leading-relaxed">
                {t(
                  'Nền tảng đào tạo Tin học văn phòng MOS, Phần cứng máy tính, Quản trị mạng & Lập trình phần mềm trực thuộc hệ sinh thái NAHA Software Co.,Ltd.',
                  'Practical training & LMS platform for Office/MOS, PC Hardware, Networking & Software Engineering by NAHA Software Co.,Ltd.'
                )}
              </p>
            </div>
            <div className="space-y-3 text-sm">
              <h4 className="font-bold text-[#06B6D4] uppercase tracking-wider text-xs">
                {t('4 Nhóm Đào Tạo', '4 Training Tracks')}
              </h4>
              <ul className="space-y-2 text-slate-400">
                <li>Tin học văn phòng &amp; Luyện thi MOS</li>
                <li>Lắp ráp, cài đặt &amp; sửa chữa phần cứng</li>
                <li>Mạng máy tính &amp; Quản trị mạng</li>
                <li>Lập trình Python &amp; Web Full-Stack</li>
              </ul>
            </div>
            <div className="space-y-3 text-sm">
              <h4 className="font-bold text-[#06B6D4] uppercase tracking-wider text-xs">
                {t('Liên hệ chính thức', 'Official Contact')}
              </h4>
              <ul className="space-y-2.5 text-slate-400">
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-[#06B6D4] shrink-0 mt-0.5" />
                  <span>11 Nguyễn Thái Học, P. Tam Thắng, TP.HCM</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#38BDF8] shrink-0" />
                  <a href="tel:0877952666" className="hover:text-white transition">
                    0877 952 666 (Hotline)
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#06B6D4] shrink-0" />
                  <a href="mailto:edu@naha.com.vn" className="hover:text-white transition">
                    edu@naha.com.vn
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
            <span>© 2026 edu.naha.com.vn — NAHA EDU. {t('Tất cả quyền được bảo lưu.', 'All rights reserved.')}</span>
            <span className="text-slate-300 font-medium">
              Đơn vị chủ quản: NAHA Software Co.,Ltd
            </span>
          </div>
        </div>
      </footer>

      {/* Course Detail Modal */}
      {detailCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl relative animate-naha-fade">
            <div className={`bg-gradient-to-r ${detailCourse.color} p-6 text-white relative`}>
              <button
                type="button"
                aria-label={t('Đóng chi tiết khóa học', 'Close course details')}
                onClick={() => setDetailCourse(null)}
                className="absolute top-4 right-4 text-white/80 hover:text-white p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold mb-2">
                {detailCourse.category}
              </span>
              <h3 className="text-2xl font-extrabold leading-snug">{detailCourse.title}</h3>
              <p className="text-xs text-cyan-100 mt-1.5">
                {detailCourse.level} • {detailCourse.sessions}
              </p>
            </div>
            <div className="p-6 space-y-5">
              {detailCourse.summary && (
                <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4">
                  {detailCourse.summary}
                </p>
              )}

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB] mb-2.5 flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-[#06B6D4]" /> {t('Kết quả đạt được sau khóa học', 'Learning Outcomes')}
                </h4>
                <ul className="space-y-2 text-sm text-slate-700">
                  {detailCourse.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-[#06B6D4] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {detailCourse.syllabus && detailCourse.syllabus.length > 0 && (
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0F172A] mb-2.5 flex items-center gap-1.5">
                    <Layers className="h-4 w-4 text-[#2563EB]" /> {t('Lộ trình nội dung thực hành', 'Course Syllabus')}
                  </h4>
                  <div className="space-y-2">
                    {detailCourse.syllabus.map((mod, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-700 font-medium"
                      >
                        {mod}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs text-slate-500 block">{t('Học phí trọn gói', 'Total Tuition')}</span>
                  <span className="text-2xl font-extrabold text-[#0F172A]">{detailCourse.price}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const title = detailCourse.title;
                      setDetailCourse(null);
                      setConsultError(null);
                      setConsultModalCourse(title);
                    }}
                    className="rounded-xl border border-slate-300 hover:border-[#0F172A] text-slate-700 font-bold px-4 py-2.5 text-sm cursor-pointer"
                  >
                    {t('Nhận tư vấn', 'Consult')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const target = detailCourse;
                      setDetailCourse(null);
                      onEnrollCourse(target);
                    }}
                    className="rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-5 py-2.5 text-sm transition cursor-pointer"
                  >
                    {t('Đăng ký & Thanh toán ngay', 'Enroll Now')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Consultation Modal */}
      {consultModalCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl relative animate-naha-fade">
            <div className="h-1.5 w-full naha-tech-bar" />
            <div className="p-6 relative">
              <button
                type="button"
                aria-label={t('Đóng hộp thoại tư vấn', 'Close consultation modal')}
                onClick={() => setConsultModalCourse(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="mb-5">
                <span className="text-xs font-bold uppercase text-[#2563EB]">
                  {t('Đăng ký tư vấn lộ trình NAHA EDU', 'Free IT Roadmap Consultation')}
                </span>
                <h3 className="text-xl font-extrabold text-[#0F172A] mt-1">{consultModalCourse}</h3>
              </div>
              {consultError && (
                <div
                  role="alert"
                  className="mb-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  {consultError}
                </div>
              )}
              <form onSubmit={handleConsultSubmit} className="space-y-4">
                <div>
                  <label htmlFor="consult-name" className="block text-xs font-bold text-slate-700 mb-1">
                    {t('Họ và tên *', 'Full Name *')}
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    required
                    maxLength={120}
                    placeholder={t('Ví dụ: Nguyễn Văn A', 'e.g. Nguyen Van A')}
                    value={consultForm.name}
                    onChange={(e) => setConsultForm({ ...consultForm, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="consult-phone" className="block text-xs font-bold text-slate-700 mb-1">
                    {t('Số điện thoại *', 'Phone Number *')}
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    required
                    maxLength={20}
                    placeholder="0877xxxxxx"
                    value={consultForm.phone}
                    onChange={(e) => setConsultForm({ ...consultForm, phone: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="consult-email" className="block text-xs font-bold text-slate-700 mb-1">
                    {t('Email (không bắt buộc)', 'Email (optional)')}
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    maxLength={200}
                    placeholder="email@example.com"
                    value={consultForm.email}
                    onChange={(e) => setConsultForm({ ...consultForm, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={consultSubmitting}
                  className="w-full rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-3 text-sm shadow-md transition cursor-pointer"
                >
                  {consultSubmitting
                    ? t('Đang gửi thông tin...', 'Submitting...')
                    : t('Gửi thông tin tư vấn', 'Request Consultation')}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Article Reader Modal */}
      {readingArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative animate-naha-fade">
            <div className="h-1.5 w-full naha-tech-bar sticky top-0" />
            <div className="p-6 sm:p-8 relative">
              <button
                type="button"
                aria-label={t('Đóng bài viết', 'Close article')}
                onClick={() => setReadingArticle(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${readingArticle.tagColor}`}>
                  {readingArticle.category}
                </span>
                <span className="text-xs text-slate-500">{readingArticle.readTime}</span>
                <span className="text-xs text-slate-400">• {readingArticle.date}</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#0F172A] leading-snug mb-4">{readingArticle.title}</h3>
              <p className="text-sm font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-4 mb-5">
                {readingArticle.summary}
              </p>
              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                {readingArticle.content}
              </div>
              <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500 flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-[#2563EB]" /> {t('Ban Chuyên môn NAHA EDU', 'NAHA EDU Tech Team')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setReadingArticle(null);
                    setConsultModalCourse(t('Tư vấn lộ trình học IT cá nhân hóa', 'Personalized IT Roadmap Advice'));
                  }}
                  className="rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-5 py-2.5 text-sm transition cursor-pointer"
                >
                  {t('Nhận tư vấn lộ trình học', 'Get Learning Advice')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/65 backdrop-blur-sm p-4 pt-20">
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-naha-fade">
            <div className="h-1 w-full naha-tech-bar" />
            <div className="p-5">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <Search className="h-5 w-5 text-[#2563EB] shrink-0" />
                <input
                  type="text"
                  autoFocus
                  placeholder={t(
                    'Tìm khóa học (MOS, phần cứng, mạng LAN, Python, Full-Stack...), bài viết hoặc học viên...',
                    'Search courses (MOS, hardware, networking, Python, Full-Stack...), articles, students...'
                  )}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-sm outline-none text-slate-900"
                />
                <button
                  type="button"
                  aria-label={t('Đóng tìm kiếm', 'Close search')}
                  onClick={() => setSearchOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 max-h-[60vh] overflow-y-auto space-y-4">
                {(() => {
                  const q = searchQuery.trim().toLowerCase();
                  const matchedCourses = courses.filter(
                    (c) =>
                      !q ||
                      c.title.toLowerCase().includes(q) ||
                      c.category.toLowerCase().includes(q) ||
                      c.level.toLowerCase().includes(q)
                  );
                  const matchedArticles = articles.filter(
                    (a) =>
                      !q ||
                      a.title.toLowerCase().includes(q) ||
                      a.summary.toLowerCase().includes(q) ||
                      a.category.toLowerCase().includes(q)
                  );
                  const matchedHonors = honors.filter(
                    (h) =>
                      !q ||
                      h.name.toLowerCase().includes(q) ||
                      h.className.toLowerCase().includes(q) ||
                      h.achievement.toLowerCase().includes(q)
                  );

                  if (matchedCourses.length === 0 && matchedArticles.length === 0 && matchedHonors.length === 0) {
                    return (
                      <p className="py-8 text-center text-sm text-slate-400">
                        {t(`Không tìm thấy kết quả phù hợp cho “${searchQuery}”.`, `No matches found for “${searchQuery}”.`)}
                      </p>
                    );
                  }

                  return (
                    <>
                      {matchedCourses.length > 0 && (
                        <div>
                          <p className="text-[11px] font-bold uppercase text-[#2563EB] mb-2">{t('Khóa học', 'Courses')}</p>
                          <div className="space-y-1.5">
                            {matchedCourses.slice(0, 5).map((c) => (
                              <button
                                key={c.id}
                                type="button"
                                onClick={() => {
                                  setSearchOpen(false);
                                  setDetailCourse(c);
                                }}
                                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 flex items-center justify-between gap-2 cursor-pointer"
                              >
                                <span className="font-bold text-sm text-slate-900">{c.title}</span>
                                <span className="text-xs font-bold text-[#2563EB] shrink-0">{c.price}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      {matchedArticles.length > 0 && (
                        <div>
                          <p className="text-[11px] font-bold uppercase text-[#0891B2] mb-2">
                            {t('Góc Công nghệ & Học tập', 'Tech Blog')}
                          </p>
                          <div className="space-y-1.5">
                            {matchedArticles.slice(0, 4).map((a) => (
                              <button
                                key={a.id}
                                type="button"
                                onClick={() => {
                                  setSearchOpen(false);
                                  setReadingArticle(a);
                                }}
                                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-cyan-50/70 border border-slate-200 cursor-pointer"
                              >
                                <p className="font-bold text-sm text-slate-900">{a.title}</p>
                                <p className="text-xs text-slate-500 truncate">{a.summary}</p>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      {matchedHonors.length > 0 && (
                        <div>
                          <p className="text-[11px] font-bold uppercase text-[#0F172A] mb-2">
                            {t('Vinh danh học viên', 'Honor Roll')}
                          </p>
                          <div className="space-y-1.5">
                            {matchedHonors.slice(0, 3).map((h) => (
                              <button
                                key={h.id}
                                type="button"
                                onClick={() => {
                                  setSearchOpen(false);
                                  scrollToSection('honors');
                                }}
                                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between gap-2 cursor-pointer"
                              >
                                <span className="font-bold text-sm text-slate-900">
                                  #{h.rank} {h.name} ({h.className})
                                </span>
                                <span className="text-xs font-bold text-[#2563EB]">{h.score}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

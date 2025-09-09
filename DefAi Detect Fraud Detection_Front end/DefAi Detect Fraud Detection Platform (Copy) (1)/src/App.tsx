import React, { useState, useEffect } from 'react';
import { SignInPage } from './components/auth/SignInPage';
import { MainDashboard } from './components/dashboard/MainDashboard';
import { AlertsList } from './components/alerts/AlertsList';
import { AlertDetail } from './components/alerts/AlertDetail';
import { CasesList } from './components/cases/CasesList';
import { CaseDetail } from './components/cases/CaseDetail';
import { ScenarioBuilder } from './components/scenarios/ScenarioBuilder';
import { BehavioralProfile } from './components/profiles/BehavioralProfile';
import { AMLScreening } from './components/compliance/AMLScreening';
import { SAMACompliance } from './components/compliance/SAMACompliance';
import { SupervisoryNotifications } from './components/compliance/SupervisoryNotifications';
import { AdvancedSearch } from './components/utilities/AdvancedSearch';
import { SettingsPage } from './components/settings/SettingsPage';
import { Sidebar } from './components/layout/Sidebar';
import { TopHeader } from './components/layout/TopHeader';
import { Footer } from './components/layout/Footer';
import { Toaster } from './components/ui/sonner';

// COMPLETE TRANSLATION SYSTEM - EXPANDED FOR SAMA COMPLIANCE
const completeTranslations = {
  months: {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  },

  // Navigation & Menu Items - EXPANDED FOR SAMA
  navigation: {
    en: {
      "Dashboard": "Dashboard",
      "Alerts": "Alerts", 
      "Cases": "Cases",
      "Scenarios": "Scenarios",
      "Behavioral Profile": "Behavioral Profile",
      "Device Profile": "Device Profile",
      "AML Screening": "AML Screening",
      "SAMA Compliance": "SAMA Compliance",
      "Supervisory Notifications": "Supervisory Notifications",
      "Advanced Search": "Advanced Search",
      "Settings": "Settings"
    },
    ar: {
      "Dashboard": "لوحة التحكم",
      "Alerts": "التنبيهات",
      "Cases": "الحالات", 
      "Scenarios": "السيناريوهات",
      "Behavioral Profile": "الملف السلوكي",
      "Device Profile": "ملف الجهاز",
      "AML Screening": "فحص مكافحة غسل الأموال",
      "SAMA Compliance": "الامتثال لساما",
      "Supervisory Notifications": "الإشعارات الإشرافية",
      "Advanced Search": "البحث المتقدم",
      "Settings": "الإعدادات"
    }
  },

  // SAMA Compliance Specific Terms
  samaCompliance: {
    en: {
      "SAMA Compliance Dashboard": "SAMA Compliance Dashboard",
      "Regulatory compliance monitoring and reporting": "Regulatory compliance monitoring and reporting",
      "Active Supervisory Notifications": "Active Supervisory Notifications",
      "Detection Scenarios Active": "Detection Scenarios Active",
      "Cases Under Investigation": "Cases Under Investigation", 
      "Strategy Compliance Score": "Strategy Compliance Score",
      "Configure": "Configure",
      "Coming Soon": "Coming Soon",
      "Available": "Available",
      "Partial": "Partial",
      "Q2 2025": "Q2 2025",
      "Q3 2025": "Q3 2025",
      "Governance & Oversight": "Governance & Oversight",
      "Risk & Prevention": "Risk & Prevention",
      "Detection & Monitoring": "Detection & Monitoring", 
      "Response Management": "Response Management",
      "Management Information": "Management Information",
      "Counter-Fraud Strategy": "Counter-Fraud Strategy",
      "Policy Management": "Policy Management",
      "CFGC Committee": "CFGC Committee",
      "Detection Scenarios": "Detection Scenarios",
      "Behavioral Analytics": "Behavioral Analytics",
      "Device Intelligence": "Device Intelligence",
      "Risk Framework": "Risk Framework",
      "Threat Intelligence": "Threat Intelligence",
      "Training & Awareness": "Training & Awareness",
      "Real-Time Detection": "Real-Time Detection",
      "Analytics Dashboard": "Analytics Dashboard",
      "AI-Powered Detection": "AI-Powered Detection",
      "Case Management": "Case Management",
      "Loss Tracking": "Loss Tracking",
      "Root Cause Analysis": "Root Cause Analysis",
      "Notification Rules": "Notification Rules",
      "Submission Log": "Submission Log",
      "Alert Thresholds": "Alert Thresholds",
      "Scenario Builder": "Scenario Builder",
      "Rule Configuration": "Rule Configuration",
      "Testing Lab": "Testing Lab",
      "Risk Signals": "Risk Signals",
      "Pattern Analysis": "Pattern Analysis",
      "Fingerprint Profiles": "Fingerprint Profiles",
      "Alert Dashboard": "Alert Dashboard",
      "Priority Queue": "Priority Queue",
      "Detection Performance": "Detection Performance",
      "Fraud Patterns": "Fraud Patterns",
      "Anomaly Explorer": "Anomaly Explorer",
      "Screening Queue": "Screening Queue",
      "Decision Log": "Decision Log",
      "Active Cases": "Active Cases",
      "Assignment Rules": "Assignment Rules",
      "Investigation Tools": "Investigation Tools",
      "Loss Dashboard": "Loss Dashboard",
      "Recovery Status": "Recovery Status",
      "Monthly Reports": "Monthly Reports",
      "Cross-Entity Search": "Cross-Entity Search",
      "Pattern Insights": "Pattern Insights",
      "Coverage": "Coverage",
      "Phase 1": "Phase 1",
      "Compliance Status": "Compliance Status",
      "Expected": "Expected",
      "Notify Me": "Notify Me"
    },
    ar: {
      "SAMA Compliance Dashboard": "لوحة تحكم الامتثال لساما",
      "Regulatory compliance monitoring and reporting": "مراقبة وإعداد تقارير الامتثال التنظيمي",
      "Active Supervisory Notifications": "الإشعارات الإشرافية النشطة",
      "Detection Scenarios Active": "سيناريوهات الكشف النشطة",
      "Cases Under Investigation": "الحالات قيد التحقيق",
      "Strategy Compliance Score": "نقاط الامتثال للاستراتيجية",
      "Configure": "تكوين",
      "Coming Soon": "قريباً",
      "Available": "متاح",
      "Partial": "جزئي",
      "Q2 2025": "الربع الثاني ٢٠٢٥",
      "Q3 2025": "الربع الثالث ٢٠٢٥",
      "Governance & Oversight": "الحوكمة والإشراف",
      "Risk & Prevention": "المخاطر والوقاية",
      "Detection & Monitoring": "الكشف والمراقبة",
      "Response Management": "إدارة الاستجابة",
      "Management Information": "معلومات الإدارة",
      "Counter-Fraud Strategy": "استراتيجية مكافحة الاحتيال",
      "Policy Management": "إدارة السياسات",
      "CFGC Committee": "لجنة CFGC",
      "Detection Scenarios": "سيناريوهات الكشف",
      "Behavioral Analytics": "التحليلات السلوكية",
      "Device Intelligence": "ذكاء الأجهزة",
      "Risk Framework": "إطار المخاطر",
      "Threat Intelligence": "ذكاء التهديدات",
      "Training & Awareness": "التدريب والتوعية",
      "Real-Time Detection": "الكشف في الوقت الفعلي",
      "Analytics Dashboard": "لوحة التحليلات",
      "AI-Powered Detection": "الكشف المدعوم بالذكاء الاصطناعي",
      "Case Management": "إدارة الحالات",
      "Loss Tracking": "تتبع الخسائر",
      "Root Cause Analysis": "تحليل السبب الجذري",
      "Notification Rules": "قواعد الإشعارات",
      "Submission Log": "سجل التقديم",
      "Alert Thresholds": "حدود التنبيه",
      "Scenario Builder": "منشئ السيناريوهات",
      "Rule Configuration": "تكوين القواعد",
      "Testing Lab": "مختبر الاختبار",
      "Risk Signals": "إشارات المخاطر",
      "Pattern Analysis": "تحليل الأنماط",
      "Fingerprint Profiles": "ملفات البصمات",
      "Alert Dashboard": "لوحة التنبيهات",
      "Priority Queue": "قائمة الأولوية",
      "Detection Performance": "أداء الكشف",
      "Fraud Patterns": "أنماط الاحتيال",
      "Anomaly Explorer": "مستكشف الشذوذ",
      "Screening Queue": "قائمة الفحص",
      "Decision Log": "سجل القرارات",
      "Active Cases": "الحالات النشطة",
      "Assignment Rules": "قواعد التخصيص",
      "Investigation Tools": "أدوات التحقيق",
      "Loss Dashboard": "لوحة الخسائر",
      "Recovery Status": "حالة الاسترداد",
      "Monthly Reports": "التقارير الشهرية",
      "Cross-Entity Search": "البحث عبر الكيانات",
      "Pattern Insights": "رؤى الأنماط",
      "Coverage": "التغطية",
      "Phase 1": "المرحلة الأولى",
      "Compliance Status": "حالة الامتثال",
      "Expected": "متوقع",
      "Notify Me": "أشعرني"
    }
  },

  // Page Headers & Management Titles
  pageHeaders: {
    en: {
      "Alert Management": "Alert Management",
      "Real-time fraud detection alerts": "Real-time fraud detection alerts",
      "Case Management": "Case Management", 
      "Fraud investigation cases and workflows": "Fraud investigation cases and workflows",
      "Scenario Builder": "Scenario Builder",
      "Create and manage fraud detection scenarios": "Create and manage fraud detection scenarios",
      "Existing fraud detection scenarios": "Existing fraud detection scenarios",
      "Behavioral Profile Management": "Behavioral Profile Management",
      "Customer behavior analysis and profiling": "Customer behavior analysis and profiling",
      "AML Screening Center": "AML Screening Center",
      "Anti-money laundering compliance screening": "Anti-money laundering compliance screening"
    },
    ar: {
      "Alert Management": "إدارة التنبيهات",
      "Real-time fraud detection alerts": "تنبيهات كشف الاحتيال في الوقت الفعلي",
      "Case Management": "إدارة الحالات",
      "Fraud investigation cases and workflows": "حالات التحقيق في الاحتيال وسير العمل",
      "Scenario Builder": "منشئ السيناريوهات",
      "Create and manage fraud detection scenarios": "إنشاء وإدارة سيناريوهات كشف الاحتيال",
      "Existing fraud detection scenarios": "سيناريوهات كشف الاحتيال الموجودة",
      "Behavioral Profile Management": "إدارة الملف السلوكي",
      "Customer behavior analysis and profiling": "تحليل وتصنيف سلوك العملاء",
      "AML Screening Center": "مركز فحص مكافحة غسل الأموال",
      "Anti-money laundering compliance screening": "فحص الامتثال لمكافحة غسل الأموال"
    }
  },

  // Table Headers & Labels
  tableHeaders: {
    en: {
      "Alert ID": "Alert ID",
      "Customer": "Customer",
      "Amount": "Amount",
      "Priority": "Priority",
      "Status": "Status",
      "Risk Score": "Risk Score",
      "Scenario": "Scenario",
      "Created": "Created",
      "Assigned To": "Assigned To",
      "Case ID": "Case ID",
      "Title": "Title",
      "Days Open": "Days Open",
      "Potential Loss": "Potential Loss",
      "Last Activity": "Last Activity",
      "Actions": "Actions"
    },
    ar: {
      "Alert ID": "معرف التنبيه",
      "Customer": "العميل",
      "Amount": "المبلغ",
      "Priority": "الأولوية",
      "Status": "الحالة",
      "Risk Score": "درجة المخاطر",
      "Scenario": "السيناريو",
      "Created": "تاريخ الإنشاء",
      "Assigned To": "مُسند إلى",
      "Case ID": "معرف الحالة",
      "Title": "العنوان",
      "Days Open": "أيام مفتوحة",
      "Potential Loss": "الخسارة المحتملة",
      "Last Activity": "آخر نشاط",
      "Actions": "الإجراءات"
    }
  },

  // Status & Priority Labels
  statusLabels: {
    en: {
      "Open": "Open",
      "Investigating": "Investigating",
      "Reviewing": "Reviewing",
      "Escalated": "Escalated",
      "Closed": "Closed",
      "High": "High",
      "Medium": "Medium",
      "Low": "Low",
      "Active": "Active",
      "Inactive": "Inactive",
      "Draft": "Draft",
      "Pending": "Pending",
      "New": "New"
    },
    ar: {
      "Open": "مفتوح",
      "Investigating": "قيد التحقيق",
      "Reviewing": "قيد المراجعة",
      "Escalated": "مُصعّد",
      "Closed": "مُغلق",
      "High": "مرتفع",
      "Medium": "متوسط",
      "Low": "منخفض",
      "Active": "نشط",
      "Inactive": "غير نشط",
      "Draft": "مسودة",
      "Pending": "معلق",
      "New": "جديد"
    }
  },

  // Transaction Types
  transactionTypes: {
    en: {
      "Wire Transfer": "Wire Transfer",
      "ATM Withdrawal": "ATM Withdrawal",
      "Online Payment": "Online Payment",
      "Card Payment": "Card Payment",
      "International Wire": "International Wire",
      "Mobile Payment": "Mobile Payment",
      "Cash Deposit": "Cash Deposit",
      "Check Deposit": "Check Deposit"
    },
    ar: {
      "Wire Transfer": "تحويل مصرفي",
      "ATM Withdrawal": "سحب من الصراف الآلي",
      "Online Payment": "دفع إلكتروني",
      "Card Payment": "دفع بالبطاقة",
      "International Wire": "تحويل دولي",
      "Mobile Payment": "دفع عبر الهاتف",
      "Cash Deposit": "إيداع نقدي",
      "Check Deposit": "إيداع شيك"
    }
  },

  // Scenario Names & Descriptions
  scenarios: {
    en: {
      "Velocity Check": "Velocity Check",
      "Geolocation Anomaly": "Geolocation Anomaly", 
      "Amount Anomaly": "Amount Anomaly",
      "Time Pattern": "Time Pattern",
      "Cross-border Risk": "Cross-border Risk",
      "Detects unusual transaction velocity patterns": "Detects unusual transaction velocity patterns",
      "Identifies transactions from unusual locations": "Identifies transactions from unusual locations",
      "Flags transactions with unusual amounts": "Flags transactions with unusual amounts",
      "Analyzes transaction timing patterns": "Analyzes transaction timing patterns",
      "Monitors cross-border transaction risks": "Monitors cross-border transaction risks"
    },
    ar: {
      "Velocity Check": "فحص السرعة",
      "Geolocation Anomaly": "شذوذ الموقع الجغرافي",
      "Amount Anomaly": "شذوذ المبلغ", 
      "Time Pattern": "نمط الوقت",
      "Cross-border Risk": "مخاطر عبر الحدود",
      "Detects unusual transaction velocity patterns": "يكتشف أنماط سرعة المعاملات غير العادية",
      "Identifies transactions from unusual locations": "يحدد المعاملات من مواقع غير عادية", 
      "Flags transactions with unusual amounts": "يُعلم على المعاملات ذات المبالغ غير العادية",
      "Analyzes transaction timing patterns": "يحلل أنماط توقيت المعاملات",
      "Monitors cross-border transaction risks": "يراقب مخاطر المعاملات عبر الحدود"
    }
  },

  // Case Titles
  caseTitles: {
    en: {
      "Suspicious Wire Transfer Investigation": "Suspicious Wire Transfer Investigation",
      "ATM Fraud Pattern Analysis": "ATM Fraud Pattern Analysis",
      "Cross-border Transaction Review": "Cross-border Transaction Review", 
      "Card Payment Anomaly": "Card Payment Anomaly",
      "Money Laundering Investigation": "Money Laundering Investigation",
      "Identity Theft Case": "Identity Theft Case"
    },
    ar: {
      "Suspicious Wire Transfer Investigation": "تحقيق في تحويل مصرفي مشبوه",
      "ATM Fraud Pattern Analysis": "تحليل نمط احتيال الصراف الآلي",
      "Cross-border Transaction Review": "مراجعة المعاملات عبر الحدود",
      "Card Payment Anomaly": "شذوذ في دفع البطاقة",
      "Money Laundering Investigation": "تحقيق في غسل الأموال", 
      "Identity Theft Case": "حالة سرقة هوية"
    }
  },

  // UI Controls & Actions
  controls: {
    en: {
      "Filters & Search": "Filters & Search",
      "Advanced": "Advanced",
      "All Scenarios": "All Scenarios",
      "All Statuses": "All Statuses", 
      "All Priorities": "All Priorities",
      "Search alerts": "Search alerts",
      "Search cases": "Search cases",
      "Sort": "Sort",
      "Active Alerts": "Active Alerts",
      "Active Cases": "Active Cases",
      "Showing": "Showing",
      "of": "of",
      "total alerts": "total alerts",
      "total cases": "total cases",
      "Select a Scenario": "Select a Scenario",
      "Choose a scenario from the list to edit, or create a new one": "Choose a scenario from the list to edit, or create a new one",
      "alerts": "alerts",
      "accuracy": "accuracy"
    },
    ar: {
      "Filters & Search": "التصفية والبحث",
      "Advanced": "متقدم",
      "All Scenarios": "جميع السيناريوهات",
      "All Statuses": "جميع الحالات",
      "All Priorities": "جميع الأولويات", 
      "Search alerts": "البحث في التنبيهات",
      "Search cases": "البحث في الحالات",
      "Sort": "ترتيب",
      "Active Alerts": "التنبيهات النشطة",
      "Active Cases": "الحالات النشطة",
      "Showing": "عرض",
      "of": "من",
      "total alerts": "إجمالي التنبيهات",
      "total cases": "إجمالي الحالات",
      "Select a Scenario": "اختيار سيناريو",
      "Choose a scenario from the list to edit, or create a new one": "اختر سيناريو من القائمة للتعديل، أو أنشئ سيناريو جديد",
      "alerts": "تنبيهات",
      "accuracy": "دقة"
    }
  },

  // Footer & Attribution Translations - CRITICAL FIX
  footer: {
    en: {
      "attribution": "Built with 💚 in Riyadh, Kingdom of Saudi Arabia",
      "sama": "SAMA COMPLIANT",
      "location": "Riyadh, SA • AST (UTC+3)",
      "copyright": "© 2025 DefAI Detect. All rights reserved",
      "version": "Version 2.1.0",
      "ecosystem": "Protecting the Kingdom's Financial Ecosystem"
    },
    ar: {
      "attribution": "صُنع بـ 💚 في الرياض، المملكة العربية السعودية",
      "sama": "متوافق مع ساما",
      "location": "الرياض • بتوقيت السعودية (UTC+3)",
      "copyright": "© ٢٠٢٥ ديفاي ديتكت. جميع الحقوق محفوظة",
      "version": "الإصدار ٢.١.٠",
      "ecosystem": "حماية النظام المالي للمملكة العربية السعودية"
    }
  },

  // General UI Elements
  ui: {
    en: {
      'Active Alerts': 'Active Alerts',
      'Open Cases': 'Open Cases',
      'Fraud Loss MTD': 'Fraud Loss MTD',
      'Prevention Rate': 'Prevention Rate',
      'View All': 'View All',
      'New Scenario': 'New Scenario',
      'Create Case': 'Create Case',
      'Refresh': 'Refresh',
      'Export': 'Export',
      'Filter': 'Filter',
      'Search': 'Search',
      'from yesterday': 'from yesterday',
      'from last month': 'from last month',
      'min ago': 'min ago',
      'days': 'days',
      'hours': 'hours',
      'Recent High Priority Alerts': 'Recent High Priority Alerts',
      'Latest alerts requiring immediate attention': 'Latest alerts requiring immediate attention',
      'Top Firing Scenarios': 'Top Firing Scenarios',
      'Performance metrics for active scenarios': 'Performance metrics for active scenarios',
      'Investigator Workload': 'Investigator Workload',
      'Current case distribution across team members': 'Current case distribution across team members',
      'Live': 'Live',
      'Welcome to DefAI Detect': 'Welcome to DefAI Detect',
      'Protecting the Kingdom\'s financial ecosystem with advanced AI detection': 'Protecting the Kingdom\'s financial ecosystem with advanced AI detection',
      'Riyadh Financial District': 'Riyadh Financial District',
      'Real-time Monitoring': 'Real-time Monitoring'
    },
    ar: {
      'Active Alerts': 'التنبيهات النشطة',
      'Open Cases': 'الحالات المفتوحة', 
      'Fraud Loss MTD': 'خسائر الاحتيال الشهرية',
      'Prevention Rate': 'معدل الوقاية',
      'View All': 'عرض الكل',
      'New Scenario': 'سيناريو جديد',
      'Create Case': 'إنشاء حالة',
      'Refresh': 'تحديث',
      'Export': 'تصدير',
      'Filter': 'تصفية',
      'Search': 'بحث',
      'from yesterday': 'من الأمس',
      'from last month': 'من الشهر الماضي',
      'min ago': 'دقيقة مضت',
      'days': 'أيام',
      'hours': 'ساعات',
      'Recent High Priority Alerts': 'التنبيهات عالية الأولوية الأخيرة',
      'Latest alerts requiring immediate attention': 'آخر التنبيهات التي تتطلب اهتماماً فورياً',
      'Top Firing Scenarios': 'أهم السيناريوهات المُفعَّلة',
      'Performance metrics for active scenarios': 'مقاييس الأداء للسيناريوهات النشطة',
      'Investigator Workload': 'عبء عمل المحققين',
      'Current case distribution across team members': 'التوزيع الحالي للحالات بين أعضاء الفريق',
      'Live': 'مباشر',
      'Welcome to DefAI Detect': 'مرحباً بك في DefAI Detect',
      'Protecting the Kingdom\'s financial ecosystem with advanced AI detection': 'حماية النظام المالي للمملكة بتقنية الذكاء الاصطناعي المتقدمة',
      'Riyadh Financial District': 'الحي المالي - الرياض',
      'Real-time Monitoring': 'مراقبة مباشرة'
    }
  }
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('signin');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isRTL, setIsRTL] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [selectedCase, setSelectedCase] = useState(null);

  // Set HTML lang and dir attributes when RTL changes
  useEffect(() => {
    document.documentElement.lang = isRTL ? 'ar' : 'en';
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    
    // Store language preference
    localStorage.setItem('language', isRTL ? 'ar' : 'en');
  }, [isRTL]);

  const handleSignIn = () => {
    setIsAuthenticated(true);
    setCurrentScreen('dashboard');
  };

  const navigate = (screen: string, data?: any) => {
    setCurrentScreen(screen);
    if (data?.alert) setSelectedAlert(data.alert);
    if (data?.case) setSelectedCase(data.case);
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  // Enhanced translation helper function with SAMA compliance support
  const t = (key: string, section?: string) => {
    const lang = isRTL ? 'ar' : 'en';
    
    if (section) {
      return completeTranslations[section]?.[lang]?.[key] || key;
    }
    
    // Try multiple sections for backward compatibility - SAMA COMPLIANCE ADDED
    return completeTranslations.samaCompliance?.[lang]?.[key] || 
           completeTranslations.ui?.[lang]?.[key] || 
           completeTranslations.navigation?.[lang]?.[key] || 
           completeTranslations.tableHeaders?.[lang]?.[key] || 
           completeTranslations.statusLabels?.[lang]?.[key] || 
           completeTranslations.pageHeaders?.[lang]?.[key] || 
           completeTranslations.transactionTypes?.[lang]?.[key] || 
           completeTranslations.scenarios?.[lang]?.[key] || 
           completeTranslations.caseTitles?.[lang]?.[key] || 
           completeTranslations.controls?.[lang]?.[key] || 
           completeTranslations.footer?.[lang]?.[key] || 
           key;
  };

  // Month translation helper
  const getMonths = () => {
    return isRTL ? completeTranslations.months.ar : completeTranslations.months.en;
  };

  // Enhanced number formatting for Arabic/English with Arabic-Indic support
  const formatNumber = (num: number, useArabicIndic: boolean = false) => {
    if (isRTL && useArabicIndic) {
      // Arabic-Indic numerals (٠١٢٣٤٥٦٧٨٩)
      return num.toLocaleString('ar-SA-u-nu-arab');
    } else if (isRTL) {
      // Western numerals in Arabic locale
      return num.toLocaleString('ar-SA');
    }
    return num.toLocaleString('en-US');
  };

  // Enhanced currency formatting following specification
  const formatCurrency = (amount: number) => {
    const formatted = new Intl.NumberFormat(isRTL ? 'ar-SA' : 'en-US', {
      style: 'currency',
      currency: 'SAR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
    
    if (isRTL) {
      // For Arabic: "ر.س ٦٧,٠٠٠" 
      return formatted.replace(/SAR/, 'ر.س');
    }
    // For English: "SAR 67,000"
    return formatted;
  };

  // Arabic date formatting
  const formatDate = (date: Date) => {
    if (isRTL) {
      return date.toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
      });
    }
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      weekday: 'short'
    });
  };

  // Riyadh time formatting with Arabic support
  const getRiyadhTime = () => {
    const now = new Date();
    if (isRTL) {
      return now.toLocaleTimeString('ar-SA', {
        timeZone: 'Asia/Riyadh',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    }
    return now.toLocaleTimeString('en-US', {
      timeZone: 'Asia/Riyadh',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZoneName: 'short'
    });
  };

  if (!isAuthenticated) {
    return (
      <div className={`min-h-screen flex flex-col ${isRTL ? 'rtl' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Login page content */}
        <SignInPage onSignIn={handleSignIn} isRTL={isRTL} setIsRTL={setIsRTL} t={t} />
        
        {/* Footer with SAMA compliance badge - fully translated */}
        <Footer 
          isRTL={isRTL} 
          t={t}
          formatDate={formatDate}
          getRiyadhTime={getRiyadhTime}
        />
        
        <Toaster />
      </div>
    );
  }

  const renderCurrentScreen = () => {
    const screenProps = {
      navigate,
      isRTL,
      t,
      getMonths,
      formatNumber,
      formatCurrency,
      formatDate,
      getRiyadhTime
    };

    switch (currentScreen) {
      case 'dashboard':
        return <MainDashboard {...screenProps} />;
      case 'alerts':
        return <AlertsList {...screenProps} />;
      case 'alert-detail':
        return <AlertDetail alert={selectedAlert} {...screenProps} />;
      case 'cases':
        return <CasesList {...screenProps} />;
      case 'case-detail':
        return <CaseDetail case={selectedCase} {...screenProps} />;
      case 'scenarios':
        return <ScenarioBuilder {...screenProps} />;
      case 'behavioral-profile':
        return <BehavioralProfile {...screenProps} />;
      case 'aml-screening':
        return <AMLScreening {...screenProps} />;
      case 'sama-compliance':
        return <SAMACompliance {...screenProps} />;
      case 'supervisory-notifications':
        return <SupervisoryNotifications {...screenProps} />;
      case 'search':
        return <AdvancedSearch {...screenProps} />;
      case 'settings':
        return <SettingsPage {...screenProps} />;
      default:
        return <MainDashboard {...screenProps} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col ${isRTL ? 'rtl' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="flex flex-1 relative">
        {/* Full Height Sidebar with SAMA Compliance Section */}
        <Sidebar 
          currentScreen={currentScreen} 
          navigate={navigate} 
          isRTL={isRTL}
          isCollapsed={isSidebarCollapsed}
          onToggle={toggleSidebar}
          t={t}
        />
        
        {/* Main Content Area with RTL-aware margins */}
        <div className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${
          isRTL 
            ? (isSidebarCollapsed ? 'mr-20' : 'mr-72')
            : (isSidebarCollapsed ? 'ml-20' : 'ml-72')
        }`}>
          <TopHeader 
            currentScreen={currentScreen} 
            isRTL={isRTL} 
            setIsRTL={setIsRTL}
            t={t}
            formatCurrency={formatCurrency}
            formatDate={formatDate}
            getRiyadhTime={getRiyadhTime}
          />
          
          {/* Enhanced Main Content with Background */}
          <main className="flex-1 overflow-auto relative">
            {/* Warm gradient background replacing flat gray */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-saudi-50/30"></div>
            
            {/* Subtle Islamic geometric pattern overlay */}
            <div className="absolute inset-0 islamic-pattern-overlay opacity-30"></div>
            
            {/* Content wrapper */}
            <div className="relative z-10 p-6">
              {renderCurrentScreen()}
            </div>
          </main>
        </div>
      </div>
      
      {/* Footer with complete Arabic translation support */}
      <Footer 
        isRTL={isRTL} 
        t={t}
        formatDate={formatDate}
        getRiyadhTime={getRiyadhTime}
      />
      <Toaster />
    </div>
  );
}
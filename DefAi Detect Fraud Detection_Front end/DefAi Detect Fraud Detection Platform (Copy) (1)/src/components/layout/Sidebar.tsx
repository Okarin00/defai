import React from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { 
  LayoutDashboard, 
  AlertTriangle, 
  FileText, 
  Settings, 
  Search,
  Target,
  Users,
  Shield,
  Crown,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Bell,
  Flag
} from 'lucide-react';

interface SidebarProps {
  currentScreen: string;
  navigate: (screen: string) => void;
  isRTL: boolean;
  isCollapsed: boolean;
  onToggle: () => void;
  t: (key: string, section?: string) => string;
}

export function Sidebar({ currentScreen, navigate, isRTL, isCollapsed, onToggle, t }: SidebarProps) {
  const menuItems = [
    {
      section: isRTL ? 'المراقبة' : 'MONITORING',
      items: [
        {
          id: 'dashboard',
          label: t('Dashboard', 'navigation'),
          icon: LayoutDashboard,
          badge: null
        },
        {
          id: 'alerts',
          label: t('Alerts', 'navigation'),
          icon: AlertTriangle,
          badge: 24
        },
        {
          id: 'cases',
          label: t('Cases', 'navigation'),
          icon: FileText,
          badge: 8
        }
      ]
    },
    {
      section: isRTL ? 'التحليل' : 'ANALYSIS',
      items: [
        {
          id: 'scenarios',
          label: t('Scenarios', 'navigation'),
          icon: Target,
          badge: null
        },
        {
          id: 'behavioral-profile',
          label: t('Behavioral Profile', 'navigation'),
          icon: Users,
          badge: null
        },
        {
          id: 'aml-screening',
          label: t('AML Screening', 'navigation'),
          icon: Shield,
          badge: null
        }
      ]
    },
    {
      section: isRTL ? 'الامتثال لساما' : 'SAMA COMPLIANCE',
      items: [
        {
          id: 'sama-compliance',
          label: t('SAMA Compliance', 'navigation'),
          icon: Flag,
          badge: null,
          saudiFlag: true
        },
        {
          id: 'supervisory-notifications',
          label: t('Supervisory Notifications', 'navigation'),
          icon: Bell,
          badge: 3,
          phase: 'active'
        }
      ]
    },
    {
      section: isRTL ? 'الأدوات' : 'UTILITIES',
      items: [
        {
          id: 'search',
          label: t('Advanced Search', 'navigation'),
          icon: Search,
          badge: null
        },
        {
          id: 'settings',
          label: t('Settings', 'navigation'),
          icon: Settings,
          badge: null
        }
      ]
    }
  ];

  const SidebarItem = ({ item, isCollapsed }: { item: any; isCollapsed: boolean }) => {
    const isActive = currentScreen === item.id;

    const itemContent = (
      <Button
        variant="ghost"
        className={`
          sidebar-item w-full h-12 px-3 font-medium text-left transition-all duration-300
          ${isActive ? 'active bg-saudi-600 text-white border-l-4 border-l-saudi-300' : 'text-saudi-100'}
          ${isRTL ? 'flex-row-reverse text-right' : 'justify-start'}
          ${isCollapsed ? 'justify-center px-2' : ''}
          ${isRTL && !isCollapsed ? 'pr-3 pl-6' : ''}
          ${item.saudiFlag ? 'sama-compliance-item' : ''}
          hover:bg-saudi-600/50 hover:text-white hover:transform hover:translate-x-1
        `}
        onClick={() => navigate(item.id)}
      >
        {/* Special Saudi Flag Treatment for SAMA Compliance */}
        {item.saudiFlag ? (
          <div className={`flex items-center ${isCollapsed ? '' : (isRTL ? 'ml-3' : 'mr-3')}`}>
            <div className="relative">
              <div className="w-5 h-3 bg-saudi-500 rounded-sm shadow-sm border border-saudi-300"></div>
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2">
                <Sparkles className="h-2 w-2 text-saudi-300" />
              </div>
            </div>
          </div>
        ) : (
          <item.icon className={`h-5 w-5 flex-shrink-0 ${isCollapsed ? '' : (isRTL ? 'ml-3' : 'mr-3')}`} />
        )}
        
        {!isCollapsed && (
          <>
            <span className={`flex-1 ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
              {item.label}
            </span>
            {item.badge && (
              <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                {item.phase === 'active' && (
                  <Badge 
                    variant="outline" 
                    className="text-xs px-1.5 py-0.5 border-saudi-400 text-saudi-300 bg-saudi-700/50"
                  >
                    <span className={isRTL ? 'arabic-text' : ''}>{t('Available', 'samaCompliance')}</span>
                  </Badge>
                )}
                <Badge 
                  variant="destructive" 
                  className="sidebar-badge h-5 text-xs px-2 flex-shrink-0"
                >
                  {item.badge}
                </Badge>
              </div>
            )}
            {item.saudiFlag && !item.badge && (
              <Badge 
                variant="outline" 
                className="text-xs px-2 py-1 border-saudi-400 text-saudi-300 bg-saudi-700/30"
              >
                <span className={isRTL ? 'arabic-text' : ''}>{t('Phase 1', 'samaCompliance')}</span>
              </Badge>
            )}
          </>
        )}
      </Button>
    );

    if (isCollapsed && item.label) {
      return (
        <TooltipProvider delayDuration={100}>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="relative">
                {itemContent}
                {item.badge && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-error-500 rounded-full animate-pulse"></div>
                )}
                {item.saudiFlag && (
                  <div className="absolute -bottom-1 -right-1 w-3 h-2 bg-saudi-400 rounded-full"></div>
                )}
              </div>
            </TooltipTrigger>
            <TooltipContent 
              side={isRTL ? "left" : "right"} 
              className="bg-saudi-800 text-white border-saudi-700 max-w-64"
            >
              <div className="space-y-2">
                <p className={`font-medium ${isRTL ? 'arabic-text' : ''}`}>{item.label}</p>
                {item.badge && <p className="text-xs">{item.badge} {isRTL ? 'نشط' : 'active'}</p>}
                {item.saudiFlag && (
                  <p className={`text-xs text-saudi-300 ${isRTL ? 'arabic-text' : ''}`}>
                    {isRTL ? 'متوافق مع ساما' : 'SAMA Compliant'}
                  </p>
                )}
                {item.phase === 'active' && (
                  <p className={`text-xs text-saudi-300 ${isRTL ? 'arabic-text' : ''}`}>
                    {t('Available', 'samaCompliance')} • {t('Phase 1', 'samaCompliance')}
                  </p>
                )}
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }

    return itemContent;
  };

  return (
    <div className={`
      sidebar fixed top-0 h-screen flex flex-col z-50 transition-all duration-300 ease-in-out
      ${isCollapsed ? 'w-20' : 'w-72'}
      ${isRTL ? 'right-0 border-l border-saudi-700' : 'left-0 border-r border-saudi-700'}
    `}>
      {/* Enhanced geometric pattern background with Saudi pride */}
      
      {/* Logo Area with Saudi Identity */}
      <div className={`sidebar-logo-area p-6 relative z-10 ${isCollapsed ? 'px-3' : ''}`}>
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : (isRTL ? 'flex-row-reverse' : 'gap-3')}`}>
          <div className="relative flex-shrink-0">
            <div className="w-10 h-10 bg-saudi-500 rounded-lg flex items-center justify-center shadow-lg">
              <Crown className="h-6 w-6 text-white" />
            </div>
            <div className="absolute -top-1 -right-1">
              <Sparkles className="h-4 w-4 text-saudi-300" />
            </div>
          </div>
          {!isCollapsed && (
            <div className={isRTL ? 'arabic-text text-right' : 'text-left'}>
              <h1 className="font-bold text-white text-lg leading-tight">
                DefAI Detect
              </h1>
              <p className={`text-saudi-200 text-xs mt-0.5 leading-tight ${isRTL ? 'arabic-text' : ''}`}>
                {isRTL ? 'المملكة العربية السعودية' : 'Kingdom of Saudi Arabia'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Collapse Toggle Button - RTL Aware */}
      <button
        onClick={onToggle}
        className={`
          absolute top-6 w-6 h-6 bg-saudi-600 border-2 border-saudi-100 rounded-full 
          cursor-pointer flex items-center justify-center z-10 transition-all duration-200
          hover:bg-saudi-500 hover:scale-110 shadow-lg
          ${isRTL ? 'left-[-12px]' : 'right-[-12px]'}
        `}
      >
        {isCollapsed ? (
          isRTL ? <ChevronLeft className="h-3 w-3 text-white" /> : <ChevronRight className="h-3 w-3 text-white" />
        ) : (
          isRTL ? <ChevronRight className="h-3 w-3 text-white" /> : <ChevronLeft className="h-3 w-3 text-white" />
        )}
      </button>

      <Separator className="border-saudi-700" />

      {/* Navigation Menu with SAMA Compliance Section */}
      <nav className="flex-1 px-4 py-6 space-y-6 relative z-10 overflow-y-auto scrollbar-thin scrollbar-thumb-saudi-600 scrollbar-track-saudi-800">
        {menuItems.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            {!isCollapsed && (
              <div className={`sidebar-section-header mb-3 px-3 ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
                {section.section}
                {/* Special SAMA badge for compliance section */}
                {section.section.includes('SAMA') || section.section.includes('ساما') ? (
                  <div className="mt-1">
                    <Badge 
                      variant="outline" 
                      className="text-xs border-saudi-400 text-saudi-300 bg-saudi-800/50"
                    >
                      <div className="w-2 h-2 bg-saudi-400 rounded-full mr-1.5 animate-pulse"></div>
                      <span className={isRTL ? 'arabic-text' : ''}>{isRTL ? 'معتمد' : 'CERTIFIED'}</span>
                    </Badge>
                  </div>
                ) : null}
              </div>
            )}
            <div className="space-y-1">
              {section.items.map((item) => (
                <SidebarItem key={item.id} item={item} isCollapsed={isCollapsed} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      <Separator className="border-saudi-700" />

      {/* Bottom Section - Enhanced Saudi Cultural Elements */}
      <div className={`p-4 space-y-3 relative z-10 ${isCollapsed ? 'px-2' : ''}`}>
        {/* System Status with SAMA Compliance */}
        {!isCollapsed && (
          <div className="bg-saudi-900/50 rounded-lg p-3 border border-saudi-700">
            <div className={`flex items-center justify-between mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <span className={`text-saudi-200 text-xs font-medium ${isRTL ? 'arabic-text' : ''}`}>
                {isRTL ? 'حالة الامتثال' : 'COMPLIANCE STATUS'}
              </span>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-saudi-400 rounded-full animate-pulse"></div>
                <div className="w-3 h-2 bg-saudi-500 rounded-sm"></div>
              </div>
            </div>
            <div className={`text-white text-sm ${isRTL ? 'arabic-text text-right' : 'text-left'}`}>
              {isRTL ? 'متوافق مع ساما' : 'SAMA Compliant'}
            </div>
            <div className={`text-saudi-300 text-xs mt-1 ${isRTL ? 'text-right arabic-text' : 'text-left'}`}>
              {isRTL ? 'المرحلة الأولى نشطة' : 'Phase 1 Active'}
            </div>
          </div>
        )}

        {/* Saudi Pride Element with SAMA Reference */}
        <div className={`text-center ${isCollapsed ? 'px-1' : ''}`}>
          {!isCollapsed ? (
            <>
              <div className={`text-saudi-300 text-xs ${isRTL ? 'arabic-text' : ''}`}>
                {isRTL ? 'معتمد من ساما' : 'SAMA Certified'}
              </div>
              <div className={`text-white text-sm font-medium mt-1 ${isRTL ? 'arabic-text' : ''}`}>
                {isRTL ? 'المملكة العربية السعودية' : 'Saudi Arabia'}
              </div>
              <div className="flex justify-center items-center gap-1 mt-2">
                <div className="w-6 h-4 bg-saudi-500 rounded-sm shadow-sm"></div>
                <div className="text-xs text-saudi-400">🏛️</div>
              </div>
            </>
          ) : (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex flex-col items-center gap-1 cursor-help">
                    <div className="w-6 h-4 bg-saudi-500 rounded-sm shadow-sm"></div>
                    <div className="text-xs">🏛️</div>
                  </div>
                </TooltipTrigger>
                <TooltipContent 
                  side={isRTL ? "left" : "right"} 
                  className="bg-saudi-800 text-white border-saudi-700 max-w-48"
                >
                  <div className={`text-center space-y-1 ${isRTL ? 'arabic-text' : ''}`}>
                    <p className="font-medium">
                      {isRTL ? 'معتمد من ساما' : 'SAMA Certified'}
                    </p>
                    <p className="text-xs">
                      {isRTL ? 'المملكة العربية السعودية' : 'Saudi Arabia'}
                    </p>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
      </div>
    </div>
  );
}
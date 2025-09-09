import React from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Bell, 
  Settings, 
  User, 
  Languages,
  MapPin,
  Clock
} from 'lucide-react';

interface TopHeaderProps {
  currentScreen: string;
  isRTL: boolean;
  setIsRTL: (value: boolean) => void;
  t: (key: string, section?: string) => string;
  formatCurrency: (amount: number) => string;
  formatDate?: (date: Date) => string;
  getRiyadhTime?: () => string;
}

export function TopHeader({ 
  currentScreen, 
  isRTL, 
  setIsRTL, 
  t, 
  formatCurrency, 
  formatDate, 
  getRiyadhTime 
}: TopHeaderProps) {
  // Get current time in Riyadh with proper Arabic formatting
  const riyadhTime = getRiyadhTime ? getRiyadhTime() : new Intl.DateTimeFormat(isRTL ? 'ar-SA' : 'en-US', {
    timeZone: 'Asia/Riyadh',
    hour12: !isRTL,
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  }).format(new Date());

  const getScreenTitle = () => {
    const titles = {
      dashboard: t('Dashboard', 'navigation'),
      alerts: t('Alerts', 'navigation'),
      'alert-detail': isRTL ? 'تفاصيل التنبيه' : 'Alert Details',
      cases: t('Cases', 'navigation'),
      'case-detail': isRTL ? 'تفاصيل الحالة' : 'Case Details',
      scenarios: t('Scenarios', 'navigation'),
      'behavioral-profile': t('Behavioral Profile', 'navigation'),
      'aml-screening': t('AML Screening', 'navigation'),
      search: t('Advanced Search', 'navigation'),
      settings: t('Settings', 'navigation')
    };
    return titles[currentScreen as keyof typeof titles] || titles.dashboard;
  };

  return (
    <header className="header bg-white border-b-2 border-saudi-500 px-6 py-4 shadow-sm">
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        {/* Screen Title and Location Section */}
        <div className={`flex items-center gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className={isRTL ? 'text-right' : 'text-left'}>
            <h1 className={`text-2xl font-bold text-gray-800 ${isRTL ? 'arabic-text' : ''}`}>
              {getScreenTitle()}
            </h1>
          </div>
          
          {/* Location and Time with RTL support */}
          <div className={`hidden md:flex items-center gap-6 text-sm ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="header-location">
              <MapPin className="h-4 w-4" />
              <span className={`header-location-text font-medium ${isRTL ? 'arabic-text' : ''}`}>
                {isRTL ? 'الرياض، السعودية' : 'Riyadh, SA'}
              </span>
            </div>
            <div className={`flex items-center gap-2 text-gray-500 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Clock className="h-4 w-4" />
              <span className="number-display font-medium">
                {riyadhTime} {isRTL ? 'بتوقيت السعودية' : 'AST'}
              </span>
            </div>
          </div>
        </div>

        {/* Actions and User Section - RTL Aware */}
        <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
          {/* System Status with Arabic support */}
          <div className={`hidden lg:flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Badge variant="outline" className="animate-pulse border-saudi-400 text-saudi-600">
              <div className={`w-2 h-2 bg-saudi-500 rounded-full ${isRTL ? 'ml-2' : 'mr-2'}`}></div>
              <span className={isRTL ? 'arabic-text' : ''}>{t('Live')}</span>
            </Badge>
            <div className={`text-sm text-gray-600 ${isRTL ? 'text-right' : 'text-left'}`}>
              <span className={isRTL ? 'arabic-text' : ''}>
                {isRTL ? 'نشط' : 'Active'}: 
              </span>
              <span className={`sar-currency font-semibold text-saudi-600 ${isRTL ? 'mr-1' : 'ml-1'}`}>
                {formatCurrency(1247000)}
              </span>
            </div>
          </div>

          {/* Language Toggle - Enhanced with proper icons */}
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setIsRTL(!isRTL)}
            className={`gap-2 hover:bg-saudi-50 transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            <Languages className="h-4 w-4" />
            <span className="font-medium">
              {isRTL ? 'EN' : 'عربي'}
            </span>
          </Button>

          {/* Notifications with Arabic badge */}
          <Button variant="ghost" size="sm" className="relative hover:bg-saudi-50">
            <Bell className="h-4 w-4" />
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs font-bold sidebar-badge"
            >
              24
            </Badge>
          </Button>

          {/* Settings */}
          <Button variant="ghost" size="sm" className="hover:bg-saudi-50">
            <Settings className="h-4 w-4" />
          </Button>

          {/* User Profile with Arabic name support */}
          <div className={`flex items-center gap-3 border-gray-200 ${
            isRTL ? 'flex-row-reverse pr-4 border-r' : 'pl-4 border-l'
          }`}>
            <div className={isRTL ? 'text-left arabic-text' : 'text-right'}>
              <p className="text-sm font-semibold text-gray-800">
                {isRTL ? 'أحمد الراشد' : 'Ahmed Al-Rashid'}
              </p>
              <p className={`text-xs text-gray-500 font-medium ${isRTL ? 'arabic-text' : ''}`}>
                {isRTL ? 'محقق أول' : 'Senior Investigator'}
              </p>
            </div>
            <Button variant="ghost" size="sm" className="rounded-full h-10 w-10 p-0 hover:bg-saudi-50">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Location Info - RTL Aware */}
      <div className={`md:hidden mt-4 pt-3 border-t border-gray-100 ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className={`flex items-center justify-between text-sm ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className="header-location">
            <span className={`header-location-text font-medium ${isRTL ? 'arabic-text' : ''}`}>
              {isRTL ? `الرياض، السعودية • ${riyadhTime} بتوقيت السعودية` : `Riyadh, SA • ${riyadhTime} AST`}
            </span>
          </div>
          <Badge variant="outline" className="border-saudi-400 text-saudi-600">
            <div className={`w-2 h-2 bg-saudi-500 rounded-full ${isRTL ? 'ml-1' : 'mr-1'}`}></div>
            <span className={isRTL ? 'arabic-text' : ''}>{t('Live')}</span>
          </Badge>
        </div>
      </div>
    </header>
  );
}
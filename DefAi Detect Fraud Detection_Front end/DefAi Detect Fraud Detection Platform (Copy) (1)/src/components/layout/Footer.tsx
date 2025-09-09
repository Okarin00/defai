import React from 'react';

interface FooterProps {
  isRTL?: boolean;
  t?: (key: string, section?: string) => string;
  formatDate?: (date: Date) => string;
  getRiyadhTime?: () => string;
}

export function Footer({ isRTL = false, t, formatDate, getRiyadhTime }: FooterProps) {
  const currentYear = new Date().getFullYear();
  
  // Get current time in Riyadh with proper Arabic formatting
  const riyadhTime = getRiyadhTime ? getRiyadhTime() : new Intl.DateTimeFormat(isRTL ? 'ar-SA' : 'en-US', {
    timeZone: 'Asia/Riyadh',
    hour12: !isRTL,
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  }).format(new Date());

  // Arabic-formatted year if needed
  const formattedYear = isRTL ? currentYear.toLocaleString('ar-SA') : currentYear.toString();

  return (
    <footer className="footer relative bg-gray-50 border-t border-saudi-100 py-8 px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Main Attribution - CRITICAL FIX: Fully Translated */}
        <div className={`footer-attribution text-base text-center ${isRTL ? 'arabic-text' : ''}`}>
          {isRTL ? (
            <span>صُنع بـ <span className="heart mx-1">💚</span> في الرياض، المملكة العربية السعودية</span>
          ) : (
            <span>Built with <span className="heart mx-1">💚</span> in Riyadh, Kingdom of Saudi Arabia</span>
          )}
        </div>
        
        {/* Location, Time Info, and SAMA Compliance */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-6 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
          <div className={`flex items-center gap-6 text-sm text-gray-600 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="header-location">
              <span className={`header-location-text font-medium ${isRTL ? 'arabic-text' : ''}`}>
                {isRTL ? `الرياض • ${riyadhTime} بتوقيت السعودية` : `Riyadh, SA • ${riyadhTime} AST`}
              </span>
            </div>
          </div>
          
          {/* SAMA Compliance Badge - Translated */}
          <div className="sama-compliance-badge shadow-md">
            <span className={isRTL ? 'arabic-text' : ''}>
              {isRTL ? 'متوافق مع ساما' : 'SAMA COMPLIANT'}
            </span>
          </div>
        </div>
        
        {/* Copyright and Version - Complete Arabic Support */}
        <div className="text-center space-y-2">
          <div className={`text-xs text-gray-500 ${isRTL ? 'arabic-text' : ''}`}>
            {isRTL ? (
              `© ${formattedYear} ديفاي ديتكت. جميع الحقوق محفوظة`
            ) : (
              `© ${currentYear} DefAI Detect. All rights reserved.`
            )}
          </div>
          <div className={`text-xs text-gray-400 ${isRTL ? 'arabic-text' : ''}`}>
            {isRTL ? 'الإصدار ٢.١.٠ • نظام مكافحة الاحتيال والامتثال' : 'Version 2.1.0 • Fraud Detection & Compliance System'}
          </div>
          <div className={`text-xs text-gray-400 ${isRTL ? 'arabic-text' : ''}`}>
            {isRTL ? 'حماية النظام المالي للمملكة العربية السعودية' : 'Protecting the Kingdom\'s Financial Ecosystem'}
          </div>
        </div>
        
        {/* Subtle Pattern Overlay */}
        <div className="islamic-pattern-overlay opacity-30" />
      </div>
    </footer>
  );
}
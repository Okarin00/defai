import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Shield, Globe, Eye, EyeOff, Smartphone, Crown, Sparkles } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface SignInPageProps {
  onSignIn: () => void;
  isRTL: boolean;
  setIsRTL: (value: boolean) => void;
}

export function SignInPage({ onSignIn, isRTL, setIsRTL }: SignInPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mfaCode, setMfaCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showMFA, setShowMFA] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate authentication
    setTimeout(() => {
      if (email && password) {
        if (!showMFA) {
          setShowMFA(true);
          toast.info(isRTL ? 'تم إرسال رمز التحقق إلى هاتفك' : 'Verification code sent to your device');
        } else if (mfaCode) {
          toast.success(isRTL ? 'تم تسجيل الدخول بنجاح' : 'Successfully signed in');
          onSignIn();
        } else {
          toast.error(isRTL ? 'الرجاء إدخال رمز التحقق' : 'Please enter verification code');
        }
      } else {
        toast.error(isRTL ? 'الرجاء إدخال البريد الإلكتروني وكلمة المرور' : 'Please enter email and password');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="flex-1 bg-gradient-to-br from-saudi-50/50 to-saudi-100/30 flex items-center justify-center p-4 py-12 relative">
      {/* Subtle Saudi Pattern Overlay */}
      <div className="islamic-pattern-overlay"></div>
      
      {/* Language Toggle */}
      <div className="absolute top-6 right-6 flex items-center gap-3 z-10">
        <Globe className="h-4 w-4 text-gray-600" />
        <Label htmlFor="language-toggle" className="text-sm text-gray-700 font-medium">
          {isRTL ? 'English' : 'العربية'}
        </Label>
        <Switch
          id="language-toggle"
          checked={isRTL}
          onCheckedChange={setIsRTL}
          className="data-[state=checked]:bg-saudi-500"
        />
      </div>

      {/* Main Sign In Card */}
      <Card className="w-full max-w-md shadow-lg border-0 relative z-10 bg-white/95 backdrop-blur-sm">
        <CardHeader className="text-center space-y-3 pb-6">
          {/* Logo with Saudi Styling */}
          <div className="mx-auto relative">
            <div className="w-16 h-16 bg-gradient-to-br from-saudi-500 to-saudi-600 rounded-xl flex items-center justify-center shadow-lg">
              <Crown className="h-8 w-8 text-white" />
            </div>
            <div className="absolute -top-1 -right-1">
              <Sparkles className="h-5 w-5 text-saudi-400" />
            </div>
          </div>
          
          <div className="space-y-2">
            <CardTitle className={`text-3xl font-bold text-gray-800 ${isRTL ? 'arabic-text' : ''}`}>
              DefAI Detect
            </CardTitle>
            <CardDescription className={`text-base text-gray-600 ${isRTL ? 'arabic-text' : ''}`}>
              {isRTL ? 'نظام كشف الاحتيال ومكافحة غسيل الأموال' : 'Fraud Detection & AML Compliance Platform'}
            </CardDescription>
          </div>
          
          <Badge 
            variant="secondary" 
            className="mx-auto bg-saudi-100 text-saudi-700 border border-saudi-200 font-medium"
          >
            {isRTL ? 'بيئة الإنتاج' : 'Production Environment'}
          </Badge>
        </CardHeader>

        <CardContent className="space-y-6">
          <form onSubmit={handleSignIn} className="space-y-5">
            {!showMFA ? (
              <>
                <div className="space-y-2">
                  <Label 
                    htmlFor="email"
                    className={`text-sm font-medium text-gray-700 ${isRTL ? 'arabic-text' : ''}`}
                  >
                    {isRTL ? 'البريد الإلكتروني' : 'Email Address'}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={isRTL ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={`h-12 border-gray-300 focus:border-saudi-500 focus:ring-saudi-500/20 ${isRTL ? 'arabic-text text-right' : ''}`}
                  />
                </div>

                <div className="space-y-2">
                  <Label 
                    htmlFor="password"
                    className={`text-sm font-medium text-gray-700 ${isRTL ? 'arabic-text' : ''}`}
                  >
                    {isRTL ? 'كلمة المرور' : 'Password'}
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder={isRTL ? 'أدخل كلمة المرور' : 'Enter your password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className={`h-12 border-gray-300 focus:border-saudi-500 focus:ring-saudi-500/20 pr-12 ${isRTL ? 'arabic-text text-right pl-12 pr-4' : ''}`}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className={`absolute top-0 h-full px-3 py-2 hover:bg-transparent text-gray-500 hover:text-gray-700 ${isRTL ? 'left-0' : 'right-0'}`}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-5">
                <div className="text-center space-y-3">
                  <div className="mx-auto w-16 h-16 bg-saudi-100 rounded-full flex items-center justify-center">
                    <Smartphone className="h-8 w-8 text-saudi-600" />
                  </div>
                  <p className={`text-sm text-gray-600 leading-relaxed ${isRTL ? 'arabic-text' : ''}`}>
                    {isRTL 
                      ? 'أدخل رمز التحقق المرسل إلى هاتفك المحمول' 
                      : 'Enter the verification code sent to your mobile device'
                    }
                  </p>
                </div>

                <div className="space-y-2">
                  <Label 
                    htmlFor="mfa-code"
                    className={`text-sm font-medium text-gray-700 ${isRTL ? 'arabic-text' : ''}`}
                  >
                    {isRTL ? 'رمز التحقق' : 'Verification Code'}
                  </Label>
                  <Input
                    id="mfa-code"
                    type="text"
                    placeholder={isRTL ? 'أدخل الرمز المكون من 6 أرقام' : 'Enter 6-digit code'}
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value)}
                    maxLength={6}
                    className="text-center text-lg tracking-widest h-12 border-gray-300 focus:border-saudi-500 focus:ring-saudi-500/20 number-display"
                  />
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setShowMFA(false)}
                  className={`w-full h-11 text-saudi-600 hover:text-saudi-700 hover:bg-saudi-50 ${isRTL ? 'arabic-text' : ''}`}
                >
                  {isRTL ? 'العودة لتسجيل الدخول' : 'Back to Sign In'}
                </Button>
              </div>
            )}

            <Button 
              type="submit" 
              className={`w-full h-12 bg-saudi-500 hover:bg-saudi-600 text-white font-medium transition-all duration-300 hover:shadow-lg hover:transform hover:-translate-y-0.5 ${isRTL ? 'arabic-text' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="saudi-loader w-4 h-4"></div>
                  <span>{isRTL ? 'جاري التحقق...' : 'Verifying...'}</span>
                </div>
              ) : showMFA ? (
                isRTL ? 'تأكيد الرمز' : 'Verify Code'
              ) : (
                isRTL ? 'تسجيل الدخول' : 'Sign In'
              )}
            </Button>
          </form>

          {/* Security Statement with Saudi Context */}
          <div className="pt-4 border-t border-gray-100">
            <div className="text-center space-y-2">
              <p className={`text-xs text-gray-500 leading-relaxed ${isRTL ? 'arabic-text' : ''}`}>
                {isRTL 
                  ? 'نظام آمن مُعتمد للبنوك والمؤسسات المالية' 
                  : 'Secure system certified for banks and financial institutions'
                }
              </p>
              <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                <Shield className="h-3 w-3" />
                <span>
                  {isRTL ? 'معتمد من مؤسسة النقد العربي السعودي' : 'SAMA Certified'}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
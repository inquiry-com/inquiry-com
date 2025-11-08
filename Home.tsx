import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export default function Home() {
  const [fullName, setFullName] = useState('');
  const [amount, setAmount] = useState('300');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const submitMutation = trpc.subscription.submit.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!fullName.trim()) {
      toast.error('الرجاء إدخال الاسم الكامل');
      return;
    }

    const amountNum = parseInt(amount);
    if (amountNum < 300 || amountNum > 10000) {
      toast.error('المبلغ يجب أن يكون بين 300 و 10000');
      return;
    }

    if (!password || password.length < 6) {
      toast.error('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('كلمات المرور غير متطابقة');
      return;
    }

    setIsLoading(true);
    try {
      await submitMutation.mutateAsync({
        fullName,
        amount: amountNum,
        password,
      });
      setShowSuccess(true);
      setTimeout(() => {
        setFullName('');
        setAmount('300');
        setPassword('');
        setConfirmPassword('');
        setShowSuccess(false);
      }, 3000);
    } catch (error) {
      toast.error('حدث خطأ أثناء الاشتراك');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center p-4">
      {/* Neon Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md">
        {!showSuccess ? (
          <Card className="bg-black/80 border-cyan-500/30 backdrop-blur-sm">
            <div className="p-8">
              <h1 className="text-3xl font-bold text-center mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                اشتراك ترحيبي
              </h1>
              <p className="text-center text-gray-400 mb-8">احصل على 20$ ربح ترحيبي</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-gray-300">
                    الاسم الكامل
                  </Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="أدخل اسمك الكامل"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="bg-gray-900/50 border-cyan-500/30 text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-cyan-500/50"
                    disabled={isLoading}
                  />
                </div>

                {/* Amount */}
                <div className="space-y-2">
                  <Label htmlFor="amount" className="text-gray-300">
                    المبلغ (من 300 إلى 10000)
                  </Label>
                  <Input
                    id="amount"
                    type="number"
                    min="300"
                    max="10000"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="bg-gray-900/50 border-cyan-500/30 text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-cyan-500/50"
                    disabled={isLoading}
                  />
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-gray-300">
                    كلمة المرور
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="أدخل كلمة المرور"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-gray-900/50 border-cyan-500/30 text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-cyan-500/50"
                    disabled={isLoading}
                  />
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-gray-300">
                    تأكيد كلمة المرور
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="أعد إدخال كلمة المرور"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="bg-gray-900/50 border-cyan-500/30 text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-cyan-500/50"
                    disabled={isLoading}
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 shadow-lg shadow-cyan-500/50"
                >
                  {isLoading ? 'جاري المعالجة...' : 'تأكيد الاشتراك'}
                </Button>
              </form>
            </div>
          </Card>
        ) : (
          <Card className="bg-black/80 border-green-500/30 backdrop-blur-sm">
            <div className="p-8 text-center">
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-green-500 mb-2">ألف مبروك!</h2>
              <p className="text-lg text-green-400 mb-4">تم الاشتراك بنجاح</p>
              <p className="text-xl font-bold text-green-500">حصلت على 20$ ربح ترحيبي</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

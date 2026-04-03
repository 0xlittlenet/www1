import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAdmin } from "@/contexts/AdminContext";
import { toast } from "sonner";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { isAdmin, login, signup, loading } = useAdmin();
  const navigate = useNavigate();

  if (!loading && isAdmin) {
    navigate("/admin");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { toast.error("يرجى ملء جميع الحقول"); return; }
    setSubmitting(true);

    if (isSignup) {
      const ok = await signup(email, password);
      if (ok) {
        toast.success("تم إنشاء الحساب بنجاح");
        navigate("/admin");
      } else {
        toast.error("فشل إنشاء الحساب - تأكد من البريد وكلمة المرور (6 أحرف على الأقل)");
      }
    } else {
      const ok = await login(email, password);
      if (ok) {
        toast.success("تم تسجيل الدخول بنجاح");
        navigate("/admin");
      } else {
        toast.error("البريد أو كلمة المرور غير صحيحة");
      }
    }
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12" dir="rtl">
      <div className="bg-card rounded-2xl p-8 w-full max-w-sm animate-scale-in" style={{ boxShadow: "var(--card-shadow)" }}>
        <div className="text-center mb-8">
          <Shield className="w-14 h-14 text-primary mx-auto mb-4" />
          <h1 className="text-2xl font-bold">دخول المشرف</h1>
          <p className="text-sm text-muted-foreground mt-2">
            {isSignup ? "إنشاء حساب مشرف جديد" : "سجّل دخولك للوصول للوحة التحكم"}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="w-4 h-4 absolute right-3 top-3 text-muted-foreground" />
            <Input
              type="email"
              placeholder="البريد الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pr-10 text-right"
            />
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 absolute right-3 top-3 text-muted-foreground" />
            <Input
              type="password"
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pr-10 text-right"
            />
          </div>
          <Button type="submit" className="w-full font-semibold" disabled={submitting}>
            {submitting ? "جاري..." : isSignup ? "إنشاء الحساب" : "تسجيل الدخول"}
          </Button>
        </form>
        <button
          onClick={() => setIsSignup(!isSignup)}
          className="w-full text-center text-sm text-muted-foreground mt-4 hover:text-primary transition-colors"
        >
          {isSignup ? "لديك حساب؟ سجّل دخول" : "ليس لديك حساب؟ أنشئ حساب"}
        </button>
      </div>
    </div>
  );
};

export default Login;

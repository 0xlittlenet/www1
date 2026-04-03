import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-8 mt-16">
      <div className="container text-center space-y-3">
        <p className="text-lg font-semibold">التطوع المدرسي - ثانوية بيش الثالثة 🌱</p>
        <p className="text-sm opacity-80">
          صنع بـ <Heart className="w-4 h-4 inline text-accent" /> من أجل مجتمع أفضل
        </p>
        <p className="text-xs opacity-60">© {new Date().getFullYear()} جميع الحقوق محفوظة</p>
      </div>
    </footer>
  );
}

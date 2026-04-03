import { MessageCircle, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const whatsappNumber = "966503946218";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  const email = "yo46218@gmail.com";

  return (
    <div className="min-h-screen py-12" dir="rtl">
      <div className="container max-w-2xl">
        <h1 className="text-4xl font-bold text-center mb-4">تواصل معنا</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          نسعد بتواصلكم معنا للاستفسار أو المشاركة في مبادراتنا التطوعية
        </p>

        <div className="space-y-6">
          {/* WhatsApp */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <div
              className="bg-card rounded-2xl p-6 flex items-center gap-5 hover:shadow-lg transition-shadow cursor-pointer"
              style={{ boxShadow: "var(--card-shadow)" }}
            >
              <div className="bg-[hsl(142,70%,45%)]/10 rounded-xl p-4 shrink-0">
                <MessageCircle className="w-8 h-8 text-[hsl(142,70%,45%)]" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold mb-1">واتساب</h3>
                <p className="text-muted-foreground text-sm mb-2">تواصل معنا مباشرة عبر الواتساب</p>
                <p className="text-sm font-medium" dir="ltr">+966 50 394 6218</p>
              </div>
            </div>
          </a>

          {/* Email */}
          <a
            href={`mailto:${email}`}
            className="block"
          >
            <div
              className="bg-card rounded-2xl p-6 flex items-center gap-5 hover:shadow-lg transition-shadow cursor-pointer"
              style={{ boxShadow: "var(--card-shadow)" }}
            >
              <div className="bg-primary/10 rounded-xl p-4 shrink-0">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold mb-1">البريد الإلكتروني</h3>
                <p className="text-muted-foreground text-sm mb-2">أرسل لنا عبر البريد الإلكتروني</p>
                <p className="text-sm font-medium" dir="ltr">{email}</p>
              </div>
            </div>
          </a>

          {/* Phone */}
          <a
            href={`tel:+${whatsappNumber}`}
            className="block"
          >
            <div
              className="bg-card rounded-2xl p-6 flex items-center gap-5 hover:shadow-lg transition-shadow cursor-pointer"
              style={{ boxShadow: "var(--card-shadow)" }}
            >
              <div className="bg-accent/10 rounded-xl p-4 shrink-0">
                <Phone className="w-8 h-8 text-accent-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold mb-1">اتصال مباشر</h3>
                <p className="text-muted-foreground text-sm mb-2">اتصل بنا مباشرة</p>
                <p className="text-sm font-medium" dir="ltr">+966 50 394 6218</p>
              </div>
            </div>
          </a>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="font-semibold px-10 text-base">
              <MessageCircle className="w-5 h-5 ml-2" />
              تواصل عبر الواتساب الآن
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;

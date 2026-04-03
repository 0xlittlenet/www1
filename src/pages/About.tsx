import { Heart, Target, Eye } from "lucide-react";
import { useSiteData } from "@/contexts/SiteDataContext";

const About = () => {
  const { data } = useSiteData();

  return (
    <div className="min-h-screen py-12" dir="rtl">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-4">عن المبادرة</h1>
        <p className="text-center text-muted-foreground mb-12">{data.siteName}</p>

        <div className="bg-card rounded-2xl p-8 mb-10" style={{ boxShadow: "var(--card-shadow)" }}>
          <p className="text-lg leading-loose text-foreground/90">{data.aboutText}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Target, title: "رسالتنا", text: "تعزيز ثقافة التطوع والمسؤولية المجتمعية لدى الطلاب" },
            { icon: Eye, title: "رؤيتنا", text: "مجتمع مدرسي فاعل ومؤثر في خدمة الوطن والمجتمع" },
            { icon: Heart, title: "قيمنا", text: "العطاء، التعاون، الإيجابية، المبادرة، والمسؤولية" },
          ].map((item, i) => (
            <div
              key={item.title}
              className="bg-card rounded-2xl p-6 text-center animate-fade-in"
              style={{ animationDelay: `${i * 0.15}s`, boxShadow: "var(--card-shadow)" }}
            >
              <item.icon className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;

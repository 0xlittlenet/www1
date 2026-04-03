import { Trophy } from "lucide-react";
import { useSiteData } from "@/contexts/SiteDataContext";

const Achievements = () => {
  const { data } = useSiteData();

  return (
    <div className="min-h-screen py-12" dir="rtl">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-4">إنجازات التطوع</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          نفتخر بإنجازاتنا التي حققناها معاً في خدمة مجتمعنا
        </p>

        <div className="space-y-6">
          {data.achievements.map((item, i) => (
            <div
              key={item.id}
              className="bg-card rounded-2xl p-6 flex items-start gap-5 animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s`, boxShadow: "var(--card-shadow)" }}
            >
              <div className="bg-primary/10 rounded-xl p-3 shrink-0">
                <Trophy className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <span className="text-xs bg-secondary text-muted-foreground px-2 py-1 rounded-full">
                    {item.year}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Achievements;

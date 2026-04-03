import { Handshake } from "lucide-react";
import { useSiteData } from "@/contexts/SiteDataContext";

const Partners = () => {
  const { data } = useSiteData();

  return (
    <div className="min-h-screen py-12" dir="rtl">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-4">الشراكات المجتمعية</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          نفتخر بشراكاتنا مع مؤسسات المجتمع لتحقيق أثر تطوعي أكبر
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.partners.map((partner, i) => (
            <div
              key={partner.id}
              className="bg-card rounded-2xl p-6 animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s`, boxShadow: "var(--card-shadow)" }}
            >
              <div className="bg-primary/10 rounded-xl p-3 w-fit mb-4">
                <Handshake className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2">{partner.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{partner.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Partners;

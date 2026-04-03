import { Link } from "react-router-dom";
import { Users, Calendar, Clock, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteData } from "@/contexts/SiteDataContext";
import heroImage from "@/assets/hero-mbs.jpg";

const Index = () => {
  const { data } = useSiteData();

  return (
    <div className="min-h-screen" dir="rtl">
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <img
          src={heroImage}
          alt="مبادرة العطاء التطوعي"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--hero-overlay)" }}
        />
        <div className="relative z-10 text-center px-4 max-w-3xl animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-extrabold text-primary-foreground mb-6 leading-tight">
            {data.heroTitle}
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            {data.heroSubtitle}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/activities">
              <Button size="lg" variant="secondary" className="text-base font-semibold px-8">
                مبادراتنا التطوعية
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Button>
            </Link>
            <Link to="/gallery">
              <Button size="lg" variant="outline" className="text-base font-semibold px-8 border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10">
                معرض الصور
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-secondary">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Users, label: "متطوع", value: data.stats.volunteers },
              { icon: Calendar, label: "نشاط", value: data.stats.activities },
              { icon: Clock, label: "ساعة تطوعية", value: data.stats.hours },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-card rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow animate-scale-in"
                style={{ boxShadow: "var(--card-shadow)" }}
              >
                <stat.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <p className="text-4xl font-extrabold text-primary mb-2">+{stat.value}</p>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Activities */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">أحدث المبادرات</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.activities.slice(0, 3).map((activity, i) => (
              <div
                key={activity.id}
                className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
                style={{ animationDelay: `${i * 0.15}s`, boxShadow: "var(--card-shadow)" }}
              >
                <div className="overflow-hidden h-48">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs text-muted-foreground mb-2">{activity.date}</p>
                  <h3 className="text-lg font-bold mb-2">{activity.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{activity.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/activities">
              <Button variant="outline" size="lg">
                عرض جميع المبادرات
                <ArrowLeft className="w-4 h-4 mr-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container text-center max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">كن جزءاً من التغيير</h2>
          <p className="text-primary-foreground/80 mb-8 text-lg">
            انضم إلينا في مبادراتنا التطوعية وساهم في بناء مجتمع أفضل
          </p>
          <Link to="/about">
            <Button size="lg" variant="secondary" className="font-semibold px-8">
              تعرف علينا أكثر
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;

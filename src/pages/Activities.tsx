import { useSiteData } from "@/contexts/SiteDataContext";

const Activities = () => {
  const { data } = useSiteData();

  return (
    <div className="min-h-screen py-12" dir="rtl">
      <div className="container">
        <h1 className="text-4xl font-bold text-center mb-4">مبادرات التطوعية</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          نفخر بتقديم مجموعة متنوعة من المبادرات التطوعية التي يشارك فيها طلابنا بحماس
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.activities.map((activity, i) => (
            <div
              key={activity.id}
              className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 animate-fade-in group"
              style={{ animationDelay: `${i * 0.1}s`, boxShadow: "var(--card-shadow)" }}
            >
              <div className="overflow-hidden h-56">
                <img
                  src={activity.image}
                  alt={activity.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-2">
                <p className="text-xs text-muted-foreground">{activity.date}</p>
                <h3 className="text-xl font-bold">{activity.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{activity.description}</p>
              </div>
            </div>
          ))}
        </div>

        {data.activities.length === 0 && (
          <p className="text-center text-muted-foreground py-20">لا توجد أنشطة حالياً</p>
        )}
      </div>
    </div>
  );
};

export default Activities;

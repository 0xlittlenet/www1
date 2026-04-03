import { User } from "lucide-react";
import { useSiteData } from "@/contexts/SiteDataContext";

const Team = () => {
  const { data } = useSiteData();

  return (
    <div className="min-h-screen py-12" dir="rtl">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-4">أعضاء الفريق</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          فريق عمل متميز يسعى لخدمة المجتمع من خلال ثانوية بيش الثالثة
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.teamMembers.map((member, i) => (
            <div
              key={member.id}
              className="bg-card rounded-2xl p-6 text-center animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s`, boxShadow: "var(--card-shadow)" }}
            >
              {member.image ? (
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-4"
                />
              ) : (
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-10 h-10 text-primary" />
                </div>
              )}
              <h3 className="text-lg font-bold mb-1">{member.name}</h3>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;

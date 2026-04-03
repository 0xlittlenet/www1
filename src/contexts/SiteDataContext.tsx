import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import activity1 from "@/assets/activity-1.jpg";
import activity2 from "@/assets/activity-2.jpg";
import activity3 from "@/assets/activity-3.jpg";

export interface Activity {
  id: string;
  title: string;
  description: string;
  date: string;
  image: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  caption: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface Partner {
  id: string;
  name: string;
  description: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  year: string;
}

interface SiteData {
  siteName: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutText: string;
  activities: Activity[];
  gallery: GalleryImage[];
  stats: { volunteers: number; activities: number; hours: number };
  teamMembers: TeamMember[];
  partners: Partner[];
  achievements: Achievement[];
}

interface SiteDataContextType {
  data: SiteData;
  loading: boolean;
  updateData: (partial: Partial<SiteData>) => void;
  addActivity: (activity: Activity) => void;
  removeActivity: (id: string) => void;
  addGalleryImage: (image: GalleryImage) => void;
  removeGalleryImage: (id: string) => void;
  addTeamMember: (member: TeamMember) => void;
  removeTeamMember: (id: string) => void;
  updateTeamMember: (id: string, updates: Partial<TeamMember>) => void;
  addPartner: (partner: Partner) => void;
  removePartner: (id: string) => void;
  updatePartner: (id: string, updates: Partial<Partner>) => void;
  addAchievement: (achievement: Achievement) => void;
  removeAchievement: (id: string) => void;
  updateAchievement: (id: string, updates: Partial<Achievement>) => void;
  refetch: () => void;
}

const fallbackImages = [activity1, activity2, activity3];

const defaultData: SiteData = {
  siteName: "التطوع المدرسي - ثانوية بيش الثالثة",
  heroTitle: "معاً نصنع الفرق",
  heroSubtitle: "مبادرة تطوعية مدرسية تهدف لخدمة المجتمع وتعزيز قيم العطاء والمسؤولية لدى الطلاب",
  aboutText: "",
  activities: [],
  gallery: [],
  stats: { volunteers: 120, activities: 15, hours: 500 },
  teamMembers: [],
  partners: [],
  achievements: [],
};

const SiteDataContext = createContext<SiteDataContextType | null>(null);

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultData);
  const [loading, setLoading] = useState(true);

  const fetchAll = useCallback(async () => {
    try {
      const [settingsRes, activitiesRes, galleryRes, teamRes, partnersRes, achievementsRes] = await Promise.all([
        supabase.from("site_settings").select("*").limit(1).single(),
        supabase.from("activities").select("*").order("sort_order"),
        supabase.from("gallery").select("*").order("sort_order"),
        supabase.from("team_members").select("*").order("sort_order"),
        supabase.from("partners").select("*").order("sort_order"),
        supabase.from("achievements").select("*").order("sort_order"),
      ]);

      const s = settingsRes.data;
      setData({
        siteName: s?.site_name ?? defaultData.siteName,
        heroTitle: s?.hero_title ?? defaultData.heroTitle,
        heroSubtitle: s?.hero_subtitle ?? defaultData.heroSubtitle,
        aboutText: s?.about_text ?? defaultData.aboutText,
        stats: {
          volunteers: s?.stat_volunteers ?? 120,
          activities: s?.stat_activities ?? 15,
          hours: s?.stat_hours ?? 500,
        },
        activities: (activitiesRes.data ?? []).map((a, i) => ({
          id: a.id,
          title: a.title,
          description: a.description,
          date: a.date ?? "",
          image: a.image_url || fallbackImages[i % fallbackImages.length],
        })),
        gallery: (galleryRes.data ?? []).map((g, i) => ({
          id: g.id,
          src: g.image_url || fallbackImages[i % fallbackImages.length],
          caption: g.caption,
        })),
        teamMembers: (teamRes.data ?? []).map((t) => ({
          id: t.id,
          name: t.name,
          role: t.role,
          image: t.image_url ?? "",
        })),
        partners: (partnersRes.data ?? []).map((p) => ({
          id: p.id,
          name: p.name,
          description: p.description,
        })),
        achievements: (achievementsRes.data ?? []).map((a) => ({
          id: a.id,
          title: a.title,
          description: a.description,
          year: a.year,
        })),
      });
    } catch (err) {
      console.error("Failed to fetch site data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const updateData = async (partial: Partial<SiteData>) => {
    setData((prev) => ({ ...prev, ...partial }));
    // Save settings to DB
    const updates: Record<string, unknown> = {};
    if (partial.heroTitle !== undefined) updates.hero_title = partial.heroTitle;
    if (partial.heroSubtitle !== undefined) updates.hero_subtitle = partial.heroSubtitle;
    if (partial.aboutText !== undefined) updates.about_text = partial.aboutText;
    if (partial.stats !== undefined) {
      updates.stat_volunteers = partial.stats.volunteers;
      updates.stat_activities = partial.stats.activities;
      updates.stat_hours = partial.stats.hours;
    }
    if (Object.keys(updates).length > 0) {
      const { data: settings } = await supabase.from("site_settings").select("id").limit(1).single();
      if (settings) {
        await supabase.from("site_settings").update(updates).eq("id", settings.id);
      }
    }
  };

  const addActivity = async (activity: Activity) => {
    setData((prev) => ({ ...prev, activities: [...prev.activities, activity] }));
    await supabase.from("activities").insert({
      title: activity.title,
      description: activity.description,
      date: activity.date || null,
      image_url: activity.image,
      sort_order: data.activities.length,
    });
    fetchAll();
  };

  const removeActivity = async (id: string) => {
    setData((prev) => ({ ...prev, activities: prev.activities.filter((a) => a.id !== id) }));
    await supabase.from("activities").delete().eq("id", id);
  };

  const addGalleryImage = async (image: GalleryImage) => {
    setData((prev) => ({ ...prev, gallery: [...prev.gallery, image] }));
    await supabase.from("gallery").insert({
      image_url: image.src,
      caption: image.caption,
      sort_order: data.gallery.length,
    });
    fetchAll();
  };

  const removeGalleryImage = async (id: string) => {
    setData((prev) => ({ ...prev, gallery: prev.gallery.filter((g) => g.id !== id) }));
    await supabase.from("gallery").delete().eq("id", id);
  };

  const addTeamMember = async (member: TeamMember) => {
    setData((prev) => ({ ...prev, teamMembers: [...prev.teamMembers, member] }));
    await supabase.from("team_members").insert({
      name: member.name,
      role: member.role,
      image_url: member.image || null,
      sort_order: data.teamMembers.length,
    });
    fetchAll();
  };

  const removeTeamMember = async (id: string) => {
    setData((prev) => ({ ...prev, teamMembers: prev.teamMembers.filter((m) => m.id !== id) }));
    await supabase.from("team_members").delete().eq("id", id);
  };

  const updateTeamMember = async (id: string, updates: Partial<TeamMember>) => {
    setData((prev) => ({ ...prev, teamMembers: prev.teamMembers.map((m) => (m.id === id ? { ...m, ...updates } : m)) }));
    const dbUpdates: Record<string, unknown> = {};
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.role !== undefined) dbUpdates.role = updates.role;
    if (updates.image !== undefined) dbUpdates.image_url = updates.image;
    await supabase.from("team_members").update(dbUpdates).eq("id", id);
  };

  const addPartner = async (partner: Partner) => {
    setData((prev) => ({ ...prev, partners: [...prev.partners, partner] }));
    await supabase.from("partners").insert({
      name: partner.name,
      description: partner.description,
      sort_order: data.partners.length,
    });
    fetchAll();
  };

  const removePartner = async (id: string) => {
    setData((prev) => ({ ...prev, partners: prev.partners.filter((p) => p.id !== id) }));
    await supabase.from("partners").delete().eq("id", id);
  };

  const updatePartner = async (id: string, updates: Partial<Partner>) => {
    setData((prev) => ({ ...prev, partners: prev.partners.map((p) => (p.id === id ? { ...p, ...updates } : p)) }));
    const dbUpdates: Record<string, unknown> = {};
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.description !== undefined) dbUpdates.description = updates.description;
    await supabase.from("partners").update(dbUpdates).eq("id", id);
  };

  const addAchievement = async (achievement: Achievement) => {
    setData((prev) => ({ ...prev, achievements: [...prev.achievements, achievement] }));
    await supabase.from("achievements").insert({
      title: achievement.title,
      description: achievement.description,
      year: achievement.year,
      sort_order: data.achievements.length,
    });
    fetchAll();
  };

  const removeAchievement = async (id: string) => {
    setData((prev) => ({ ...prev, achievements: prev.achievements.filter((a) => a.id !== id) }));
    await supabase.from("achievements").delete().eq("id", id);
  };

  const updateAchievement = async (id: string, updates: Partial<Achievement>) => {
    setData((prev) => ({ ...prev, achievements: prev.achievements.map((a) => (a.id === id ? { ...a, ...updates } : a)) }));
    const dbUpdates: Record<string, unknown> = {};
    if (updates.title !== undefined) dbUpdates.title = updates.title;
    if (updates.description !== undefined) dbUpdates.description = updates.description;
    if (updates.year !== undefined) dbUpdates.year = updates.year;
    await supabase.from("achievements").update(dbUpdates).eq("id", id);
  };

  return (
    <SiteDataContext.Provider
      value={{
        data, loading, updateData, refetch: fetchAll,
        addActivity, removeActivity,
        addGalleryImage, removeGalleryImage,
        addTeamMember, removeTeamMember, updateTeamMember,
        addPartner, removePartner, updatePartner,
        addAchievement, removeAchievement, updateAchievement,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export const useSiteData = () => {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error("useSiteData must be used within SiteDataProvider");
  return ctx;
};

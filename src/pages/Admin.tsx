import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Settings, Image, CalendarPlus, BarChart3, Trash2, Upload, Save, Users, Edit2, Plus, Handshake, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAdmin } from "@/contexts/AdminContext";
import { useSiteData, type Activity, type GalleryImage, type TeamMember, type Partner, type Achievement } from "@/contexts/SiteDataContext";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Admin = () => {
  const { isAdmin } = useAdmin();
  const { data, updateData, addActivity, removeActivity, addGalleryImage, removeGalleryImage, addTeamMember, removeTeamMember, updateTeamMember, addPartner, removePartner, updatePartner, addAchievement, removeAchievement, updateAchievement } = useSiteData();

  const [heroTitle, setHeroTitle] = useState(data.heroTitle);
  const [heroSubtitle, setHeroSubtitle] = useState(data.heroSubtitle);
  const [aboutText, setAboutText] = useState(data.aboutText);
  const [stats, setStats] = useState(data.stats);

  const [newActivity, setNewActivity] = useState({ title: "", description: "", date: "" });
  const [activityImage, setActivityImage] = useState<string>("");
  const [galleryCaption, setGalleryCaption] = useState("");
  const [newMember, setNewMember] = useState({ name: "", role: "" });
  const [newMemberImage, setNewMemberImage] = useState("");
  const [newPartner, setNewPartner] = useState({ name: "", description: "" });
  const [newAchievement, setNewAchievement] = useState({ title: "", description: "", year: "" });

  if (!isAdmin) return <Navigate to="/login" replace />;

  const handleSaveGeneral = () => {
    updateData({ heroTitle, heroSubtitle, aboutText, stats });
    toast.success("تم حفظ التغييرات");
  };

  const handleAddActivity = () => {
    if (!newActivity.title || !newActivity.description) { toast.error("يرجى ملء جميع الحقول"); return; }
    addActivity({ id: Date.now().toString(), ...newActivity, image: activityImage || "/placeholder.svg" });
    setNewActivity({ title: "", description: "", date: "" });
    setActivityImage("");
    toast.success("تمت إضافة النشاط");
  };

  const handleActivityImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setActivityImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      addGalleryImage({ id: Date.now().toString(), src: reader.result as string, caption: galleryCaption || "صورة جديدة" });
      setGalleryCaption("");
      toast.success("تمت إضافة الصورة");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleAddTeamMember = () => {
    if (!newMember.name || !newMember.role) { toast.error("يرجى إدخال الاسم والمنصب"); return; }
    addTeamMember({ id: Date.now().toString(), name: newMember.name, role: newMember.role, image: newMemberImage });
    setNewMember({ name: "", role: "" });
    setNewMemberImage("");
    toast.success("تمت إضافة العضو");
  };

  const handleMemberImageUpload = (e: React.ChangeEvent<HTMLInputElement>, memberId?: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (memberId) { updateTeamMember(memberId, { image: reader.result as string }); toast.success("تم تحديث الصورة"); }
      else setNewMemberImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAddPartner = () => {
    if (!newPartner.name || !newPartner.description) { toast.error("يرجى ملء جميع الحقول"); return; }
    addPartner({ id: Date.now().toString(), ...newPartner });
    setNewPartner({ name: "", description: "" });
    toast.success("تمت إضافة الشريك");
  };

  const handleAddAchievement = () => {
    if (!newAchievement.title || !newAchievement.description) { toast.error("يرجى ملء جميع الحقول"); return; }
    addAchievement({ id: Date.now().toString(), ...newAchievement });
    setNewAchievement({ title: "", description: "", year: "" });
    toast.success("تمت إضافة الإنجاز");
  };

  return (
    <div className="min-h-screen py-8" dir="rtl">
      <div className="container max-w-4xl">
        <div className="flex items-center gap-3 mb-8">
          <Settings className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">لوحة تحكم المشرف</h1>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid grid-cols-4 md:grid-cols-7 w-full">
            <TabsTrigger value="general">عام</TabsTrigger>
            <TabsTrigger value="activities">الأنشطة</TabsTrigger>
            <TabsTrigger value="gallery">المعرض</TabsTrigger>
            <TabsTrigger value="team">الفريق</TabsTrigger>
            <TabsTrigger value="partners">الشراكات</TabsTrigger>
            <TabsTrigger value="achievements">الإنجازات</TabsTrigger>
            <TabsTrigger value="stats">الإحصائيات</TabsTrigger>
          </TabsList>

          {/* General */}
          <TabsContent value="general">
            <div className="bg-card rounded-2xl p-6 space-y-5" style={{ boxShadow: "var(--card-shadow)" }}>
              <h2 className="text-xl font-bold flex items-center gap-2"><Settings className="w-5 h-5 text-primary" />الإعدادات العامة</h2>
              <div>
                <label className="text-sm font-medium mb-1 block">عنوان الصفحة الرئيسية</label>
                <Input value={heroTitle} onChange={(e) => setHeroTitle(e.target.value)} className="text-right" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">الوصف</label>
                <Textarea value={heroSubtitle} onChange={(e) => setHeroSubtitle(e.target.value)} className="text-right" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">نص عن المبادرة</label>
                <Textarea value={aboutText} onChange={(e) => setAboutText(e.target.value)} className="text-right min-h-[120px]" />
              </div>
              <Button onClick={handleSaveGeneral}><Save className="w-4 h-4 ml-1" />حفظ التغييرات</Button>
            </div>
          </TabsContent>

          {/* Activities */}
          <TabsContent value="activities">
            <div className="bg-card rounded-2xl p-6 space-y-5" style={{ boxShadow: "var(--card-shadow)" }}>
              <h2 className="text-xl font-bold flex items-center gap-2"><CalendarPlus className="w-5 h-5 text-primary" />إضافة نشاط جديد</h2>
              <Input placeholder="عنوان النشاط" value={newActivity.title} onChange={(e) => setNewActivity((p) => ({ ...p, title: e.target.value }))} className="text-right" />
              <Textarea placeholder="وصف النشاط" value={newActivity.description} onChange={(e) => setNewActivity((p) => ({ ...p, description: e.target.value }))} className="text-right" />
              <Input type="date" value={newActivity.date} onChange={(e) => setNewActivity((p) => ({ ...p, date: e.target.value }))} />
              <div>
                <label className="text-sm font-medium mb-1 block">صورة النشاط</label>
                <Input type="file" accept="image/*" onChange={handleActivityImageUpload} />
              </div>
              <Button onClick={handleAddActivity}><CalendarPlus className="w-4 h-4 ml-1" />إضافة النشاط</Button>
              <hr className="border-border" />
              <h3 className="font-bold">الأنشطة الحالية ({data.activities.length})</h3>
              <div className="space-y-3">
                {data.activities.map((a) => (
                  <div key={a.id} className="flex items-center justify-between bg-secondary rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <img src={a.image} alt={a.title} className="w-12 h-12 rounded-lg object-cover" />
                      <div>
                        <p className="font-semibold text-sm">{a.title}</p>
                        <p className="text-xs text-muted-foreground">{a.date}</p>
                      </div>
                    </div>
                    <Button variant="destructive" size="sm" onClick={() => { removeActivity(a.id); toast.success("تم حذف النشاط"); }}><Trash2 className="w-4 h-4" /></Button>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Gallery */}
          <TabsContent value="gallery">
            <div className="bg-card rounded-2xl p-6 space-y-5" style={{ boxShadow: "var(--card-shadow)" }}>
              <h2 className="text-xl font-bold flex items-center gap-2"><Image className="w-5 h-5 text-primary" />إدارة معرض الصور</h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <Input placeholder="وصف الصورة" value={galleryCaption} onChange={(e) => setGalleryCaption(e.target.value)} className="text-right" />
                <label>
                  <input type="file" accept="image/*" className="hidden" onChange={handleGalleryUpload} />
                  <Button asChild><span className="cursor-pointer"><Upload className="w-4 h-4 ml-1" />رفع صورة</span></Button>
                </label>
              </div>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                {data.gallery.map((img) => (
                  <div key={img.id} className="relative group rounded-xl overflow-hidden aspect-square">
                    <img src={img.src} alt={img.caption} className="w-full h-full object-cover" />
                    <button onClick={() => { removeGalleryImage(img.id); toast.success("تم حذف الصورة"); }} className="absolute top-1 left-1 bg-destructive text-destructive-foreground p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-3 h-3" /></button>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Team */}
          <TabsContent value="team">
            <div className="bg-card rounded-2xl p-6 space-y-5" style={{ boxShadow: "var(--card-shadow)" }}>
              <h2 className="text-xl font-bold flex items-center gap-2"><Users className="w-5 h-5 text-primary" />إدارة أعضاء الفريق</h2>
              <div className="space-y-3 border border-border rounded-xl p-4">
                <h3 className="font-semibold flex items-center gap-2"><Plus className="w-4 h-4" />إضافة عضو جديد</h3>
                <Input placeholder="اسم العضو" value={newMember.name} onChange={(e) => setNewMember((p) => ({ ...p, name: e.target.value }))} className="text-right" />
                <Input placeholder="المنصب / الدور" value={newMember.role} onChange={(e) => setNewMember((p) => ({ ...p, role: e.target.value }))} className="text-right" />
                <div>
                  <label className="text-sm font-medium mb-1 block">صورة العضو</label>
                  <Input type="file" accept="image/*" onChange={(e) => handleMemberImageUpload(e)} />
                </div>
                <Button onClick={handleAddTeamMember}><Plus className="w-4 h-4 ml-1" />إضافة العضو</Button>
              </div>
              <hr className="border-border" />
              <h3 className="font-bold">الأعضاء الحاليون ({data.teamMembers.length})</h3>
              <div className="space-y-3">
                {data.teamMembers.map((member) => (
                  <div key={member.id} className="bg-secondary rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {member.image ? <img src={member.image} alt={member.name} className="w-12 h-12 rounded-full object-cover" /> : <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center"><Users className="w-6 h-6 text-primary" /></div>}
                        <div><p className="font-semibold text-sm">{member.name}</p><p className="text-xs text-muted-foreground">{member.role}</p></div>
                      </div>
                      <Button variant="destructive" size="sm" onClick={() => { removeTeamMember(member.id); toast.success("تم حذف العضو"); }}><Trash2 className="w-4 h-4" /></Button>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Input placeholder="تعديل الاسم" defaultValue={member.name} onBlur={(e) => updateTeamMember(member.id, { name: e.target.value })} className="text-right text-sm" />
                      <Input placeholder="تعديل المنصب" defaultValue={member.role} onBlur={(e) => updateTeamMember(member.id, { role: e.target.value })} className="text-right text-sm" />
                      <label className="shrink-0">
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleMemberImageUpload(e, member.id)} />
                        <Button asChild size="sm" variant="outline"><span className="cursor-pointer"><Edit2 className="w-3 h-3 ml-1" />صورة</span></Button>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Partners */}
          <TabsContent value="partners">
            <div className="bg-card rounded-2xl p-6 space-y-5" style={{ boxShadow: "var(--card-shadow)" }}>
              <h2 className="text-xl font-bold flex items-center gap-2"><Handshake className="w-5 h-5 text-primary" />إدارة الشراكات المجتمعية</h2>
              <div className="space-y-3 border border-border rounded-xl p-4">
                <h3 className="font-semibold flex items-center gap-2"><Plus className="w-4 h-4" />إضافة شريك جديد</h3>
                <Input placeholder="اسم الشريك" value={newPartner.name} onChange={(e) => setNewPartner((p) => ({ ...p, name: e.target.value }))} className="text-right" />
                <Textarea placeholder="وصف الشراكة" value={newPartner.description} onChange={(e) => setNewPartner((p) => ({ ...p, description: e.target.value }))} className="text-right" />
                <Button onClick={handleAddPartner}><Plus className="w-4 h-4 ml-1" />إضافة الشريك</Button>
              </div>
              <hr className="border-border" />
              <h3 className="font-bold">الشراكات الحالية ({data.partners.length})</h3>
              <div className="space-y-3">
                {data.partners.map((partner) => (
                  <div key={partner.id} className="bg-secondary rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div><p className="font-semibold text-sm">{partner.name}</p><p className="text-xs text-muted-foreground">{partner.description}</p></div>
                      <Button variant="destructive" size="sm" onClick={() => { removePartner(partner.id); toast.success("تم حذف الشريك"); }}><Trash2 className="w-4 h-4" /></Button>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Input placeholder="تعديل الاسم" defaultValue={partner.name} onBlur={(e) => updatePartner(partner.id, { name: e.target.value })} className="text-right text-sm" />
                      <Input placeholder="تعديل الوصف" defaultValue={partner.description} onBlur={(e) => updatePartner(partner.id, { description: e.target.value })} className="text-right text-sm" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Achievements */}
          <TabsContent value="achievements">
            <div className="bg-card rounded-2xl p-6 space-y-5" style={{ boxShadow: "var(--card-shadow)" }}>
              <h2 className="text-xl font-bold flex items-center gap-2"><Trophy className="w-5 h-5 text-primary" />إدارة الإنجازات</h2>
              <div className="space-y-3 border border-border rounded-xl p-4">
                <h3 className="font-semibold flex items-center gap-2"><Plus className="w-4 h-4" />إضافة إنجاز جديد</h3>
                <Input placeholder="عنوان الإنجاز" value={newAchievement.title} onChange={(e) => setNewAchievement((p) => ({ ...p, title: e.target.value }))} className="text-right" />
                <Textarea placeholder="وصف الإنجاز" value={newAchievement.description} onChange={(e) => setNewAchievement((p) => ({ ...p, description: e.target.value }))} className="text-right" />
                <Input placeholder="السنة (مثال: 2024)" value={newAchievement.year} onChange={(e) => setNewAchievement((p) => ({ ...p, year: e.target.value }))} className="text-right" />
                <Button onClick={handleAddAchievement}><Plus className="w-4 h-4 ml-1" />إضافة الإنجاز</Button>
              </div>
              <hr className="border-border" />
              <h3 className="font-bold">الإنجازات الحالية ({data.achievements.length})</h3>
              <div className="space-y-3">
                {data.achievements.map((ach) => (
                  <div key={ach.id} className="bg-secondary rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div><p className="font-semibold text-sm">{ach.title}</p><p className="text-xs text-muted-foreground">{ach.year} - {ach.description}</p></div>
                      <Button variant="destructive" size="sm" onClick={() => { removeAchievement(ach.id); toast.success("تم حذف الإنجاز"); }}><Trash2 className="w-4 h-4" /></Button>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Input placeholder="تعديل العنوان" defaultValue={ach.title} onBlur={(e) => updateAchievement(ach.id, { title: e.target.value })} className="text-right text-sm" />
                      <Input placeholder="تعديل الوصف" defaultValue={ach.description} onBlur={(e) => updateAchievement(ach.id, { description: e.target.value })} className="text-right text-sm" />
                      <Input placeholder="السنة" defaultValue={ach.year} onBlur={(e) => updateAchievement(ach.id, { year: e.target.value })} className="text-right text-sm w-24" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Stats */}
          <TabsContent value="stats">
            <div className="bg-card rounded-2xl p-6 space-y-5" style={{ boxShadow: "var(--card-shadow)" }}>
              <h2 className="text-xl font-bold flex items-center gap-2"><BarChart3 className="w-5 h-5 text-primary" />الإحصائيات</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div><label className="text-sm font-medium mb-1 block">عدد المتطوعين</label><Input type="number" value={stats.volunteers} onChange={(e) => setStats((p) => ({ ...p, volunteers: +e.target.value }))} /></div>
                <div><label className="text-sm font-medium mb-1 block">عدد الأنشطة</label><Input type="number" value={stats.activities} onChange={(e) => setStats((p) => ({ ...p, activities: +e.target.value }))} /></div>
                <div><label className="text-sm font-medium mb-1 block">ساعات التطوع</label><Input type="number" value={stats.hours} onChange={(e) => setStats((p) => ({ ...p, hours: +e.target.value }))} /></div>
              </div>
              <Button onClick={handleSaveGeneral}><Save className="w-4 h-4 ml-1" />حفظ الإحصائيات</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;

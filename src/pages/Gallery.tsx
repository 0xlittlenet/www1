import { useState } from "react";
import { X, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteData } from "@/contexts/SiteDataContext";
import { useAdmin } from "@/contexts/AdminContext";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const Gallery = () => {
  const { data, addGalleryImage, removeGalleryImage } = useSiteData();
  const { isAdmin } = useAdmin();
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [caption, setCaption] = useState("");

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const src = reader.result as string;
      addGalleryImage({
        id: Date.now().toString(),
        src,
        caption: caption || "صورة جديدة",
      });
      setCaption("");
      toast.success("تمت إضافة الصورة بنجاح");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <div className="min-h-screen py-12" dir="rtl">
      <div className="container">
        <h1 className="text-4xl font-bold text-center mb-4">معرض الصور</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          لقطات من أنشطتنا التطوعية وأعمالنا المجتمعية
        </p>

        {/* Admin upload */}
        {isAdmin && (
          <div className="bg-card rounded-2xl p-6 mb-10 border-2 border-dashed border-primary/30 text-center" style={{ boxShadow: "var(--card-shadow)" }}>
            <Upload className="w-10 h-10 text-primary mx-auto mb-3" />
            <p className="font-semibold mb-3">إضافة صورة جديدة</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto items-center">
              <Input
                placeholder="وصف الصورة"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="text-right"
              />
              <label>
                <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
                <Button asChild variant="default">
                  <span className="cursor-pointer">
                    <Upload className="w-4 h-4 ml-1" />
                    رفع صورة
                  </span>
                </Button>
              </label>
            </div>
          </div>
        )}

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {data.gallery.map((img, i) => (
            <div
              key={img.id}
              className="relative group rounded-xl overflow-hidden cursor-pointer animate-scale-in aspect-square"
              style={{ animationDelay: `${i * 0.05}s` }}
              onClick={() => setLightbox(img.src)}
            >
              <img
                src={img.src}
                alt={img.caption}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-end">
                <p className="text-primary-foreground text-sm p-3 opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                  {img.caption}
                </p>
              </div>
              {isAdmin && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeGalleryImage(img.id);
                    toast.success("تم حذف الصورة");
                  }}
                  className="absolute top-2 left-2 bg-destructive text-destructive-foreground p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        {data.gallery.length === 0 && (
          <p className="text-center text-muted-foreground py-20">لا توجد صور حالياً</p>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-foreground/80 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-6 left-6 text-primary-foreground" onClick={() => setLightbox(null)}>
            <X className="w-8 h-8" />
          </button>
          <img
            src={lightbox}
            alt="عرض"
            className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain animate-scale-in"
          />
        </div>
      )}
    </div>
  );
};

export default Gallery;

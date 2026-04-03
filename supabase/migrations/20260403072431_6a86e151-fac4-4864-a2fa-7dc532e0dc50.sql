
-- Site settings (single row)
CREATE TABLE public.site_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  site_name TEXT NOT NULL DEFAULT 'التطوع المدرسي - ثانوية بيش الثالثة',
  hero_title TEXT NOT NULL DEFAULT 'معاً نصنع الفرق',
  hero_subtitle TEXT NOT NULL DEFAULT '',
  about_text TEXT NOT NULL DEFAULT '',
  stat_volunteers INTEGER NOT NULL DEFAULT 0,
  stat_activities INTEGER NOT NULL DEFAULT 0,
  stat_hours INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read site settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Authenticated users can update site settings" ON public.site_settings FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

-- Activities
CREATE TABLE public.activities (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  date DATE,
  image_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read activities" ON public.activities FOR SELECT USING (true);
CREATE POLICY "Auth can insert activities" ON public.activities FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth can update activities" ON public.activities FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth can delete activities" ON public.activities FOR DELETE TO authenticated USING (true);

-- Gallery
CREATE TABLE public.gallery (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT NOT NULL,
  caption TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read gallery" ON public.gallery FOR SELECT USING (true);
CREATE POLICY "Auth can insert gallery" ON public.gallery FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth can update gallery" ON public.gallery FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth can delete gallery" ON public.gallery FOR DELETE TO authenticated USING (true);

-- Team members
CREATE TABLE public.team_members (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read team" ON public.team_members FOR SELECT USING (true);
CREATE POLICY "Auth can insert team" ON public.team_members FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth can update team" ON public.team_members FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth can delete team" ON public.team_members FOR DELETE TO authenticated USING (true);

-- Partners
CREATE TABLE public.partners (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read partners" ON public.partners FOR SELECT USING (true);
CREATE POLICY "Auth can insert partners" ON public.partners FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth can update partners" ON public.partners FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth can delete partners" ON public.partners FOR DELETE TO authenticated USING (true);

-- Achievements
CREATE TABLE public.achievements (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  year TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read achievements" ON public.achievements FOR SELECT USING (true);
CREATE POLICY "Auth can insert achievements" ON public.achievements FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth can update achievements" ON public.achievements FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth can delete achievements" ON public.achievements FOR DELETE TO authenticated USING (true);

-- Timestamp update function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE ON public.site_settings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_activities_updated_at BEFORE UPDATE ON public.activities FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default site settings
INSERT INTO public.site_settings (site_name, hero_title, hero_subtitle, about_text, stat_volunteers, stat_activities, stat_hours)
VALUES (
  'التطوع المدرسي - ثانوية بيش الثالثة',
  'معاً نصنع الفرق',
  'مبادرة تطوعية مدرسية تهدف لخدمة المجتمع وتعزيز قيم العطاء والمسؤولية لدى الطلاب',
  'مبادرة العطاء التطوعي هي مبادرة مدرسية تهدف إلى غرس ثقافة التطوع والعمل الخيري في نفوس الطلاب. نسعى من خلال أنشطتنا المتنوعة إلى خدمة المجتمع المحلي وتطوير مهارات الطلاب القيادية والاجتماعية.',
  120, 15, 500
);

-- Insert default activities
INSERT INTO public.activities (title, description, date, sort_order) VALUES
('حملة تشجير المدرسة', 'شارك طلابنا في زراعة أكثر من 50 شجرة في حديقة المدرسة لتعزيز البيئة الخضراء', '2024-03-15', 1),
('توزيع وجبات إفطار', 'قام الطلاب بتحضير وتوزيع وجبات إفطار للعمال في المنطقة المجاورة للمدرسة', '2024-02-20', 2),
('تنظيف الشاطئ', 'نظم طلاب المدرسة حملة لتنظيف الشاطئ القريب وجمع النفايات للحفاظ على البيئة البحرية', '2024-01-10', 3);

-- Insert default team members
INSERT INTO public.team_members (name, role, sort_order) VALUES
('المشرف العام', 'قائد الفريق التطوعي', 1),
('نائب المشرف', 'منسق المبادرات', 2),
('مسؤول الإعلام', 'التوثيق والتصوير', 3),
('مسؤول التنظيم', 'تنسيق الفعاليات', 4),
('مسؤول العلاقات', 'الشراكات المجتمعية', 5),
('أمين الفريق', 'التقارير والمتابعة', 6);

-- Insert default partners
INSERT INTO public.partners (name, description, sort_order) VALUES
('إدارة التعليم بمنطقة جازان', 'شراكة استراتيجية في دعم وتنظيم المبادرات التطوعية المدرسية', 1),
('جمعية الدعوة الخيرية', 'تعاون مشترك في تنفيذ حملات التبرع وتوزيع المساعدات للمحتاجين', 2),
('بلدية بيش', 'شراكة في حملات النظافة والتشجير والمحافظة على البيئة المحلية', 3),
('المركز الصحي ببيش', 'تعاون في تنظيم حملات التوعية الصحية والإسعافات الأولية للطلاب', 4);

-- Insert default achievements
INSERT INTO public.achievements (title, description, year, sort_order) VALUES
('جائزة أفضل مبادرة تطوعية', 'حصلت المبادرة على جائزة أفضل مبادرة تطوعية على مستوى المنطقة لعام 2024', '2024', 1),
('تكريم من إدارة التعليم', 'تم تكريم فريق العمل من قبل إدارة التعليم لتميزهم في خدمة المجتمع', '2024', 2),
('المركز الأول في مسابقة التطوع', 'فاز طلاب المدرسة بالمركز الأول في مسابقة التطوع المدرسي على مستوى المحافظة', '2023', 3),
('أكثر من 500 ساعة تطوعية', 'حقق فريق التطوع إنجاز تجاوز 500 ساعة تطوعية في خدمة المجتمع المحلي', '2023', 4);

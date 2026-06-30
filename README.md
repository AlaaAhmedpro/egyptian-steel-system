# منظومة متابعة المكاتبات / التكليفات — حديد المصريين (Demo)

نسخة تجريبية (Demo) تفاعلية لواجهات نظام متابعة المكاتبات والتكليفات بشركة **حديد المصريين (Egyptian Steel)**.
النظام أمامي بالكامل (Front-end فقط) ببيانات وهمية واقعية — بدون أي Backend أو قاعدة بيانات — وجاهز للنشر على Vercel أو Netlify.

> ملاحظة: هذه نسخة عرض للعميل. البريد الإلكتروني، التنبيهات، ورفع الملفات تُحاكى داخل المتصفح فقط (تُحفظ البيانات محلياً في `localStorage`).

## المميزات

- **لوحة الإدارة العليا**: بطاقات مؤشرات (إجمالي / منجز / قيد التنفيذ / متأخر / نسبة الإنجاز / نسبة الالتزام / مفتوح / مغلق)، رسوم بيانية تفاعلية (شريطي، دائري، خطي + رسوم إضافية)، وجدول المكاتبات الحرجة المتأخرة مع زر "استعجال فوري".
- **المكاتبات والتكليفات**: جدول بحث وفلترة، تسجيل بكل الحقول الـ13، رفع PDF بالسحب والإفلات مع استعراض داخلي، ودورة عمل كاملة (استلام ← إحالة ← تنفيذ ← اعتماد/إغلاق).
- **الحالات**: وارد جديد / قيد التنفيذ / منجزة / مغلقة / متأخرة (أحمر نابض مع أيام التأخير بالسالب) / للعلم فقط.
- **شريط الأخبار**: شريط متحرك (Glassmorphism) أسفل الشاشات + لوحة تحكم (نص / تصنيف / فترة صلاحية / استهداف مكاني).
- **الصلاحيات والتقارير**: مصفوفة RBAC، منح صلاحية `News_Admin`، طباعة التقارير، وأرشيف إلكتروني.
- **6 أدوار للمستخدمين** + تسجيل دخول / إنشاء حساب / خروج.
- **الوضع الفاتح والداكن** + دعم كامل للعربية (RTL).

## التشغيل محلياً

```bash
npm install
npm run dev
```

## بناء نسخة الإنتاج

```bash
npm run build
npm run preview
```

## النشر

### GitHub Pages (موصى به — مجاني ومتاح من أي مكان)

1. أنشئ مستودعاً جديداً على [GitHub](https://github.com/new) باسم مثلاً `egyptian-steel-system`.
2. من مجلد المشروع:

```bash
git init
git add .
git commit -m "Initial commit: Egyptian Steel demo app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/egyptian-steel-system.git
git push -u origin main
```

3. في GitHub: **Settings → Pages → Build and deployment**:
   - **Source**: Deploy from a branch
   - **Branch**: `gh-pages` / `/ (root)`
4. بعد نجاح الـ workflow (Actions → Deploy to GitHub Pages)، افتح الرابط:

**https://AlaaAhmedpro.github.io/egyptian-steel-system/**

> تسجيل الدخول التجريبي: `admin@egyptiansteel.com` / `demo1234`

### منصات أخرى

- **Vercel**: ارفع المجلد ثم `vercel` (إعدادات SPA موجودة في `vercel.json`).
- **Netlify**: اسحب مجلد `dist`، أو اربط الريبو (الإعدادات في `netlify.toml`).

## التقنيات

React + TypeScript + Vite • Tailwind CSS • Recharts • Framer Motion • React Router • lucide-react

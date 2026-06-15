This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

## دليل تحديث وإدارة محتوى الموقع (Content Update Guide)

يحتوي هذا المشروع على عدة أقسام تفاعلية وديناميكية، إليك كيفية تعديل وتحديث المحتوى الخاص بكل قسم:

### 1. قسم المشاريع (Projects)

- **مصدر البيانات:** يتم جلب المشاريع تلقائياً من حسابك على GitHub عبر ملف المكون [github.ts](file:///c:/Users/ISMAIL%20YAHYA/Desktop/ismail/lib/github.ts).
- **طريقة العرض:**
  - يقرأ الكود اسم المستخدم من متغير البيئة `GITHUB_USERNAME` في ملف `.env.local`.
  - يعرض المستودعات العامة التي تحتوي على الموضوع (Topic) **`portfolio`**.
  - **طريقة إضافة صورة غلاف للمشروع:** قم بإنشاء مجلد داخل مستودع المشروع على GitHub باسم `.github/assets/` وضع صورة الغلاف باسم `cover.png` على الفرع الرئيسي (`main`).

### 2. قسم التقنيات والمهارات (Skills)

- **الملف المسؤول:** [skills.ts](file:///c:/Users/ISMAIL%20YAHYA/Desktop/ismail/data/skills.ts)
- **طريقة التعديل:** أضف أو عدّل العناصر في مصفوفة `skills` بالصيغة التالية:
  ```typescript
  { name: 'اسم التقنية', category: 'CategoryName' }
  ```
  الأقسام المتاحة: `Languages`, `Front-End`, `Back-End`, `ML & AI`, `Tools & Workflow`.

### 3. قسم الشهادات (Certifications)

- **الملف المسؤول:** [certifications.ts](file:///c:/Users/ISMAIL%20YAHYA/Desktop/ismail/data/certifications.ts)
- **طريقة التعديل:**
  1. ضع شعار الشهادة في المجلد `public/images/certifications/`.
  2. أضف كائناً جديداً في مصفوفة `certifications`:
     ```typescript
     {
       title: 'اسم الشهادة',
       issuer: 'الجهة المصدرة',
       date: 'YYYY-MM-DD',
       credentialUrl: 'رابط التحقق',
       logoImage: '/images/certifications/logo.svg',
     }
     ```

### 4. قسم المدونة والمقالات (Blog Posts)

- **مكان الحفظ:** المجلد [content/posts](file:///c:/Users/ISMAIL%20YAHYA/Desktop/ismail/content/posts).
- **طريقة الإضافة:** أنشئ ملفاً ينتهي بـ `.md` في المجلد، واكتب في أعلاه البيانات الوصفية:
  ```markdown
  ---
  title: 'عنوان المقالة'
  excerpt: 'نبذة مختصرة تظهر في الرئيسية'
  date: 'YYYY-MM-DD'
  tags: [React, AI]
  readingTime: 5
  coverImage: '/images/posts/cover.png'
  published: true
  ---

  محتوى المقالة هنا...
  ```
- **النشر:** احفظ الملف محلياً للمعاينة، ثم ارفعه إلى مستودع GitHub ليتم تحديث الموقع تلقائياً على خادم الاستضافة.

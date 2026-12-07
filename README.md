# TURKIXG1 Official — Railway

## تشغيل محلي
```bash
npm install
npm start
```
ثم افتح http://localhost:3000

## النشر على Railway
1. ارفع محتويات هذا المجلد إلى GitHub.
2. من Railway اختر New Project ثم Deploy from GitHub Repo.
3. Railway سيقرأ `package.json` ويشغل `npm start` تلقائياً.
4. لا تحتاج تضبط PORT يدوياً؛ السيرفر يستخدم متغير Railway تلقائياً.

## تخصيص بيانات الداعمين والمشرفين والأرقام
افتح `public/data.js`:
- أضف عناصر إلى `supporters` و`moderators` مع الاسم والرتبة ورابط الصورة المباشر.
- غيّر قيم `session` إلى أرقام آخر جلسة.
- إذا لم تتوفر الأرقام، اترك `—` بدلاً من اختراع بيانات.

## البث والشات
الموقع يضم مشغل Kick وشات Kick مدمجين. حالة البث تحاول التحديث من واجهة قناة Kick العامة كل دقيقة. قد تتغير قيود التضمين أو الواجهة من Kick.

# 📤 تعليمات رفع الملفات على GitHub

## الطريقة 1: الرفع المباشر من المتصفح (الأسهل)

### الخطوة 1: فك الضغط
```bash
unzip subscription_neon.zip
cd subscription_neon
```

### الخطوة 2: الذهاب إلى GitHub
1. اذهب إلى: https://github.com/inquiry-com/Subscription-
2. اضغط على الزر الأخضر **Code**
3. اختر **Upload files**

### الخطوة 3: رفع الملفات
1. اسحب جميع الملفات من المجلد المفكوك
2. أو اضغط **choose your files** وحدد الملفات
3. اضغط **Commit changes**

---

## الطريقة 2: استخدام Git من سطر الأوامر

### المتطلبات
- Git مثبت على جهازك
- Personal Access Token من GitHub

### الخطوات

#### 1. فك الضغط
```bash
unzip subscription_neon.zip
cd subscription_neon
```

#### 2. تهيئة Git
```bash
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

#### 3. إضافة الملفات
```bash
git add .
git commit -m "Initial commit: Neon Subscription Website"
```

#### 4. إضافة المستودع البعيد
```bash
git remote add origin https://github.com/inquiry-com/Subscription-.git
git branch -M main
```

#### 5. الدفع إلى GitHub
```bash
git push -u origin main
```

عند طلب كلمة المرور، استخدم **Personal Access Token** بدلاً من كلمة المرور العادية.

---

## إنشاء Personal Access Token

1. اذهب إلى: https://github.com/settings/tokens/new
2. اختر **Expiration: 90 days**
3. اختر **Scopes:**
   - ☑️ repo
   - ☑️ workflow
4. اضغط **Generate token**
5. **انسخ التوكن** (سيظهر مرة واحدة فقط)
6. استخدمه كـ "كلمة المرور" عند الدفع

---

## التحقق من النجاح

بعد الرفع، تحقق من:
- [ ] جميع الملفات موجودة على GitHub
- [ ] ملف README_AR.md يظهر في الصفحة الرئيسية
- [ ] جميع المجلدات (client, server, drizzle) موجودة

---

## الخطوات التالية

بعد رفع الملفات على GitHub:

1. **النشر على Vercel:**
   - اذهب إلى https://vercel.com
   - اضغط Import Project
   - اختر المستودع من GitHub
   - اضغط Deploy

2. **النشر على Netlify:**
   - اذهب إلى https://netlify.com
   - اضغط New site from Git
   - اختر GitHub وحدد المستودع
   - اضغط Deploy

3. **النشر على Railway:**
   - اذهب إلى https://railway.app
   - اضغط New Project
   - اختر Deploy from GitHub
   - اختر المستودع واضغط Deploy

---

## ملاحظات مهمة

⚠️ **لا تنسَ إضافة متغيرات البيئة:**
- DATABASE_URL
- JWT_SECRET
- TELEGRAM_BOT_TOKEN
- TELEGRAM_CHAT_ID

في لوحة التحكم للمنصة التي تختارها للنشر.

---

**تم إنشاء هذا الملف:** نوفمبر 2025
**الحالة:** جاهز للرفع ✅

# 🚀 Mentixra Website - Quick Start Checklist

## Before You Start
- [ ] Upgrade Node.js to v20.19+ or v22.12+ (https://nodejs.org/)
- [ ] Have your Mentixra logo ready (SVG or PNG)
- [ ] Your course details
- [ ] Student testimonials/success stories

---

## Step 1: Initial Setup (5 minutes)
```bash
cd /home/rohit/Desktop/mentixra/mentixra
npm install
```

---

## Step 2: EmailJS Setup (10 minutes)
1. [ ] Create free account at https://www.emailjs.com/
2. [ ] Get Public Key from Account → Settings
3. [ ] Create Gmail Service
4. [ ] Create Email Template
5. [ ] Note down: Service ID, Template ID, Public Key
6. [ ] Update `src/components/Modal.tsx` line 57:
   ```javascript
   emailjs.init('YOUR_PUBLIC_KEY')
   ```
7. [ ] Update `src/components/Modal.tsx` lines 65-66:
   ```javascript
   'YOUR_SERVICE_ID',
   'YOUR_TEMPLATE_ID',
   ```

---

## Step 3: Add Your Logo (2 minutes)
1. [ ] Save your logo as `mentixra-logo.svg` 
2. [ ] Place in `src/assets/`
3. [ ] Or update import in `src/components/Header.tsx` if different name

---

## Step 4: Customize Courses (10 minutes)
1. [ ] Open `src/components/Courses.tsx`
2. [ ] Update `coursesData` array with your courses
3. [ ] Edit: name, instructor, duration, price, description, syllabus
4. [ ] Set `featured: true` for important courses

**Example:**
```javascript
{
  id: 1,
  name: 'Your Course Name',
  instructor: 'Your Instructor',
  duration: '8 Weeks',
  rating: 4.9,
  students: 5000,
  price: '₹9,999',
  description: 'What students will learn...',
  featured: true,
  syllabus: ['Topic 1', 'Topic 2', ...],
  learningOutcomes: ['Learn X', 'Build Y', ...]
}
```

---

## Step 5: Add Testimonials (10 minutes)
1. [ ] Open `src/components/Testimonials.tsx`
2. [ ] Update `testimonials` array with real student stories
3. [ ] Add: name, role, location, course, rating, text

**Example:**
```javascript
{
  name: 'Student Name',
  role: 'Current Job Title',
  location: 'City, TN',
  course: 'Course Name',
  rating: 5,
  image: '👨‍💼',
  text: 'Their success story here...'
}
```

---

## Step 6: Update Contact Info (2 minutes)
Update in 3 places:
- [ ] `src/components/Header.tsx` - Phone link
- [ ] `src/components/Contact.tsx` - Email & phone
- [ ] `src/components/Footer.tsx` - All contact links

Replace:
- `9361731463` → Your phone
- `mentixra@gmail.com` → Your email

---

## Step 7: Test Locally (5 minutes)
```bash
npm run dev
```
- [ ] Open http://localhost:5173
- [ ] Check all sections load
- [ ] Test modal (appears after 5 sec)
- [ ] Test form with email
- [ ] Check mobile responsiveness
- [ ] Test links and buttons

---

## Step 8: Build for Production (2 minutes)
```bash
npm run build
```
- [ ] Check for build errors
- [ ] `dist/` folder created
- [ ] All files optimized

---

## Step 9: Deploy (Choose One)

### Option A: Vercel (Recommended - 2 minutes)
1. [ ] Push code to GitHub
2. [ ] Go to https://vercel.com
3. [ ] Click "Import Project"
4. [ ] Select your repository
5. [ ] Click "Deploy"
6. [ ] Done! ✅

### Option B: Netlify (2 minutes)
1. [ ] Drag & drop `dist/` folder to netlify.com
2. [ ] Or connect GitHub repo
3. [ ] Auto-deploys on updates

### Option C: Any Host
1. [ ] Upload `dist/` folder contents
2. [ ] Configure to serve `index.html` for all routes
3. [ ] Done!

---

## Step 10: After Deployment
- [ ] Test website on live URL
- [ ] Test modal popup
- [ ] Test email form (check mentixra@gmail.com)
- [ ] Share link with students
- [ ] Monitor for inquiries
- [ ] Reply to student emails

---

## File Locations Quick Reference

| File | Purpose |
|------|---------|
| `src/components/Courses.tsx` | Edit courses |
| `src/components/Testimonials.tsx` | Edit testimonials |
| `src/components/Contact.tsx` | Edit contact info |
| `src/components/Header.tsx` | Edit phone link |
| `src/components/Footer.tsx` | Edit footer links |
| `src/components/Modal.tsx` | Edit form/EmailJS setup |
| `src/assets/mentixra-logo.svg` | Your logo |
| `src/index.css` | Global colors/fonts |
| `SETUP_GUIDE.md` | Detailed instructions |

---

## Troubleshooting

**Modal not showing?**
- Check browser console (F12)
- Verify CSS is loaded
- Check modal timeout in `src/App.tsx`

**Emails not sending?**
- Verify EmailJS credentials
- Check Gmail is connected in EmailJS
- Check spam folder
- Verify form is filling correctly

**Site not loading?**
- Check Node.js version: `node --version`
- Clear browser cache
- Try different browser
- Check console for errors

**Mobile looks bad?**
- Check viewport in index.html
- Test in Chrome DevTools
- Verify CSS media queries

---

## Time Estimate

| Task | Time |
|------|------|
| Setup | 15 min |
| Customize | 30 min |
| Test | 10 min |
| Deploy | 5 min |
| **Total** | **60 min** |

---

## Success Indicators

✅ You're ready when:
- [ ] Node.js v20+ installed
- [ ] npm run dev works locally
- [ ] Modal appears after 5 seconds
- [ ] Form submits successfully
- [ ] Email received in mentixra@gmail.com
- [ ] All courses display correctly
- [ ] All testimonials show properly
- [ ] Mobile version looks good
- [ ] Deployed to live URL
- [ ] Link works for visitors

---

## Support Resources

- **EmailJS Setup Help**: https://www.emailjs.com/docs/
- **React Questions**: https://react.dev
- **Vite Questions**: https://vitejs.dev
- **Deployment Help**: See platform docs

---

## Keep This For Later

1. **Your Credentials** (Save securely):
   - EmailJS Public Key: _______________
   - EmailJS Service ID: _______________
   - EmailJS Template ID: _______________
   - Live Website URL: _______________

2. **Important Links**:
   - EmailJS Dashboard: https://www.emailjs.com/
   - Your GitHub Repo: _______________
   - Live Website: _______________

---

## 🎉 Ready?

1. Start with Step 1
2. Work through each step
3. Test thoroughly
4. Deploy with confidence!

**Your modern edutech platform is ready to launch!** 🚀

---

**Questions?** See SETUP_GUIDE.md for detailed instructions.

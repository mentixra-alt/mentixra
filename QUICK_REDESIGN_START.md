# 🎨 Mentixra Redesigned - Quick Start

## What's New? (Summary)

✨ **Professional Redesign Completed:**
- ❌ Removed all course ratings
- ❌ Removed all course prices  
- 📄 **NEW**: Individual course detail pages (click "View Full Syllabus")
- 📝 **NEW**: Full syllabus display for each course
- 👥 **Simplified**: 3 premium testimonials only
- 🎯 **Improved**: Overall professional, premium look

---

## 🚀 Start Here (5 Steps)

### Step 1: Install Dependencies
```bash
cd /home/rohit/Desktop/mentixra/mentixra
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```
Open: `http://localhost:5173`

### Step 3: Test New Features
- ✅ Click any course card → "View Full Syllabus →"
- ✅ Browse complete course topics
- ✅ See learning outcomes
- ✅ Back button to return
- ✅ Wait 5 seconds → Modal popup

### Step 4: Setup EmailJS (Required)
1. Go to emailjs.com
2. Create account and verify email
3. Add Gmail service (mentixra@gmail.com)
4. Create email template
5. Update `src/components/Modal.tsx`:
   - Line 57: `emailjs.init('YOUR_PUBLIC_KEY')`
   - Line 64: `'YOUR_SERVICE_ID',`
   - Line 65: `'YOUR_TEMPLATE_ID',`

### Step 5: Deploy
```bash
npm run build
# Upload dist/ folder to Vercel, Netlify, or your host
```

---

## 📂 Important Files for You

### Edit Course Details:
**File**: `src/data/coursesData.ts`
```javascript
{
  id: 1,
  name: 'Course Name',
  instructor: 'Instructor Name',
  duration: '12 Weeks',
  students: 2450,
  description: 'Course description',
  featured: true/false,
  syllabus: ['Topic 1', 'Topic 2', ...],
  learningOutcomes: ['Outcome 1', ...],
}
```

### Edit Testimonials:
**File**: `src/components/Testimonials.tsx`
```javascript
const testimonials = [
  {
    name: 'Student Name',
    role: 'Job Title',
    location: 'City',
    course: 'Course Name',
    image: '👨‍💼',
    text: 'Success story...',
  },
  // Only 3 testimonials total
]
```

### Update Contact Info:
- `src/components/Header.tsx` - Phone link
- `src/components/Contact.tsx` - Contact section
- `src/components/Footer.tsx` - Footer links

Replace: `9361731463` and `mentixra@gmail.com`

---

## 🎯 What Changed

### Course Cards (Homepage)
✅ Clean, professional design
✅ Shows: Name, Instructor, Duration, Student count, Description
✅ Links to full course page
❌ NO ratings
❌ NO prices
❌ NO "Enroll Now" button (use contact page instead)

### NEW: Course Detail Pages
When user clicks course:
✅ Full course information
✅ Complete 12-16 topic syllabus
✅ Learning outcomes
✅ Course details (format, requirements)
✅ Professional sidebar with contact
✅ "Back to Courses" button

### Testimonials
✅ Only 3 high-impact stories
✅ White cards (easier to read)
✅ Professional job titles with company names
✅ Larger avatars
❌ NO star ratings

---

## 🛠️ Customization Tips

### Change Colors
Edit `src/index.css`:
```css
:root {
  --primary: #1a237e;      /* Dark blue */
  --secondary: #ff9800;    /* Orange */
}
```

### Add More Courses
Add to `coursesData` array in `src/data/coursesData.ts`
- Will automatically appear on homepage
- Automatically get a detail page
- Automatically get routing

### Update Testimonials
Edit `src/components/Testimonials.tsx`
- Keep to 3 only (looks better)
- Use real student names/stories
- Include company names in roles
- Use appropriate emojis for avatars

---

## 📋 Checklist Before Launch

- [ ] Tested npm run dev locally
- [ ] Clicked on courses and viewed detail pages
- [ ] Verified modal appears after 5 seconds
- [ ] Setup EmailJS account
- [ ] Updated EmailJS credentials in Modal.tsx
- [ ] Added your logo to src/assets/mentixra-logo.svg
- [ ] Updated all courses with correct info
- [ ] Updated contact phone number (9361731463)
- [ ] Updated contact email (mentixra@gmail.com)
- [ ] Updated 3 testimonials with real stories
- [ ] Tested email form (sent test email to yourself)
- [ ] Built project: npm run build
- [ ] Deployed to Vercel/Netlify
- [ ] Tested live website

---

## 🧪 Testing the Website

### Test on Homepage:
- [ ] Scroll through all courses
- [ ] Verify course cards look professional
- [ ] Confirm NO prices shown
- [ ] Confirm NO ratings shown
- [ ] Click "View Full Syllabus →" on a course

### Test Course Detail Page:
- [ ] All topics display correctly
- [ ] Learning outcomes show with checkmarks
- [ ] Course details grid displays properly
- [ ] Sidebar content is visible
- [ ] "Back to All Courses" button works
- [ ] "Enroll Now" scrolls to contact section

### Test Testimonials:
- [ ] Only 3 cards visible
- [ ] White background (not dark)
- [ ] All text readable
- [ ] Names and roles display correctly
- [ ] Professional formatting

### Test Modal:
- [ ] Appears after 5 seconds
- [ ] All form fields present
- [ ] Can submit form
- [ ] Receives email in mentixra@gmail.com
- [ ] Close button works

---

## 📱 Mobile Testing

Make sure to test on mobile:
- [ ] Course cards responsive
- [ ] Course detail page readable
- [ ] Modal fits on screen
- [ ] Form fields are touch-friendly
- [ ] Navigation works smoothly
- [ ] Images load properly

---

## 🆘 Troubleshooting

### Modal Not Appearing?
- Check browser console (F12)
- Verify Modal.tsx is imported in App.tsx
- Check CSS file is loading
- Try hard refresh (Ctrl+Shift+R)

### Courses Not Showing?
- Verify coursesData.ts exports correctly
- Check Courses.tsx imports coursesData
- Look for errors in browser console

### Course Detail Page Not Loading?
- Verify course ID in URL matches coursesData
- Check CourseDetail.tsx is imported
- Verify React Router is set up correctly

### Emails Not Sending?
- Verify EmailJS credentials are correct
- Check Gmail is connected in EmailJS
- Verify template ID matches
- Check service ID matches
- Look for errors in browser console

---

## 📧 EmailJS Setup Reminder

Create template in EmailJS with these variables:
```
{{student_name}}
{{student_email}}
{{student_phone}}
{{selected_course}}
```

This matches what Modal.tsx sends!

---

## 🎉 You're Ready!

Your professional, premium edutech website is ready:
1. Run locally and test
2. Setup EmailJS
3. Deploy to Vercel or Netlify
4. Share with students!

**Key Features**:
✅ Professional design
✅ Individual course pages
✅ Full syllabus display
✅ No clutter (no ratings/prices)
✅ 3 impactful testimonials
✅ Student inquiry capture
✅ Email integration
✅ Responsive on all devices

Good luck with Mentixra! 🚀📚

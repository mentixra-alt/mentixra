# Mentixra EduTech Website - Setup Guide

## 🎉 Welcome to Your Modern Edutech Website!

Your website is now ready with all the features you requested. Follow these steps to complete the setup and launch your platform.

---

## 1. EmailJS Setup (Required for Student Registration Form)

The modal popup that appears after 5 seconds captures student details and sends them via email.

### Steps:
1. **Create an EmailJS Account**
   - Go to [emailjs.com](https://www.emailjs.com/)
   - Sign up for a free account
   - Verify your email

2. **Get Your Credentials**
   - Go to Dashboard → Account Settings
   - Copy your **Public Key**
   - Create an Email Service:
     - Dashboard → Email Services → Add Service
     - Select "Gmail" (or your preferred email provider)
     - Connect your Gmail account (mentixra@gmail.com)
     - Save and note the **Service ID**

3. **Create Email Template**
   - Dashboard → Email Templates → Create New Template
   - Use this template:
     ```
     Subject: New Student Registration - {{student_name}}
     
     New student inquiry from {{student_name}}
     
     Name: {{student_name}}
     Email: {{student_email}}
     Phone: {{student_phone}}
     Interested Course: {{selected_course}}
     
     Please follow up with this student as soon as possible.
     
     Best regards,
     Mentixra
     ```
   - Save the template and note the **Template ID**

4. **Update Code**
   - Open `src/components/Modal.tsx`
   - Replace these placeholders:
     ```javascript
     emailjs.init('YOUR_PUBLIC_KEY') // Line ~70
     'YOUR_SERVICE_ID',  // Line ~78
     'YOUR_TEMPLATE_ID', // Line ~79
     ```
   - With your actual credentials from EmailJS

### Test the Email Form:
```bash
npm run dev
```
- Wait 5 seconds on the page
- Modal should appear
- Fill in the form and submit
- Check mentixra@gmail.com for the received email

---

## 2. Replace the Logo

### Your Logo:
1. **Add Your Logo File**
   - Save your Mentixra logo as SVG or PNG
   - Place it in `src/assets/` folder
   - Name it `mentixra-logo.svg` (or .png)

2. **Update Header Component**
   - Open `src/components/Header.tsx`
   - Change this line:
     ```javascript
     import mentixraLogo from '../assets/mentixra-logo.svg'
     ```
   - To match your logo file name if different

---

## 3. Customize Course Content

### Edit Courses:
1. Open `src/components/Courses.tsx`
2. Modify the `coursesData` array with your actual courses
3. Update fields:
   - `name`: Course name
   - `instructor`: Instructor name
   - `duration`: Course duration
   - `price`: Course price
   - `description`: Course description
   - `syllabus`: Array of course topics
   - `learningOutcomes`: What students will learn
   - `featured`: Set to `true` for highlighted courses

### Example:
```javascript
{
  id: 1,
  name: 'Your Course Name',
  instructor: 'Instructor Name',
  duration: '8 Weeks',
  rating: 4.9,
  students: 5000,
  price: '₹9,999',
  description: 'Course description here',
  featured: true,
  syllabus: ['Topic 1', 'Topic 2', ...],
  learningOutcomes: ['Outcome 1', 'Outcome 2', ...]
}
```

---

## 4. Customize Testimonials

### Add Student Reviews:
1. Open `src/components/Testimonials.tsx`
2. Modify the `testimonials` array
3. Add testimonials with:
   - `name`: Student name
   - `role`: Job/role after course
   - `location`: City name (Tamil Nadu relevant)
   - `course`: Which course they took
   - `rating`: Rating (1-5)
   - `image`: Emoji representing the student
   - `text`: Their testimonial text

### Example:
```javascript
{
  name: 'Student Name',
  role: 'Job Title',
  location: 'Chennai',
  course: 'Course Name',
  rating: 5,
  image: '👨‍💼',
  text: 'Their success story here...'
}
```

---

## 5. Update Contact Information

Update in three places:

### Header Component (`src/components/Header.tsx`):
```javascript
<a href="tel:9361731463" className="cta-button">
  Call Now
</a>
```

### Contact Component (`src/components/Contact.tsx`):
- Phone: `9361731463`
- Email: `mentixra@gmail.com`

### Footer Component (`src/components/Footer.tsx`):
- All contact links and social media

---

## 6. Features Implemented

✅ **Hero Section** - Animated with modern design
✅ **Course Catalog** - 10+ courses with syllabus
✅ **Featured Courses** - Highlighted important courses
✅ **Student Testimonials** - With ratings and Tamil Nadu names
✅ **Contact Section** - Phone and email information
✅ **Modal Popup** - Appears after 5 seconds
✅ **Student Registration Form** - Captures details via email
✅ **Email Integration** - EmailJS for backend communication
✅ **Modern Animations** - Smooth transitions throughout
✅ **Responsive Design** - Works on mobile, tablet, desktop
✅ **Star Ratings** - Visual rating system
✅ **Search Filters** - Filter courses by featured/all

---

## 7. Running the Development Server

```bash
cd mentixra
npm install
npm run dev
```

Your website will be available at `http://localhost:5173`

---

## 8. Building for Production

```bash
npm run build
```

This creates optimized files in the `dist/` folder ready for deployment.

---

## 9. Deployment Options

### Recommended Platforms:
1. **Vercel** (Recommended for React apps)
   - Push to GitHub
   - Connect to Vercel
   - Auto-deploys on push

2. **Netlify**
   - Drag & drop the `dist` folder
   - Or connect GitHub repo

3. **AWS Amplify**
   - Easy React app hosting
   - Good for India region

4. **Render.com**
   - Free tier available
   - Good performance

---

## 10. Customization Tips

### Change Colors:
- Edit `src/index.css` for global colors
- Update primary color: `#1a237e` (dark blue)
- Update secondary color: `#ff9800` (orange)

### Change Fonts:
- Modify font import in `src/index.css`
- Currently using system fonts (very fast)

### Add More Sections:
- Create new component in `src/components/`
- Import in `src/App.tsx`
- Add corresponding CSS in `src/styles/`

### Animations:
- Modify keyframes in CSS files
- Add `animation:` classes to elements

---

## 11. Important Files Location

```
mentixra/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Courses.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── Modal.tsx
│   ├── styles/
│   │   ├── Header.css
│   │   ├── Hero.css
│   │   ├── Courses.css
│   │   ├── Testimonials.css
│   │   ├── Contact.css
│   │   ├── Modal.css
│   │   └── Footer.css
│   ├── assets/
│   │   └── mentixra-logo.svg
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── package.json
└── SETUP_GUIDE.md (this file)
```

---

## 12. Troubleshooting

### Modal Not Appearing?
- Check browser console for errors
- Ensure JavaScript is enabled
- Check if modal CSS is loaded

### Emails Not Sending?
- Verify EmailJS credentials are correct
- Check if Public Key is set properly
- Verify Gmail is connected in EmailJS
- Check spam folder

### Styles Not Loading?
- Clear browser cache
- Restart dev server: `npm run dev`
- Check CSS file paths are correct

### Course Data Not Showing?
- Verify course data structure matches interface
- Check browser console for errors
- Ensure all required fields are filled

---

## 13. SEO Optimization

To improve search rankings:

1. **Update Meta Tags** in `index.html`:
   ```html
   <meta name="description" content="Your description">
   <meta name="keywords" content="online courses, edutech, Tamil Nadu">
   ```

2. **Add Robots.txt**:
   Create `public/robots.txt`:
   ```
   User-agent: *
   Allow: /
   ```

3. **Create Sitemap**:
   Create `public/sitemap.xml` with your pages

---

## 14. Next Steps

1. ✅ Set up EmailJS
2. ✅ Add your logo
3. ✅ Customize courses
4. ✅ Add testimonials
5. ✅ Update contact info
6. ✅ Test everything locally
7. ✅ Deploy to production
8. ✅ Share with students
9. ✅ Monitor for feedback

---

## 15. Support & Documentation

- **Vite Docs**: https://vite.dev
- **React Docs**: https://react.dev
- **EmailJS Docs**: https://www.emailjs.com/docs
- **Mentixra Email**: mentixra@gmail.com
- **Phone**: 9361731463

---

## 🚀 You're All Set!

Your modern, animated edutech website is ready. Now customize it with your content and launch it to reach thousands of students!

Good luck with Mentixra! 🎓

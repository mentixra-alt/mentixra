# EmailJS Configuration Guide - Complete Setup

## 📋 Overview
Your Mentixra project is now configured to send emails via EmailJS. All student inquiries and enrollments will be sent to **mentixra@gmail.com**.

---

## 🔑 Step 1: Get Your EmailJS Credentials

### Get Public Key:
1. Go to [emailjs.com](https://emailjs.com)
2. **Sign up/Login** to your account
3. Click **Account** in the sidebar
4. Under **API Keys**, copy your **Public Key**
   - Example: `abc123def456xyz789`

### Get Service ID:
1. Go to **Email Services** in sidebar
2. Click on your email service (or create one)
3. Copy the **Service ID**
   - Example: `service_abc123xyz`

### Get Template ID:
1. Go to **Email Templates** in sidebar
2. Click **Create New Template**
3. Fill in:
   - **Template Name:** `student_inquiry_template`
   - **Subject:** `New Student Inquiry - {{student_name}} for {{selected_course}}`
4. **Copy the HTML template** (provided below)
5. Paste it in the template editor
6. Click **Save**
7. Copy the **Template ID**
   - Example: `template_abc123xyz`

---

## 📧 Email Template to Create in EmailJS

**Template Name:** `student_inquiry_template`

**Subject Line:**
```
New Student Inquiry - {{student_name}} for {{selected_course}}
```

**HTML Content:**
```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5f5; margin: 0; padding: 20px; }
        .email-container { max-width: 650px; background-color: #ffffff; margin: 0 auto; padding: 40px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #1a237e 0%, #ff9800 100%); color: white; padding: 20px; border-radius: 8px; text-align: center; margin-bottom: 30px; }
        .header h1 { margin: 0; font-size: 22px; }
        .greeting { font-size: 16px; color: #333; margin-bottom: 20px; line-height: 1.6; }
        .content-section { margin: 30px 0; color: #555; line-height: 1.8; font-size: 15px; }
        .section-title { font-weight: 600; color: #1a237e; font-size: 16px; margin-top: 25px; margin-bottom: 12px; background-color: #f9f9f9; padding: 10px; border-radius: 5px; }
        .detail-item { margin: 12px 0; padding: 10px 0; border-bottom: 1px solid #eee; }
        .detail-label { font-weight: 600; color: #1a237e; display: inline-block; width: 140px; }
        .detail-value { color: #555; }
        .action-box { background-color: #e3f2fd; padding: 15px; border-radius: 5px; border-left: 4px solid #ff9800; margin: 20px 0; }
        .action-buttons { margin-top: 20px; text-align: center; }
        .action-btn { display: inline-block; background-color: #ff9800; color: white; padding: 10px 25px; text-decoration: none; border-radius: 5px; margin: 0 10px; font-size: 14px; }
        .footer { margin-top: 40px; padding-top: 20px; border-top: 2px solid #f0f0f0; font-size: 13px; color: #999; text-align: center; }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <h1>📬 New Student Inquiry</h1>
        </div>

        <div class="greeting">
            <p>Hello Mentixra Team,</p>
        </div>

        <div class="content-section">
            <p>A new student has shown interest in your courses! Here are their details:</p>
        </div>

        <div class="section-title">Student Information:</div>
        <div class="detail-item">
            <span class="detail-label">Name:</span>
            <span class="detail-value">{{student_name}}</span>
        </div>
        <div class="detail-item">
            <span class="detail-label">Email:</span>
            <span class="detail-value"><a href="mailto:{{student_email}}">{{student_email}}</a></span>
        </div>
        <div class="detail-item">
            <span class="detail-label">Phone:</span>
            <span class="detail-value"><a href="tel:{{student_phone}}">{{student_phone}}</a></span>
        </div>
        <div class="detail-item">
            <span class="detail-label">Interested Course:</span>
            <span class="detail-value">{{selected_course}}</span>
        </div>

        <div class="action-box">
            <strong>⚡ Next Steps:</strong>
            <p>Contact this student within 24 hours to follow up on their interest.</p>
        </div>

        <div class="action-buttons">
            <a href="mailto:{{student_email}}" class="action-btn">Reply via Email</a>
            <a href="tel:{{student_phone}}" class="action-btn">Call Student</a>
        </div>

        <div class="footer">
            <p>© 2024 Mentixra EduTech</p>
        </div>
    </div>
</body>
</html>
```

---

## 📝 Step 2: Create `.env.local` File

Create a new file named `.env.local` in your project root (same folder as `package.json`):

```
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=student_inquiry_template
VITE_EMAILJS_RECIPIENT_EMAIL=mentixra@gmail.com
```

**Example with real values:**
```
VITE_EMAILJS_PUBLIC_KEY=abc123def456xyz789
VITE_EMAILJS_SERVICE_ID=service_abc123xyz
VITE_EMAILJS_TEMPLATE_ID=student_inquiry_template
VITE_EMAILJS_RECIPIENT_EMAIL=mentixra@gmail.com
```

### Important Notes:
- Never commit `.env.local` to git (add to `.gitignore`)
- Keep your Public Key and Service ID secret
- If exposed, regenerate them in EmailJS dashboard

---

## ✅ Step 3: Code is Already Updated!

Your code has been updated to use environment variables:

### Modal.tsx
- ✅ Uses `VITE_EMAILJS_PUBLIC_KEY` from `.env.local`
- ✅ Uses `VITE_EMAILJS_SERVICE_ID` from `.env.local`
- ✅ Uses `VITE_EMAILJS_TEMPLATE_ID` from `.env.local`

### Enrollment.tsx
- ✅ Uses same environment variables
- ✅ Sends to same template

**No more hardcoded credentials! 🎉**

---

## 🧪 Step 4: Test Your Setup

1. **Start dev server:**
   ```bash
   npm run dev
   ```

2. **Test Modal Form:**
   - Go to http://localhost:5173
   - Wait 5 seconds for modal to appear
   - Fill in: Name, Email, Phone, Course
   - Click "Get Free Course Details"
   - You should see: "✓ Thank you! We will contact you soon."

3. **Check mentixra@gmail.com:**
   - Open Gmail
   - Look for email with subject: "New Student Inquiry - [Name] for [Course]"
   - Check that all details are displayed correctly

4. **Test Enrollment Page:**
   - Go to http://localhost:5173/enroll
   - Fill the form
   - Submit
   - Check mentixra@gmail.com for the email

---

## 🔧 Troubleshooting

### Email not sending?
**Check:**
1. `.env.local` file exists in project root
2. All 4 environment variables are set
3. `npm run dev` has been restarted after creating `.env.local`
4. Template ID matches the one you created in EmailJS
5. Service ID is correct

### Check Console Errors:
1. Open browser DevTools (F12)
2. Go to **Console** tab
3. Look for error messages
4. Common errors:
   - "EmailJS credentials not configured" → Missing `.env.local`
   - "Invalid Service ID" → Wrong Service ID in `.env.local`
   - "Invalid Template ID" → Wrong Template ID in `.env.local`

### Test EmailJS Credentials:
Go to EmailJS dashboard → **Email Services** → Test the connection

---

## 📊 Email Variables

The template uses these variables (auto-filled from forms):

| Variable | From | Example |
|----------|------|---------|
| `{{student_name}}` | Modal/Enrollment form | "John Doe" |
| `{{student_email}}` | Form email field | "john@example.com" |
| `{{student_phone}}` | Form phone field | "9361731463" |
| `{{selected_course}}` | Form course dropdown | "Full Stack Web Development" |

---

## 🎯 What Happens When Someone Submits?

1. **Student fills form** (Modal or Enrollment page)
2. **Clicks submit button**
3. **EmailJS sends email to mentixra@gmail.com** with:
   - Student's name, email, phone
   - Course they're interested in
   - Formatted HTML email
4. **Mentixra team receives email** with all details
5. **Mentixra can reply directly** to student's email

---

## 🚀 Next Steps

1. ✅ Create `.env.local` with your credentials
2. ✅ Create template in EmailJS
3. ✅ Restart dev server: `npm run dev`
4. ✅ Test the forms
5. ✅ Check mentixra@gmail.com for emails

---

## 💡 Tips

- **Keep `.env.local` private** - never share these credentials
- **Test before deployment** - make sure emails arrive
- **Monitor emails** - respond to students within 24 hours
- **Custom reply emails** - you can reply directly from Gmail

---

## 📞 Support

- **EmailJS Docs:** https://www.emailjs.com/docs/
- **Tutorial:** https://www.emailjs.com/docs/setup/
- **Dashboard:** https://dashboard.emailjs.com/

---

**Your email system is ready! 🎉**

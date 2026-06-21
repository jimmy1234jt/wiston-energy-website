# Wiston Energy Ltd Website - Formspree Ready

Upload all files inside this folder to your cPanel `public_html` folder.

## Contact form setup

The website now uses Formspree, not PHP mail. This is safer and avoids cPanel mail() delivery problems.

1. Create a Formspree form.
2. Use `info@wistonenergy.com` as the receiving email.
3. Formspree will give you an endpoint like `https://formspree.io/f/abcxyz`.
4. Open `contact.html`.
5. Replace `https://formspree.io/f/YOUR_FORM_ID` with your real Formspree endpoint.
6. Upload the files to cPanel.
7. Submit one test message. Formspree may ask you to verify the receiving email first.

## Files

- `index.html` - Home page
- `about.html` - About page
- `services.html` - Services page
- `projects.html` - Projects page
- `sustainability.html` - Sustainability page
- `careers.html` - Careers page
- `contact.html` - Contact page connected to Formspree
- `privacy.html` - Privacy policy
- `styles.css` - Website styles
- `script.js` - Menu and small UI scripts
- `images/logo.png` - Company logo

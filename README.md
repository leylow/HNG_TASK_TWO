# Profile Portfolio

A responsive, accessible portfolio website built with vanilla HTML, CSS, and JavaScript. Features a profile card, contact form with validation, and an about me page.

## 📁 Project Structure

\`\`\`
├── index.html          # Profile card page (home)
├── contact.html        # Contact form page
├── about.html          # About me page
├── styles.css          # Shared styles for all pages
├── script.js           # Shared JavaScript functionality
└── README.md           # This file
\`\`\`

## 🎯 Features

### Profile Page
- Real-time millisecond counter display
- Professional profile information with avatar
- Bio, hobbies, and dislikes sections
- Social media links
- Navigation to other pages
- Responsive design

### Contact Page
- Fully functional contact form with validation
- Real-time error clearing as users type
- Field validation:
  - Name: Required
  - Email: Required and must be valid email format
  - Subject: Required
  - Message: Required and minimum 10 characters
- Success message after valid submission
- Accessible form with proper labels and error associations
- Navigation to other pages

### About Me Page
- Professional bio section
- Four program goals
- Four areas of low confidence (honest self-assessment)
- Motivational note to future self
- Three extra thoughts on collaboration and accessibility
- Navigation to other pages

## ♿ Accessibility Features

- **Semantic HTML**: Uses proper semantic elements (main, section, article, nav, figure, etc.)
- **ARIA Attributes**: Includes aria-describedby for form error associations and aria-label where needed
- **Keyboard Navigation**: All interactive elements are keyboard accessible with visible focus states
- **Form Labels**: All form inputs have associated labels with proper htmlFor attributes
- **Color Contrast**: Meets WCAG AA standards for text and background contrast
- **Screen Reader Support**: Proper heading hierarchy and descriptive text for all content
- **Data Attributes**: All elements include data-testid attributes for testing

## 🚀 How to Use

1. **Open in Browser**: Simply open `index.html` in any modern web browser
2. **Navigate**: Use the navigation buttons to move between Profile, Contact, and About pages
3. **Contact Form**: Fill out the form with valid information and submit
4. **View Profile**: Check the real-time millisecond counter on the profile page

## 🎨 Design

- **Color Scheme**: Blue gradient header with white content cards
- **Typography**: Clean, readable fonts with proper hierarchy
- **Responsive**: Mobile-first design that works on all screen sizes
- **Animations**: Smooth transitions and hover effects

## 🔧 Customization

### Update Profile Information
Edit the profile section in `index.html`:
- Change name, bio, hobbies, and dislikes
- Update social media links
- Replace avatar image URL

### Modify Styling
Edit `styles.css` to customize:
- Colors and gradients
- Fonts and typography
- Spacing and layout
- Responsive breakpoints

### Add Functionality
Edit `script.js` to add:
- Form submission handling
- Additional validation rules
- Page navigation logic
- Time display updates

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🧪 Testing

All interactive elements include `data-testid` attributes for easy testing:
- `profile-card`: Main profile container
- `time-display`: Real-time millisecond counter
- `contact-form`: Contact form container
- `form-input-*`: Individual form inputs
- `form-error-*`: Error message containers
- `submit-button`: Form submit button
- `success-message`: Success notification

## 📝 Notes

- The contact form validation prevents submission of invalid data
- Error messages clear automatically as users correct their input
- All pages maintain consistent styling and navigation
- The project uses no external dependencies - pure vanilla HTML, CSS, and JavaScript
- Fully responsive and works on mobile, tablet, and desktop devices

## 📄 License

Feel free to use and modify this portfolio for your personal use.

# Trent Digital Labs — updated website

This package updates the existing multi-page static website. It retains the existing `CNAME`, logo asset, navy/electric-blue styling, page structure and GitHub Pages approach.

## Pages
- `index.html` — Home
- `about.html` — About Us
- `services.html` — Services, including booking systems and maintenance
- `portfolio.html` — Previous work and interactive demonstrations
- `pricing.html` — Pricing approach
- `contact.html` — Enquiry form (opens the visitor's email application)
- `faqs.html` — FAQs

## Portfolio content and accuracy
- Evan's Smart Fix is presented as a previous client project, with the existing live link retained.
- Trent Digital Labs is identified as its own website project.
- Booking, e-commerce and fictional local-business examples are explicitly labelled as demonstrations.
- The booking and shop interactions run in the browser only. They do not store customer information, create live bookings, connect to Google Calendar, submit orders or process payments.
- No testimonials, client outcomes or unverified commercial claims have been added.

## Technical notes
- Static HTML, CSS and JavaScript; no new backend dependency.
- The existing contact form prepares a `mailto:` email. Visitors must send the email themselves; submissions are not stored by the website.
- Google Calendar and payment gateway connections are described as possible project integrations, not active integrations in the demonstration.
- GitHub Pages does not run server-side application code or provide a database. A production booking system or e-commerce checkout may require an appropriate third-party service or backend.
- No SEO service is advertised.
- Pricing remains based on a tailored quote; no unconfirmed prices have been added.

## Deploy to the existing GitHub Pages site
1. Keep the backup copy included in this package before making changes.
2. Extract `trent-digital-labs-main` and review the files.
3. Upload the contents of that folder to the root of the **existing** GitHub repository, preserving the `assets` folder and `CNAME` file.
4. Commit the update to the branch and folder currently configured for GitHub Pages.
5. Do not create a new repository, change the domain, or replace DNS settings as part of this update.
6. After GitHub Pages publishes, test the homepage, all navigation links, the portfolio filters, booking preview, shop basket and contact email workflow on desktop and mobile.

## Before sharing with prospective clients
- Confirm you have permission to showcase the Evan's Smart Fix project and its screenshots/content. The existing live link is retained from the supplied source.
- Check that the linked live client site and named technologies still accurately reflect the deployed project.
- Review your service scope and terms before agreeing a client project.

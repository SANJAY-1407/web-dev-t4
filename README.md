# MarketAuto — Marketing Automation System

**Project ID:** WD-CRM-005  
**Company:** Data Alcott Systems  
**Sample Organization:** SouthStar Digital Marketing Solutions (Coimbatore, Tamil Nadu, India)  
**Tagline:** *"Automate Your Marketing. Accelerate Your Growth."*

## Overview
MarketAuto is a modern, responsive, frontend-only SaaS Marketing Automation System built with HTML5, CSS3, ES6 JavaScript, Chart.js, Font Awesome, and browser `LocalStorage` persistence.

## Demo Credentials (Demonstration-Only)
> **Note:** Authentication is simulated in the browser using `LocalStorage` and is not production-secure.

| Role | Email | Password |
| :--- | :--- | :--- |
| Administrator | `admin@marketauto.com` | `admin123` |
| Marketing Manager | `priya@marketauto.com` | `priya123` |
| Campaign Executive | `aravind@marketauto.com` | `aravind123` |

## Implemented Modules
1. **Dashboard**: 8 live KPI cards (including ₹ Revenue & ROI), 4 Chart.js visualizations, date filters (`Today`, `This Week`, `This Month`, `This Year`), recent/upcoming campaigns, activity feed, and subscriber overview.
2. **Campaign Management & A/B Testing Lab**: Full CRUD, search/filter/sort, campaign duplication, simulated email launch (automatically excluding unsubscribed contacts), and A/B subject testing.
3. **Email Templates**: Category filters, HTML editor, live responsive email preview modal, and simulated test email sending.
4. **Subscriber Management**: South Indian CRM dataset, consent tracking, CSV import/export, bulk selection & bulk delete.
5. **Campaign Analytics**: Campaign-level & aggregate funnel, open rate, click rate, bounce rate, and conversion rate calculations with Chart.js.
6. **Automation Workflows**: Visual flowchart builder with Trigger, Delay, Condition, Email Action, and End nodes + execution simulator.
7. **Landing Page Builder**: Create, edit, publish/unpublish, and preview landing pages with live simulated lead capture.
8. **Reports & ROI Calculator**: 6 report types, CSV export, print/PDF support, and Indian Rupee (₹) ROI calculator.
9. **User Management**: Role-based access, team directory, activate/deactivate, and profile viewer.
10. **Bonus Features**: Dark Mode toggle, Global Search, Notification Center, Toast notifications, and Confirmation dialogs.

## Project Structure
```text
MarketAuto/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   ├── pongal-banner.svg
    │   ├── summer-banner.svg
    │   ├── product-banner.svg
    │   └── newsletter-banner.svg
    └── icons/
        └── logo.svg
```

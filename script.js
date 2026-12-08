/**
 * MarketAuto — Marketing Automation System (WD-CRM-005)
 * Company: Data Alcott Systems | Client Demo: SouthStar Digital Marketing Solutions, Coimbatore
 * Pure Frontend ES6 + LocalStorage + Chart.js
 */

(() => {
  'use strict';

  const STORAGE_KEY = 'marketauto_state_v1';
  const SESSION_KEY = 'marketauto_session_v1';

  // ==================== INITIAL SEED DATA (SOUTH INDIAN) ====================
  function getSeedState() {
    return {
      darkMode: false,
      baseline: {
        totalCampaignsOffset: 38,   // 38 historical + 10 active list = 48
        activeCampaignsOffset: 9,
        totalSubscribersOffset: 15235, // 15235 historical + 15 sample rows = 15,250
        emailsSent: 45800,
        conversions: 1250,
        revenue: 850000,
        marketingCost: 175000
      },
      users: [
        { id: 'USR-001', name: 'Karthik Raj', email: 'admin@marketauto.com', password: 'admin123', phone: '+91 98422 11001', role: 'Administrator', title: 'Administrator', location: 'Coimbatore, TN', status: 'Active' },
        { id: 'USR-002', name: 'Priya Lakshmi', email: 'priya@marketauto.com', password: 'priya123', phone: '+91 98422 11002', role: 'Marketing Manager', title: 'Marketing Manager', location: 'Coimbatore, TN', status: 'Active' },
        { id: 'USR-003', name: 'Aravind Kumar', email: 'aravind@marketauto.com', password: 'aravind123', phone: '+91 98422 11003', role: 'Campaign Executive', title: 'Campaign Specialist', location: 'Chennai, TN', status: 'Active' },
        { id: 'USR-004', name: 'Divya Srinivasan', email: 'divya@southstardigital.in', password: 'divya123', phone: '+91 98422 11004', role: 'Campaign Executive', title: 'Email Marketing Executive', location: 'Coimbatore, TN', status: 'Active' },
        { id: 'USR-005', name: 'Vignesh Raj', email: 'vignesh@southstardigital.in', password: 'vignesh123', phone: '+91 98422 11005', role: 'Analyst', title: 'Data Analyst', location: 'Madurai, TN', status: 'Active' },
        { id: 'USR-006', name: 'Harini Priya', email: 'harini@southstardigital.in', password: 'harini123', phone: '+91 98422 11006', role: 'Campaign Executive', title: 'Content Creator', location: 'Salem, TN', status: 'Active' },
        { id: 'USR-007', name: 'Santhosh Kumar', email: 'santhosh@southstardigital.in', password: 'santhosh123', phone: '+91 98422 11007', role: 'Campaign Executive', title: 'Marketing Executive', location: 'Erode, TN', status: 'Active' },
        { id: 'USR-008', name: 'Nithya Lakshmi', email: 'nithya@southstardigital.in', password: 'nithya123', phone: '+91 98422 11008', role: 'Marketing Manager', title: 'Campaign Coordinator', location: 'Tiruchirappalli, TN', status: 'Active' }
      ],
      subscribers: [
        { id: 'SUB-1001', name: 'Suresh Kumar', email: 'suresh.kumar@kovaimart.in', phone: '+91 98430 45101', location: 'Coimbatore', joined: '2026-01-05', segment: 'Premium Customers', status: 'Subscribed', consent: true },
        { id: 'SUB-1002', name: 'Meenakshi Devi', email: 'meenakshi.d@chennaicrafts.in', phone: '+91 98401 22310', location: 'Chennai', joined: '2026-01-11', segment: 'Festival Shoppers', status: 'Subscribed', consent: true },
        { id: 'SUB-1003', name: 'Santhosh Raj', email: 'santhosh.raj@salemtextiles.in', phone: '+91 97890 33412', location: 'Salem', joined: '2026-01-18', segment: 'Regular Customers', status: 'Subscribed', consent: true },
        { id: 'SUB-1004', name: 'Kavitha Murugan', email: 'kavitha.m@maduraisilks.in', phone: '+91 99440 55120', location: 'Madurai', joined: '2026-02-02', segment: 'Premium Customers', status: 'Subscribed', consent: true },
        { id: 'SUB-1005', name: 'Praveen Kumar', email: 'praveen.k@erodeagro.in', phone: '+91 98650 77821', location: 'Erode', joined: '2026-02-14', segment: 'New Customers', status: 'Subscribed', consent: true },
        { id: 'SUB-1006', name: 'Abinaya S', email: 'abinaya.s@trichytech.in', phone: '+91 94431 88201', location: 'Tiruchirappalli', joined: '2026-02-20', segment: 'Interested Customers', status: 'Subscribed', consent: true },
        { id: 'SUB-1007', name: 'Dinesh Kumar', email: 'dinesh.k@bengalurusaas.in', phone: '+91 99001 44509', location: 'Bengaluru', joined: '2026-03-03', segment: 'Premium Customers', status: 'Subscribed', consent: true },
        { id: 'SUB-1008', name: 'Keerthana M', email: 'keerthana.m@kochispices.in', phone: '+91 98470 66318', location: 'Kochi', joined: '2026-03-09', segment: 'Festival Shoppers', status: 'Subscribed', consent: true },
        { id: 'SUB-1009', name: 'Ramesh Babu', email: 'ramesh.babu@tiruppurknits.in', phone: '+91 98421 90876', location: 'Tiruppur', joined: '2026-03-19', segment: 'Regular Customers', status: 'Subscribed', consent: true },
        { id: 'SUB-1010', name: 'Anitha Devi', email: 'anitha.devi@mylaporestudio.in', phone: '+91 98409 12345', location: 'Chennai', joined: '2026-04-04', segment: 'Inactive Customers', status: 'Unsubscribed', consent: false },
        { id: 'SUB-1011', name: 'Balaji Krishnan', email: 'balaji.k@rsindustrial.in', phone: '+91 98940 54321', location: 'Coimbatore', joined: '2026-04-12', segment: 'Regular Customers', status: 'Subscribed', consent: true },
        { id: 'SUB-1012', name: 'Revathi Lakshmi', email: 'revathi.l@salemorganics.in', phone: '+91 97880 65432', location: 'Salem', joined: '2026-05-01', segment: 'Festival Shoppers', status: 'Pending', consent: true },
        { id: 'SUB-1013', name: 'Senthil Kumar', email: 'senthil.k@vaigaifoods.in', phone: '+91 99442 76543', location: 'Madurai', joined: '2026-05-15', segment: 'New Customers', status: 'Subscribed', consent: true },
        { id: 'SUB-1014', name: 'Deepa Srinivasan', email: 'deepa.s@erodehandlooms.in', phone: '+91 98652 87654', location: 'Erode', joined: '2026-06-08', segment: 'Interested Customers', status: 'Subscribed', consent: true },
        { id: 'SUB-1015', name: 'Naveen Raj', email: 'naveen.raj@guindycloud.in', phone: '+91 98405 98765', location: 'Chennai', joined: '2026-06-22', segment: 'Premium Customers', status: 'Subscribed', consent: true }
      ],
      campaigns: [
        { id: 'CMP-2026-01', name: 'Pongal Special Offers 2026', type: 'Festival Offer', subject: 'Celebrate Thai Pongal with 35% Off Growth Suites!', templateId: 'TPL-002', audience: 'Festival Shoppers', scheduledDate: '2026-01-14', scheduledTime: '09:00', status: 'Completed', createdBy: 'Priya Lakshmi', description: 'Harvest festival Mega Offer for Tamil Nadu SMEs.', metrics: { sent: 6200, delivered: 6050, opened: 2904, clicked: 1270, bounced: 150, unsubscribed: 28, conversions: 215, revenue: 165000 } },
        { id: 'CMP-2026-02', name: 'Tamil New Year Marketing Campaign', type: 'Festival Offer', subject: 'Puthandu Vazthukal! Fresh Marketing Tools Inside', templateId: 'TPL-003', audience: 'All Subscribed', scheduledDate: '2026-04-14', scheduledTime: '08:30', status: 'Completed', createdBy: 'Karthik Raj', description: 'Chithirai Puthandu special business automation bundle.', metrics: { sent: 5800, delivered: 5680, opened: 2612, clicked: 1136, bounced: 120, unsubscribed: 22, conversions: 192, revenue: 148000 } },
        { id: 'CMP-2026-03', name: 'Diwali Shopping Festival', type: 'Festival Offer', subject: 'Light Up Your Sales This Deepavali — Up to 40% Off', templateId: 'TPL-003', audience: 'Festival Shoppers', scheduledDate: '2026-10-20', scheduledTime: '10:00', status: 'Completed', createdBy: 'Priya Lakshmi', description: 'Deepavali festive retail & D2C outreach campaign.', metrics: { sent: 7400, delivered: 7240, opened: 3475, clicked: 1592, bounced: 160, unsubscribed: 31, conversions: 268, revenue: 210000 } },
        { id: 'CMP-2026-04', name: 'Summer Sale Campaign', type: 'Promotional', subject: 'Beat the Summer Heat with Flat 25% Savings', templateId: 'TPL-003', audience: 'Regular Customers', scheduledDate: '2026-05-10', scheduledTime: '11:00', status: 'Completed', createdBy: 'Aravind Kumar', description: 'Mid-year promotional discount for existing clients.', metrics: { sent: 4900, delivered: 4780, opened: 1960, clicked: 812, bounced: 120, unsubscribed: 19, conversions: 134, revenue: 96000 } },
        { id: 'CMP-2026-05', name: 'Independence Day Offers', type: 'Promotional', subject: 'Freedom to Scale: August 15 Special Plan', templateId: 'TPL-003', audience: 'Premium Customers', scheduledDate: '2026-08-15', scheduledTime: '09:00', status: 'Completed', createdBy: 'Divya Srinivasan', description: 'August 15 corporate outreach across South India.', metrics: { sent: 5100, delivered: 4990, opened: 2145, clicked: 948, bounced: 110, unsubscribed: 15, conversions: 148, revenue: 112000 } },
        { id: 'CMP-2026-06', name: 'New Product Launch', type: 'Product Launch', subject: 'Introducing MarketAuto AI Segmentation Engine', templateId: 'TPL-004', audience: 'Premium Customers', scheduledDate: '2026-12-12', scheduledTime: '10:30', status: 'In Progress', createdBy: 'Karthik Raj', description: 'Launch announcement for AI-powered audience scoring.', metrics: { sent: 4200, delivered: 4110, opened: 1767, clicked: 780, bounced: 90, unsubscribed: 12, conversions: 118, revenue: 64000 } },
        { id: 'CMP-2026-07', name: 'Customer Appreciation Campaign', type: 'Newsletter', subject: 'Nandri! Thank You for Growing with SouthStar', templateId: 'TPL-005', audience: 'Regular Customers', scheduledDate: '2026-12-10', scheduledTime: '14:00', status: 'In Progress', createdBy: 'Harini Priya', description: 'Loyalty thank-you note and referral bonus.', metrics: { sent: 3600, delivered: 3530, opened: 1588, clicked: 670, bounced: 70, unsubscribed: 8, conversions: 85, revenue: 32000 } },
        { id: 'CMP-2026-08', name: 'Weekend Special Discounts', type: 'Promotional', subject: '48-Hour Coimbatore & Chennai Flash Offer', templateId: 'TPL-003', audience: 'Interested Customers', scheduledDate: '2026-12-18', scheduledTime: '09:30', status: 'Scheduled', createdBy: 'Santhosh Kumar', description: 'Weekend flash deal for warm leads.', metrics: { sent: 0, delivered: 0, opened: 0, clicked: 0, bounced: 0, unsubscribed: 0, conversions: 0, revenue: 0 } },
        { id: 'CMP-2026-09', name: 'Festival Season Newsletter', type: 'Newsletter', subject: 'December Digital Growth Digest — Tamil Nadu Edition', templateId: 'TPL-001', audience: 'All Subscribed', scheduledDate: '2026-12-22', scheduledTime: '08:00', status: 'Scheduled', createdBy: 'Nithya Lakshmi', description: 'Monthly curated marketing tips and case studies.', metrics: { sent: 0, delivered: 0, opened: 0, clicked: 0, bounced: 0, unsubscribed: 0, conversions: 0, revenue: 0 } },
        { id: 'CMP-2026-10', name: 'Welcome Email Campaign', type: 'Welcome Series', subject: 'Vanakkam! Welcome to SouthStar Digital Solutions', templateId: 'TPL-001', audience: 'New Customers', scheduledDate: '2026-12-08', scheduledTime: '10:00', status: 'In Progress', createdBy: 'Divya Srinivasan', description: 'Automated onboarding sequence for new signups.', metrics: { sent: 2800, delivered: 2760, opened: 1352, clicked: 607, bounced: 40, unsubscribed: 5, conversions: 90, revenue: 23000 } }
      ],
      templates: [
        {
          id: 'TPL-001', name: 'Welcome to SouthStar', category: 'Welcome Email', modified: '2026-12-01',
          subject: 'Vanakkam! Welcome to SouthStar Digital Marketing Solutions',
          html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #fee2e2;border-radius:12px;overflow:hidden;"><div style="background:#dc2626;color:#fff;padding:28px;text-align:center;"><h1 style="margin:0;">Welcome to SouthStar!</h1><p style="margin:8px 0 0;color:#fee2e2;">Coimbatore's Trusted Growth Partner</p></div><div style="padding:24px;color:#1f2937;line-height:1.6;"><p>Vanakkam {{name}},</p><p>Thank you for joining <strong>SouthStar Digital Marketing Solutions</strong>. We help businesses across Tamil Nadu automate campaigns and boost conversions.</p><p style="text-align:center;margin:24px 0;"><a href="#" style="background:#dc2626;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">Explore Your Dashboard</a></p><p style="font-size:12px;color:#6b7280;">Head Office: Race Course Road, Coimbatore, Tamil Nadu</p></div></div>`
        },
        {
          id: 'TPL-002', name: 'Pongal Special Offers', category: 'Festival Offers', modified: '2026-11-28',
          subject: 'Thai Pongal Wishes & 35% Off Marketing Automation!',
          html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #fee2e2;border-radius:12px;overflow:hidden;"><div style="background:linear-gradient(135deg,#dc2626,#991b1b);color:#fff;padding:28px;text-align:center;"><h1 style="margin:0;">Pongal Special Offers 2026</h1><p style="margin:8px 0 0;">Harvest Abundant Leads This Season</p></div><div style="padding:24px;color:#1f2937;line-height:1.6;"><p>Dear {{name}},</p><p>Celebrate Pongal with <strong>35% OFF</strong> on all annual MarketAuto plans starting at just ₹4,999/month.</p><p style="text-align:center;margin:24px 0;"><a href="#" style="background:#dc2626;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">Claim Pongal Deal</a></p></div></div>`
        },
        {
          id: 'TPL-003', name: 'Exclusive Festival Discounts', category: 'Special Discounts', modified: '2026-12-03',
          subject: 'Limited-Time Festive Offer: Save up to ₹25,000',
          html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #fee2e2;border-radius:12px;overflow:hidden;"><div style="background:#1f2937;color:#fff;padding:26px;text-align:center;"><h1 style="margin:0;color:#fca5a5;">Exclusive Festival Discounts</h1></div><div style="padding:24px;color:#1f2937;"><p>Hello {{name}},</p><p>Unlock premium email workflows and landing page templates for your Tamil Nadu storefront.</p><p style="text-align:center;margin:24px 0;"><a href="#" style="background:#dc2626;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">Activate Discount</a></p></div></div>`
        },
        {
          id: 'TPL-004', name: 'New Product Announcement', category: 'Product Launch', modified: '2026-12-05',
          subject: 'New Release: MarketAuto Smart Analytics & A/B Lab',
          html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #fee2e2;border-radius:12px;overflow:hidden;"><div style="background:#dc2626;color:#fff;padding:26px;text-align:center;"><h1 style="margin:0;">Introducing MarketAuto 2.0</h1></div><div style="padding:24px;color:#1f2937;"><p>Hi {{name}},</p><p>Track real-time ₹ ROI, run instant A/B subject tests, and segment South Indian audiences effortlessly.</p></div></div>`
        },
        {
          id: 'TPL-005', name: 'Thank You for Subscribing', category: 'Customer Appreciation', modified: '2026-12-06',
          subject: 'Nandri! Thank You for Staying Connected with Us',
          html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #fee2e2;border-radius:12px;overflow:hidden;"><div style="background:#16a34a;color:#fff;padding:26px;text-align:center;"><h1 style="margin:0;">Thank You!</h1></div><div style="padding:24px;color:#1f2937;"><p>Dear {{name}},</p><p>We appreciate your continued trust in SouthStar Digital Marketing Solutions, Coimbatore.</p></div></div>`
        }
      ],
      workflows: [
        {
          id: 'WF-01', name: 'Welcome Email Sequence', status: 'Active', runs: 1420, conversionRate: 24.5,
          steps: [
            { type: 'trigger', label: 'New Subscriber Joined' },
            { type: 'delay', label: 'Wait 1 Day' },
            { type: 'email', label: 'Send Welcome to SouthStar Email' },
            { type: 'delay', label: 'Wait 3 Days' },
            { type: 'condition', label: 'Check Email Engagement (Opened?)' },
            { type: 'email', label: 'Send Follow-up Onboarding Guide' },
            { type: 'end', label: 'End Workflow' }
          ]
        },
        {
          id: 'WF-02', name: 'New Subscriber Follow-up', status: 'Active', runs: 980, conversionRate: 19.2,
          steps: [
            { type: 'trigger', label: 'Landing Page Form Submitted' },
            { type: 'delay', label: 'Wait 2 Hours' },
            { type: 'email', label: 'Send Resource Kit & Brochure' },
            { type: 'end', label: 'End Workflow' }
          ]
        },
        {
          id: 'WF-03', name: 'Abandoned Cart Reminder', status: 'Active', runs: 640, conversionRate: 28.1,
          steps: [
            { type: 'trigger', label: 'Checkout Abandoned (> ₹2,000)' },
            { type: 'delay', label: 'Wait 4 Hours' },
            { type: 'email', label: 'Send 10% Recovery Coupon' },
            { type: 'end', label: 'End Workflow' }
          ]
        },
        {
          id: 'WF-04', name: 'Customer Birthday Email', status: 'Paused', runs: 310, conversionRate: 31.0,
          steps: [
            { type: 'trigger', label: 'Subscriber Birthday Date' },
            { type: 'email', label: 'Send Birthday Gift Voucher (₹500)' },
            { type: 'end', label: 'End Workflow' }
          ]
        },
        {
          id: 'WF-05', name: 'Festival Promotional Sequence', status: 'Active', runs: 2150, conversionRate: 22.8,
          steps: [
            { type: 'trigger', label: 'Segment: Festival Shoppers' },
            { type: 'email', label: 'Send Pongal / Diwali Teaser' },
            { type: 'delay', label: 'Wait 2 Days' },
            { type: 'email', label: 'Send Final 24-Hour Reminder' },
            { type: 'end', label: 'End Workflow' }
          ]
        },
        {
          id: 'WF-06', name: 'Customer Re-engagement', status: 'Paused', runs: 420, conversionRate: 12.4,
          steps: [
            { type: 'trigger', label: 'No Email Open in 60 Days' },
            { type: 'email', label: 'Send We Miss You Offer' },
            { type: 'end', label: 'End Workflow' }
          ]
        }
      ],
      landingPages: [
        {
          id: 'LP-01', title: 'Pongal Festival Offers', heading: 'Celebrate Pongal 2026 with 35% Off MarketAuto',
          description: 'Automate your Tamil Nadu retail & B2B campaigns with ready-made Pongal templates and WhatsApp-ready subscriber lists.',
          image: 'assets/images/pongal-banner.svg', ctaText: 'Claim Pongal Offer',
          features: ['35% Seasonal Discount', 'Tamil & English Templates', 'Coimbatore Priority Support'],
          footer: '© 2026 SouthStar Digital Marketing Solutions, Coimbatore', published: true, visits: 4820, conversions: 612
        },
        {
          id: 'LP-02', title: 'Summer Sale 2026', heading: 'Summer Sale: Accelerate Your Sales Pipeline',
          description: 'Save ₹15,000 on annual marketing automation plans for Chennai, Madurai, and Bengaluru businesses.',
          image: 'assets/images/summer-banner.svg', ctaText: 'Grab Summer Deal',
          features: ['Unlimited Subscribers', 'A/B Subject Testing', '₹ ROI Reporting'],
          footer: '© 2026 SouthStar Digital Marketing Solutions', published: true, visits: 3290, conversions: 410
        },
        {
          id: 'LP-03', title: 'New Product Launch', heading: 'Meet MarketAuto AI Segmentation Suite',
          description: 'Predict customer engagement and trigger personalized drip workflows automatically.',
          image: 'assets/images/product-banner.svg', ctaText: 'Request Live Demo',
          features: ['Smart Lead Scoring', 'Visual Workflow Builder', 'Zero-Code Landing Pages'],
          footer: '© 2026 Data Alcott Systems • MarketAuto', published: true, visits: 2740, conversions: 355
        },
        {
          id: 'LP-04', title: 'SouthStar Newsletter Signup', heading: 'Weekly Digital Growth Insights for South India',
          description: 'Join 15,000+ marketers across Tamil Nadu, Kerala, and Karnataka receiving actionable strategies.',
          image: 'assets/images/newsletter-banner.svg', ctaText: 'Subscribe Free',
          features: ['Weekly Case Studies', 'Festival Calendar Alerts', 'Free HTML Templates'],
          footer: '© 2026 SouthStar Digital Marketing Solutions', published: false, visits: 1850, conversions: 280
        }
      ],
      abTests: [
        {
          id: 'AB-01', name: 'Pongal Subject Line Test', campaign: 'Pongal Special Offers 2026',
          variantA: { label: 'Variant A', subject: 'Celebrate Thai Pongal with 35% Off!', openRate: 44.2, clickRate: 19.8 },
          variantB: { label: 'Variant B', subject: 'Your Exclusive Coimbatore Pongal Gift Inside', openRate: 49.6, clickRate: 23.1 }
        },
        {
          id: 'AB-02', name: 'Product Launch CTA Test', campaign: 'New Product Launch',
          variantA: { label: 'Variant A', subject: 'Introducing MarketAuto AI Suite', openRate: 41.0, clickRate: 17.5 },
          variantB: { label: 'Variant B', subject: 'Automate 10x Faster with MarketAuto AI', openRate: 43.8, clickRate: 20.4 }
        }
      ],
      notifications: [
        { id: 'N-1', title: 'Campaign Completed', text: 'Diwali Shopping Festival finished with 48.0% open rate.', time: '10 mins ago', unread: true },
        { id: 'N-2', title: 'New Subscriber', text: 'Naveen Raj (Chennai) joined Premium Customers.', time: '1 hour ago', unread: true },
        { id: 'N-3', title: 'Workflow Activated', text: 'Festival Promotional Sequence is actively running.', time: '3 hours ago', unread: true },
        { id: 'N-4', title: 'Report Generated', text: 'Monthly Marketing ROI Report exported by Vignesh Raj.', time: 'Yesterday', unread: false }
      ],
      activities: [
        { icon: 'fa-paper-plane', text: 'Priya Lakshmi updated "New Product Launch" campaign', time: '15m ago' },
        { icon: 'fa-user-plus', text: 'Naveen Raj subscribed from Chennai', time: '1h ago' },
        { icon: 'fa-diagram-project', text: 'Welcome Email Sequence triggered 42 sends', time: '2h ago' },
        { icon: 'fa-file-invoice-dollar', text: 'Vignesh Raj generated Q4 ROI Report (₹8,50,000)', time: '5h ago' }
      ]
    };
  }

  // ==================== STATE MANAGEMENT ====================
  let state = loadState();
  let currentUser = loadSession();
  let selectedWorkflowId = state.workflows[0]?.id || null;
  let charts = {};

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn('Failed to parse saved state, resetting to seed.', e);
    }
    const seed = getSeedState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveSession(user, remember) {
    const payload = JSON.stringify(user);
    if (remember) localStorage.setItem(SESSION_KEY, payload);
    else sessionStorage.setItem(SESSION_KEY, payload);
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }

  // ==================== HELPERS ====================
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function formatINR(num) {
    return '₹' + Number(num || 0).toLocaleString('en-IN');
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getInitials(name) {
    return String(name || 'U').split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase();
  }

  function statusBadge(status) {
    const map = {
      Completed: 'badge-success', Active: 'badge-success', Subscribed: 'badge-success', Published: 'badge-success',
      'In Progress': 'badge-info', Scheduled: 'badge-warning', Pending: 'badge-warning', Paused: 'badge-warning',
      Draft: 'badge-neutral', Inactive: 'badge-neutral', Unpublished: 'badge-neutral',
      Cancelled: 'badge-danger', Unsubscribed: 'badge-danger'
    };
    return `<span class="badge ${map[status] || 'badge-neutral'}">${escapeHtml(status)}</span>`;
  }

  function showToast(message, type = 'info') {
    const container = $('#toast-container');
    const icons = { success: 'fa-circle-check', danger: 'fa-circle-exclamation', warning: 'fa-triangle-exclamation', info: 'fa-circle-info' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3600);
  }

  function addNotification(title, text) {
    state.notifications.unshift({ id: 'N-' + Date.now(), title, text, time: 'Just now', unread: true });
    state.activities.unshift({ icon: 'fa-bolt', text: `${title}: ${text}`, time: 'Just now' });
    state.activities = state.activities.slice(0, 15);
    saveState();
    renderNotifications();
    if ($('#module-dashboard').classList.contains('active')) renderDashboard();
  }

  function openModal(title, htmlContent) {
    $('#modal-title').textContent = title;
    $('#modal-body').innerHTML = htmlContent;
    $('#app-modal').classList.remove('hidden');
  }

  function closeModal() {
    $('#app-modal').classList.add('hidden');
  }

  function openPreviewModal(title, htmlContent) {
    $('#preview-modal-title').textContent = title;
    $('#preview-modal-body').innerHTML = htmlContent;
    $('#preview-modal').classList.remove('hidden');
  }

  function confirmDialog(title, message, onConfirm) {
    $('#confirm-title').textContent = title;
    $('#confirm-message').textContent = message;
    $('#confirm-modal').classList.remove('hidden');
    const okBtn = $('#confirm-ok-btn');
    const newBtn = okBtn.cloneNode(true);
    okBtn.parentNode.replaceChild(newBtn, okBtn);
    newBtn.addEventListener('click', () => {
      $('#confirm-modal').classList.add('hidden');
      onConfirm();
    });
  }

  function downloadCSV(filename, rows) {
    const csv = rows.map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ==================== AUTHENTICATION ====================
  function initAuth() {
    $$('.auth-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        $$('.auth-tab').forEach(t => t.classList.remove('active'));
        $$('.auth-form').forEach(f => f.classList.remove('active'));
        tab.classList.add('active');
        $(`#${tab.dataset.authTab}-form`).classList.add('active');
      });
    });

    $$('.toggle-password').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = $(`#${btn.dataset.target}`);
        input.type = input.type === 'password' ? 'text' : 'password';
      });
    });

    $$('.demo-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        $('#login-email').value = chip.dataset.email;
        $('#login-password').value = chip.dataset.pass;
        showToast('Demo credentials filled. Click Login!', 'info');
      });
    });

    $('#forgot-password-btn').addEventListener('click', () => {
      openModal('Demo Password Reset', `
        <p class="muted" style="margin-bottom:14px;">Frontend-only demo reset. Enter your registered email to view or reset your password.</p>
        <form id="forgot-form">
          <div class="form-group"><label>Email Address</label><input type="email" id="fp-email" required placeholder="admin@marketauto.com" /></div>
          <div class="form-group"><label>New Password</label><input type="password" id="fp-pass" required minlength="6" placeholder="Min 6 characters" /></div>
          <button type="submit" class="btn btn-primary btn-block">Update Demo Password</button>
        </form>
      `);
      $('#forgot-form').addEventListener('submit', e => {
        e.preventDefault();
        const email = $('#fp-email').value.trim().toLowerCase();
        const pass = $('#fp-pass').value;
        const user = state.users.find(u => u.email.toLowerCase() === email);
        if (!user) return showToast('No demo account found with that email.', 'danger');
        user.password = pass;
        saveState();
        closeModal();
        showToast('Demo password updated! You can now sign in.', 'success');
      });
    });

    $('#login-form').addEventListener('submit', e => {
      e.preventDefault();
      const email = $('#login-email').value.trim().toLowerCase();
      const password = $('#login-password').value;
      const remember = $('#remember-me').checked;
      if (!email || !password) return showToast('Please enter email and password.', 'warning');

      const user = state.users.find(u => u.email.toLowerCase() === email && u.password === password);
      if (!user) return showToast('Invalid email or password.', 'danger');
      if (user.status !== 'Active') return showToast('This user account is deactivated.', 'danger');

      currentUser = user;
      saveSession(user, remember);
      enterApp();
      showToast(`Vanakkam, ${user.name}!`, 'success');
    });

    $('#register-form').addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#reg-name').value.trim();
      const email = $('#reg-email').value.trim().toLowerCase();
      const phone = $('#reg-phone').value.trim();
      const pass = $('#reg-password').value;
      const confirm = $('#reg-confirm').value;

      if (!name || !email || !phone || pass.length < 6) {
        return showToast('Fill all fields (password min 6 chars).', 'warning');
      }
      if (pass !== confirm) return showToast('Passwords do not match.', 'danger');
      if (state.users.some(u => u.email.toLowerCase() === email)) {
        return showToast('Email is already registered.', 'danger');
      }

      const newUser = {
        id: 'USR-' + String(state.users.length + 1).padStart(3, '0'),
        name, email, password: pass, phone,
        role: 'Campaign Executive', title: 'Marketing Associate',
        location: 'Coimbatore, TN', status: 'Active'
      };
      state.users.push(newUser);
      saveState();
      currentUser = newUser;
      saveSession(newUser, true);
      enterApp();
      showToast('Demo account created and signed in!', 'success');
    });

    $('#logout-btn').addEventListener('click', () => {
      clearSession();
      currentUser = null;
      $('#app-shell').classList.add('hidden');
      $('#auth-view').classList.remove('hidden');
      showToast('Logged out successfully.', 'info');
    });
  }

  function enterApp() {
    $('#auth-view').classList.add('hidden');
    $('#app-shell').classList.remove('hidden');
    applyTheme();
    applyRoleUI();
    navigateTo('dashboard');
    renderNotifications();
  }

  function applyRoleUI() {
    const initials = getInitials(currentUser.name);
    $('#sidebar-avatar').textContent = initials;
    $('#topbar-avatar').textContent = initials;
    $('#sidebar-user-name').textContent = currentUser.name;
    $('#topbar-user-name').textContent = currentUser.name;
    $('#sidebar-user-role').textContent = currentUser.role;

    $$('#sidebar-nav .nav-item').forEach(item => {
      const req = item.dataset.roleReq;
      if (!req) item.classList.remove('hidden');
      else {
        const allowed = req.split(',').includes(currentUser.role);
        item.classList.toggle('hidden', !allowed);
      }
    });
  }

  // ==================== NAVIGATION & SHELL ====================
  const MODULE_TITLES = {
    dashboard: 'Dashboard',
    campaigns: 'Campaign Management',
    templates: 'Email Templates',
    subscribers: 'Subscriber Management',
    analytics: 'Campaign Analytics',
    workflows: 'Automation Workflows',
    'landing-pages': 'Landing Page Builder',
    reports: 'Marketing Reports',
    users: 'User Management'
  };

  function navigateTo(moduleId) {
    $$('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.module === moduleId));
    $$('.module-section').forEach(s => s.classList.toggle('active', s.id === `module-${moduleId}`));
    $('#page-title').textContent = MODULE_TITLES[moduleId] || 'MarketAuto';
    closeSidebarMobile();

    if (moduleId === 'dashboard') renderDashboard();
    if (moduleId === 'campaigns') { renderCampaigns(); renderABTests(); }
    if (moduleId === 'templates') renderTemplates();
    if (moduleId === 'subscribers') renderSubscribers();
    if (moduleId === 'analytics') renderAnalytics();
    if (moduleId === 'workflows') renderWorkflows();
    if (moduleId === 'landing-pages') renderLandingPages();
    if (moduleId === 'reports') renderReportsModule();
    if (moduleId === 'users') renderUsers();
  }

  function closeSidebarMobile() {
    $('#sidebar').classList.remove('open');
    $('#sidebar-overlay').classList.remove('open');
  }

  function applyTheme() {
    document.body.classList.toggle('dark-mode', !!state.darkMode);
    const icon = $('#dark-mode-toggle i');
    icon.className = state.darkMode ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }

  function initShellEvents() {
    $$('.nav-item').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        navigateTo(link.dataset.module);
      });
    });

    $$('[data-goto]').forEach(btn => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.goto));
    });

    $('#sidebar-toggle').addEventListener('click', () => {
      $('#sidebar').classList.add('open');
      $('#sidebar-overlay').classList.add('open');
    });
    $('#sidebar-close').addEventListener('click', closeSidebarMobile);
    $('#sidebar-overlay').addEventListener('click', closeSidebarMobile);

    $('#dark-mode-toggle').addEventListener('click', () => {
      state.darkMode = !state.darkMode;
      saveState();
      applyTheme();
      const activeMod = $('.nav-item.active')?.dataset.module;
      if (activeMod === 'dashboard') renderDashboard();
      if (activeMod === 'analytics') renderAnalytics();
    });

    $$('.modal-close').forEach(b => b.addEventListener('click', closeModal));
    $$('.preview-close').forEach(b => b.addEventListener('click', () => $('#preview-modal').classList.add('hidden')));
    $$('.confirm-close').forEach(b => b.addEventListener('click', () => $('#confirm-modal').classList.add('hidden')));

    // Notifications
    $('#notif-bell').addEventListener('click', e => {
      e.stopPropagation();
      $('#notif-panel').classList.toggle('hidden');
    });
    $('#mark-all-read-btn').addEventListener('click', () => {
      state.notifications.forEach(n => (n.unread = false));
      saveState();
      renderNotifications();
    });
    $('#clear-notifs-btn').addEventListener('click', () => {
      state.notifications = [];
      saveState();
      renderNotifications();
    });

    // Global Search
    $('#global-search').addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      const box = $('#global-search-results');
      if (!q) { box.classList.add('hidden'); return; }
      const hits = [
        ...state.campaigns.filter(c => c.name.toLowerCase().includes(q)).map(c => ({ label: c.name, type: 'Campaign', mod: 'campaigns' })),
        ...state.subscribers.filter(s => s.name.toLowerCase().includes(q) || s.location.toLowerCase().includes(q)).map(s => ({ label: `${s.name} (${s.location})`, type: 'Subscriber', mod: 'subscribers' })),
        ...state.templates.filter(t => t.name.toLowerCase().includes(q)).map(t => ({ label: t.name, type: 'Template', mod: 'templates' })),
        ...state.workflows.filter(w => w.name.toLowerCase().includes(q)).map(w => ({ label: w.name, type: 'Workflow', mod: 'workflows' }))
      ].slice(0, 8);

      box.innerHTML = hits.length
        ? hits.map(h => `<div class="search-hit" data-mod="${h.mod}"><span>${escapeHtml(h.label)}</span><span class="chip-soft">${h.type}</span></div>`).join('')
        : '<div class="search-hit"><span class="muted">No matching records</span></div>';
      box.classList.remove('hidden');

      $$('.search-hit[data-mod]', box).forEach(el => {
        el.addEventListener('click', () => {
          box.classList.add('hidden');
          $('#global-search').value = '';
          navigateTo(el.dataset.mod);
        });
      });
    });

    document.addEventListener('click', e => {
      if (!e.target.closest('.notif-wrap')) $('#notif-panel').classList.add('hidden');
      if (!e.target.closest('.global-search-wrap')) $('#global-search-results').classList.add('hidden');
    });
  }

  function renderNotifications() {
    const unread = state.notifications.filter(n => n.unread).length;
    const badge = $('#notif-badge');
    badge.textContent = unread;
    badge.classList.toggle('hidden', unread === 0);

    const list = $('#notif-list');
    if (!state.notifications.length) {
      list.innerHTML = '<div class="notif-item"><span class="muted">All caught up!</span></div>';
      return;
    }
    list.innerHTML = state.notifications.map(n => `
      <div class="notif-item ${n.unread ? 'unread' : ''}" data-nid="${n.id}">
        <span class="notif-dot"></span>
        <div>
          <strong style="font-size:0.84rem;display:block;">${escapeHtml(n.title)}</strong>
          <p class="muted" style="font-size:0.78rem;">${escapeHtml(n.text)}</p>
          <span style="font-size:0.7rem;color:var(--text-muted);">${escapeHtml(n.time)}</span>
        </div>
      </div>
    `).join('');

    $$('.notif-item[data-nid]', list).forEach(item => {
      item.addEventListener('click', () => {
        const n = state.notifications.find(x => x.id === item.dataset.nid);
        if (n) { n.unread = false; saveState(); renderNotifications(); }
      });
    });
  }

  // ==================== 1. DASHBOARD MODULE ====================
  let currentDashRange = 'month';

  function initDashboard() {
    $$('#dashboard-date-filters .pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('#dashboard-date-filters .pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentDashRange = btn.dataset.range;
        renderDashboard();
      });
    });
  }

  function renderDashboard() {
    const rangeScale = { today: 0.12, week: 0.35, month: 1, year: 4.2 }[currentDashRange] || 1;
    const activeCount = state.campaigns.filter(c => c.status === 'In Progress' || c.status === 'Scheduled').length + state.baseline.activeCampaignsOffset;
    const totalCamp = state.campaigns.length + state.baseline.totalCampaignsOffset;
    const totalSub = state.subscribers.length + state.baseline.totalSubscribersOffset;

    const totalSent = Math.round(state.baseline.emailsSent * rangeScale);
    const totalConv = Math.round(state.baseline.conversions * rangeScale);
    const totalRev = Math.round(state.baseline.revenue * rangeScale);

    const kpis = [
      { label: 'Total Campaigns', value: totalCamp.toLocaleString('en-IN'), icon: 'fa-paper-plane', trend: '+8.4% vs last period', cls: 'up' },
      { label: 'Active Campaigns', value: activeCount.toLocaleString('en-IN'), icon: 'fa-bolt', trend: 'Running smoothly', cls: 'up' },
      { label: 'Total Subscribers', value: totalSub.toLocaleString('en-IN'), icon: 'fa-users', trend: '+412 this month', cls: 'up' },
      { label: 'Emails Sent', value: totalSent.toLocaleString('en-IN'), icon: 'fa-envelope', trend: '97.8% delivered', cls: 'up' },
      { label: 'Average Open Rate', value: '42.5%', icon: 'fa-envelope-open', trend: '+3.2% industry avg', cls: 'up' },
      { label: 'Average Click Rate', value: '18.7%', icon: 'fa-arrow-pointer', trend: '+1.9% CTR lift', cls: 'up' },
      { label: 'Total Conversions', value: totalConv.toLocaleString('en-IN'), icon: 'fa-bullseye', trend: '2.73% conv rate', cls: 'up' },
      { label: 'Marketing Revenue', value: formatINR(totalRev), icon: 'fa-indian-rupee-sign', trend: '385% ROI', cls: 'up' }
    ];

    $('#dashboard-stats-grid').innerHTML = kpis.map(k => `
      <div class="stat-card">
        <div>
          <div class="stat-label">${k.label}</div>
          <div class="stat-value">${k.value}</div>
          <div class="stat-trend ${k.cls}"><i class="fa-solid fa-arrow-trend-up"></i> ${k.trend}</div>
        </div>
        <div class="stat-icon"><i class="fa-solid ${k.icon}"></i></div>
      </div>
    `).join('');

    renderDashboardCharts(rangeScale);

    // Recent Campaigns
    const recent = state.campaigns.slice(0, 5);
    $('#dash-recent-campaigns').innerHTML = recent.map(c => {
      const openRate = c.metrics.delivered ? ((c.metrics.opened / c.metrics.delivered) * 100).toFixed(1) + '%' : '—';
      return `<tr>
        <td><strong>${escapeHtml(c.name)}</strong></td>
        <td>${statusBadge(c.status)}</td>
        <td>${openRate}</td>
        <td>${formatINR(c.metrics.revenue)}</td>
      </tr>`;
    }).join('');

    // Upcoming Campaigns
    const upcoming = state.campaigns.filter(c => c.status === 'Scheduled' || c.status === 'Draft').slice(0, 4);
    $('#dash-upcoming-campaigns').innerHTML = upcoming.length
      ? upcoming.map(c => `
        <div class="list-row">
          <div>
            <strong style="font-size:0.86rem;">${escapeHtml(c.name)}</strong>
            <div class="muted" style="font-size:0.76rem;">${c.scheduledDate} • ${c.audience}</div>
          </div>
          ${statusBadge(c.status)}
        </div>
      `).join('')
      : '<p class="muted">No upcoming scheduled campaigns.</p>';

    // Recent Activities
    $('#dash-recent-activities').innerHTML = state.activities.slice(0, 6).map(a => `
      <div class="activity-item">
        <span class="activity-icon"><i class="fa-solid ${a.icon}"></i></span>
        <div>
          <div>${escapeHtml(a.text)}</div>
          <span class="muted" style="font-size:0.74rem;">${escapeHtml(a.time)}</span>
        </div>
      </div>
    `).join('');

    // Subscriber Overview
    const subscribed = state.subscribers.filter(s => s.status === 'Subscribed').length;
    const unsub = state.subscribers.filter(s => s.status === 'Unsubscribed').length;
    const pending = state.subscribers.filter(s => s.status === 'Pending').length;
    $('#dash-subscriber-overview').innerHTML = `
      <div class="mini-metric"><span>Subscribed (Sample CRM)</span><strong>${subscribed}</strong></div>
      <div class="mini-metric"><span>Pending Verification</span><strong>${pending}</strong></div>
      <div class="mini-metric"><span>Unsubscribed (Excluded)</span><strong>${unsub}</strong></div>
      <div class="mini-metric"><span>Top City</span><strong>Coimbatore &amp; Chennai</strong></div>
    `;

    // ROI Summary
    const cost = Math.round(state.baseline.marketingCost * rangeScale);
    const roi = cost > 0 ? (((totalRev - cost) / cost) * 100).toFixed(1) : '0.0';
    $('#dash-roi-summary').innerHTML = `
      <div class="overview-grid">
        <div class="mini-metric"><span>Total Revenue</span><strong class="text-green">${formatINR(totalRev)}</strong></div>
        <div class="mini-metric"><span>Marketing Spend</span><strong>${formatINR(cost)}</strong></div>
      </div>
      <div class="mini-metric" style="display:flex;justify-content:space-between;align-items:center;">
        <span>Calculated Marketing ROI</span>
        <strong class="text-red" style="font-size:1.5rem;">${roi}%</strong>
      </div>
    `;
  }

  function destroyChart(id) {
    if (charts[id]) { charts[id].destroy(); delete charts[id]; }
  }

  function chartColors() {
    const dark = document.body.classList.contains('dark-mode');
    return { text: dark ? '#E5E7EB' : '#374151', grid: dark ? '#374151' : '#F3E8E8' };
  }

  function renderDashboardCharts(scale) {
    const c = chartColors();
    const topCamps = state.campaigns.slice(0, 5);

    destroyChart('perf');
    charts.perf = new Chart($('#chart-campaign-perf'), {
      type: 'bar',
      data: {
        labels: topCamps.map(x => x.name.split(' ').slice(0, 2).join(' ')),
        datasets: [
          { label: 'Sent', data: topCamps.map(x => Math.round(x.metrics.sent * scale)), backgroundColor: '#FCA5A5', borderRadius: 6 },
          { label: 'Opened', data: topCamps.map(x => Math.round(x.metrics.opened * scale)), backgroundColor: '#DC2626', borderRadius: 6 },
          { label: 'Clicked', data: topCamps.map(x => Math.round(x.metrics.clicked * scale)), backgroundColor: '#16A34A', borderRadius: 6 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { labels: { color: c.text } } },
        scales: { x: { ticks: { color: c.text }, grid: { display: false } }, y: { ticks: { color: c.text }, grid: { color: c.grid } } }
      }
    });

    destroyChart('growth');
    charts.growth = new Chart($('#chart-subscriber-growth'), {
      type: 'line',
      data: {
        labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
          label: 'Total Subscribers',
          data: [9800, 10950, 12100, 13400, 14380, state.subscribers.length + state.baseline.totalSubscribersOffset],
          borderColor: '#DC2626', backgroundColor: 'rgba(220, 38, 38, 0.12)', fill: true, tension: 0.35
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { labels: { color: c.text } } },
        scales: { x: { ticks: { color: c.text }, grid: { display: false } }, y: { ticks: { color: c.text }, grid: { color: c.grid } } }
      }
    });

    destroyChart('openRate');
    charts.openRate = new Chart($('#chart-open-rate'), {
      type: 'doughnut',
      data: {
        labels: ['Festival Offers', 'Promotional', 'Product Launch', 'Newsletter', 'Welcome Series'],
        datasets: [{ data: [48.2, 41.5, 43.0, 44.8, 49.0], backgroundColor: ['#DC2626', '#F59E0B', '#16A34A', '#2563EB', '#991B1B'] }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: c.text } } } }
    });

    destroyChart('ctr');
    charts.ctr = new Chart($('#chart-ctr'), {
      type: 'pie',
      data: {
        labels: ['Premium Customers', 'Festival Shoppers', 'Regular Customers', 'New Customers'],
        datasets: [{ data: [24.2, 21.8, 16.5, 19.4], backgroundColor: ['#DC2626', '#16A34A', '#F59E0B', '#2563EB'] }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: c.text } } } }
    });
  }

  // ==================== 2. CAMPAIGNS & A/B TESTING ====================
  function initCampaigns() {
    $$('[data-camp-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('[data-camp-tab]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const tab = btn.dataset.campTab;
        $('#campaigns-list-pane').classList.toggle('hidden', tab !== 'list');
        $('#campaigns-abtest-pane').classList.toggle('hidden', tab !== 'abtest');
      });
    });

    ['#camp-search', '#camp-filter-status', '#camp-filter-type', '#camp-sort'].forEach(sel => {
      $(sel).addEventListener('input', renderCampaigns);
      $(sel).addEventListener('change', renderCampaigns);
    });

    $('#btn-new-campaign').addEventListener('click', () => openCampaignForm());
    $('#btn-new-abtest').addEventListener('click', openABTestModal);
  }

  function renderCampaigns() {
    const q = $('#camp-search').value.trim().toLowerCase();
    const st = $('#camp-filter-status').value;
    const tp = $('#camp-filter-type').value;
    const sort = $('#camp-sort').value;

    let list = state.campaigns.filter(c => {
      const matchQ = !q || c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q);
      const matchS = st === 'all' || c.status === st;
      const matchT = tp === 'all' || c.type === tp;
      return matchQ && matchS && matchT;
    });

    if (sort === 'date-desc') list.sort((a, b) => b.scheduledDate.localeCompare(a.scheduledDate));
    if (sort === 'date-asc') list.sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate));
    if (sort === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'status') list.sort((a, b) => a.status.localeCompare(b.status));

    $('#campaigns-tbody').innerHTML = list.length ? list.map(c => `
      <tr>
        <td><code>${escapeHtml(c.id)}</code></td>
        <td><strong>${escapeHtml(c.name)}</strong></td>
        <td>${escapeHtml(c.type)}</td>
        <td>${escapeHtml(c.subject)}</td>
        <td>${escapeHtml(c.audience)}</td>
        <td>${escapeHtml(c.scheduledDate)} ${escapeHtml(c.scheduledTime || '')}</td>
        <td>${statusBadge(c.status)}</td>
        <td>${escapeHtml(c.createdBy)}</td>
        <td>
          <div class="action-btns">
            <button class="btn btn-xs btn-primary" title="Launch Campaign (Simulated)" onclick="MarketAutoApp.launchCampaign('${c.id}')"><i class="fa-solid fa-rocket"></i></button>
            <button class="btn btn-xs btn-outline" title="Edit" onclick="MarketAutoApp.editCampaign('${c.id}')"><i class="fa-solid fa-pen"></i></button>
            <button class="btn btn-xs btn-outline" title="Duplicate" onclick="MarketAutoApp.duplicateCampaign('${c.id}')"><i class="fa-regular fa-copy"></i></button>
            <button class="btn btn-xs btn-outline" title="Pause / Resume" onclick="MarketAutoApp.togglePauseCampaign('${c.id}')"><i class="fa-solid fa-pause"></i></button>
            <button class="btn btn-xs btn-danger" title="Delete" onclick="MarketAutoApp.deleteCampaign('${c.id}')"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('') : '<tr><td colspan="9" class="muted" style="text-align:center;">No campaigns match your filters.</td></tr>';
  }

  function openCampaignForm(existing = null) {
    const tplOptions = state.templates.map(t => `<option value="${t.id}" ${existing?.templateId === t.id ? 'selected' : ''}>${escapeHtml(t.name)}</option>`).join('');
    openModal(existing ? 'Edit Campaign' : 'Create New Campaign', `
      <form id="campaign-form">
        <div class="form-group"><label>Campaign Name</label><input type="text" id="cf-name" required value="${escapeHtml(existing?.name || '')}" placeholder="e.g., Madurai Textile Expo 2026" /></div>
        <div class="form-group"><label>Description</label><textarea id="cf-desc" rows="2">${escapeHtml(existing?.description || '')}</textarea></div>
        <div class="form-row-2">
          <div class="form-group"><label>Campaign Type</label>
            <select id="cf-type">
              ${['Festival Offer', 'Promotional', 'Newsletter', 'Product Launch', 'Welcome Series'].map(t => `<option ${existing?.type === t ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
          </div>
          <div class="form-group"><label>Target Audience</label>
            <select id="cf-audience">
              ${['All Subscribed', 'New Customers', 'Regular Customers', 'Premium Customers', 'Festival Shoppers', 'Interested Customers'].map(a => `<option ${existing?.audience === a ? 'selected' : ''}>${a}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-group"><label>Email Subject</label><input type="text" id="cf-subject" required value="${escapeHtml(existing?.subject || '')}" placeholder="Subject line..." /></div>
        <div class="form-row-2">
          <div class="form-group"><label>Email Template</label><select id="cf-tpl">${tplOptions}</select></div>
          <div class="form-group"><label>Campaign Status</label>
            <select id="cf-status">
              ${['Draft', 'Scheduled', 'In Progress', 'Completed', 'Cancelled'].map(s => `<option ${existing?.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-group"><label>Scheduled Date</label><input type="date" id="cf-date" required value="${existing?.scheduledDate || '2026-12-20'}" /></div>
          <div class="form-group"><label>Scheduled Time</label><input type="time" id="cf-time" required value="${existing?.scheduledTime || '10:00'}" /></div>
        </div>
        <div class="modal-footer-btns">
          <button type="button" class="btn btn-outline" onclick="document.querySelector('.modal-close').click()">Cancel</button>
          <button type="submit" class="btn btn-primary">${existing ? 'Save Changes' : 'Create Campaign'}</button>
        </div>
      </form>
    `);

    $('#campaign-form').addEventListener('submit', e => {
      e.preventDefault();
      const payload = {
        name: $('#cf-name').value.trim(),
        description: $('#cf-desc').value.trim(),
        type: $('#cf-type').value,
        audience: $('#cf-audience').value,
        subject: $('#cf-subject').value.trim(),
        templateId: $('#cf-tpl').value,
        status: $('#cf-status').value,
        scheduledDate: $('#cf-date').value,
        scheduledTime: $('#cf-time').value
      };
      if (!payload.name || !payload.subject) return showToast('Campaign name and subject are required.', 'warning');

      if (existing) {
        Object.assign(existing, payload);
        showToast('Campaign updated!', 'success');
      } else {
        state.campaigns.unshift({
          id: 'CMP-2026-' + String(state.campaigns.length + 1).padStart(2, '0'),
          ...payload,
          createdBy: currentUser.name,
          metrics: { sent: 0, delivered: 0, opened: 0, clicked: 0, bounced: 0, unsubscribed: 0, conversions: 0, revenue: 0 }
        });
        addNotification('Campaign Scheduled', `${payload.name} created by ${currentUser.name}.`);
        showToast('Campaign created!', 'success');
      }
      saveState();
      closeModal();
      renderCampaigns();
    });
  }

  function renderABTests() {
    $('#abtest-list').innerHTML = state.abTests.map(t => {
      const winner = t.variantB.openRate >= t.variantA.openRate ? 'Variant B' : 'Variant A';
      return `
        <div class="card" style="margin-bottom:0;">
          <div class="card-header">
            <strong>${escapeHtml(t.name)}</strong>
            <span class="badge badge-success">Winner: ${winner}</span>
          </div>
          <p class="muted" style="margin-bottom:12px;">Campaign: ${escapeHtml(t.campaign)}</p>
          <div class="list-stack">
            <div class="list-row">
              <div><strong>Variant A</strong><div class="muted" style="font-size:0.78rem;">${escapeHtml(t.variantA.subject)}</div></div>
              <div style="text-align:right;"><strong>${t.variantA.openRate}%</strong><div class="muted" style="font-size:0.74rem;">CTR: ${t.variantA.clickRate}%</div></div>
            </div>
            <div class="list-row">
              <div><strong>Variant B</strong><div class="muted" style="font-size:0.78rem;">${escapeHtml(t.variantB.subject)}</div></div>
              <div style="text-align:right;"><strong>${t.variantB.openRate}%</strong><div class="muted" style="font-size:0.74rem;">CTR: ${t.variantB.clickRate}%</div></div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function openABTestModal() {
    openModal('Create A/B Test Simulation', `
      <form id="ab-form">
        <div class="form-group"><label>Test Name</label><input type="text" id="ab-name" required placeholder="e.g., Chennai Flash Sale Subject Test" /></div>
        <div class="form-group"><label>Campaign</label>
          <select id="ab-camp">${state.campaigns.map(c => `<option>${escapeHtml(c.name)}</option>`).join('')}</select>
        </div>
        <div class="form-group"><label>Variant A Subject Line</label><input type="text" id="ab-sub-a" required placeholder="Save 20% Today Only" /></div>
        <div class="form-group"><label>Variant B Subject Line</label><input type="text" id="ab-sub-b" required placeholder="Coimbatore Exclusive: 20% Off Ends Tonight" /></div>
        <button type="submit" class="btn btn-primary btn-block">Run Simulated A/B Test</button>
      </form>
    `);
    $('#ab-form').addEventListener('submit', e => {
      e.preventDefault();
      state.abTests.unshift({
        id: 'AB-' + Date.now(),
        name: $('#ab-name').value.trim(),
        campaign: $('#ab-camp').value,
        variantA: { label: 'Variant A', subject: $('#ab-sub-a').value.trim(), openRate: +(36 + Math.random() * 10).toFixed(1), clickRate: +(15 + Math.random() * 7).toFixed(1) },
        variantB: { label: 'Variant B', subject: $('#ab-sub-b').value.trim(), openRate: +(38 + Math.random() * 12).toFixed(1), clickRate: +(16 + Math.random() * 8).toFixed(1) }
      });
      saveState();
      closeModal();
      renderABTests();
      showToast('A/B test simulation completed!', 'success');
    });
  }

  // ==================== 3. EMAIL TEMPLATES ====================
  function initTemplates() {
    $('#tpl-search').addEventListener('input', renderTemplates);
    $('#tpl-filter-cat').addEventListener('change', renderTemplates);
    $('#btn-new-template').addEventListener('click', () => openTemplateForm());
  }

  function renderTemplates() {
    const q = $('#tpl-search').value.trim().toLowerCase();
    const cat = $('#tpl-filter-cat').value;
    const list = state.templates.filter(t => (!q || t.name.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q)) && (cat === 'all' || t.category === cat));

    $('#templates-grid').innerHTML = list.map(t => `
      <div class="tpl-card">
        <div class="tpl-thumb">
          <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;width:fit-content;">${escapeHtml(t.category)}</span>
          <h4 style="font-size:1.1rem;">${escapeHtml(t.name)}</h4>
        </div>
        <div class="tpl-body">
          <div>
            <p style="font-size:0.84rem;font-weight:600;margin-bottom:4px;">${escapeHtml(t.subject)}</p>
            <span class="muted" style="font-size:0.76rem;">Modified: ${escapeHtml(t.modified)}</span>
          </div>
          <div class="tpl-actions">
            <button class="btn btn-xs btn-primary" onclick="MarketAutoApp.previewTemplate('${t.id}')"><i class="fa-regular fa-eye"></i> Preview</button>
            <button class="btn btn-xs btn-outline" onclick="MarketAutoApp.editTemplate('${t.id}')"><i class="fa-solid fa-pen"></i> Edit</button>
            <button class="btn btn-xs btn-outline" onclick="MarketAutoApp.duplicateTemplate('${t.id}')"><i class="fa-regular fa-copy"></i></button>
            <button class="btn btn-xs btn-danger" onclick="MarketAutoApp.deleteTemplate('${t.id}')"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function openTemplateForm(existing = null) {
    const cats = ['Welcome Email', 'Promotional Email', 'Newsletter', 'Product Launch', 'Festival Offers', 'Customer Appreciation', 'Abandoned Cart', 'Special Discounts'];
    openModal(existing ? 'Edit Email Template' : 'Create Email Template', `
      <form id="tpl-form">
        <div class="form-row-2">
          <div class="form-group"><label>Template Name</label><input type="text" id="tf-name" required value="${escapeHtml(existing?.name || '')}" /></div>
          <div class="form-group"><label>Category</label>
            <select id="tf-cat">${cats.map(c => `<option ${existing?.category === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
          </div>
        </div>
        <div class="form-group"><label>Subject Line</label><input type="text" id="tf-subject" required value="${escapeHtml(existing?.subject || '')}" /></div>
        <div class="form-group"><label>HTML Content</label><textarea id="tf-html" rows="7" required style="font-family:monospace;font-size:0.8rem;">${escapeHtml(existing?.html || '<div style="padding:24px;font-family:Arial,sans-serif;"><h2>Hello {{name}},</h2><p>Write your campaign message here.</p></div>')}</textarea></div>
        <button type="submit" class="btn btn-primary btn-block">${existing ? 'Update Template' : 'Save Template'}</button>
      </form>
    `);
    $('#tpl-form').addEventListener('submit', e => {
      e.preventDefault();
      const data = {
        name: $('#tf-name').value.trim(),
        category: $('#tf-cat').value,
        subject: $('#tf-subject').value.trim(),
        html: $('#tf-html').value,
        modified: new Date().toISOString().slice(0, 10)
      };
      if (existing) Object.assign(existing, data);
      else state.templates.unshift({ id: 'TPL-' + Date.now().toString().slice(-4), ...data });
      saveState();
      closeModal();
      renderTemplates();
      showToast('Email template saved!', 'success');
    });
  }

  // ==================== 4. SUBSCRIBERS MODULE ====================
  function initSubscribers() {
    ['#sub-search', '#sub-filter-segment', '#sub-filter-status'].forEach(sel => {
      $(sel).addEventListener('input', renderSubscribers);
      $(sel).addEventListener('change', renderSubscribers);
    });
    $('#btn-new-subscriber').addEventListener('click', () => openSubscriberForm());
    $('#btn-export-csv').addEventListener('click', () => {
      const rows = [['ID', 'Full Name', 'Email', 'Phone', 'Location', 'Joined', 'Segment', 'Status', 'Consent']];
      state.subscribers.forEach(s => rows.push([s.id, s.name, s.email, s.phone, s.location, s.joined, s.segment, s.status, s.consent ? 'Yes' : 'No']));
      downloadCSV('marketauto-subscribers.csv', rows);
      showToast('Subscribers exported to CSV.', 'success');
    });

    $('#csv-import-input').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const lines = ev.target.result.split(/\r?\n/).filter(Boolean).slice(1);
        let added = 0;
        lines.forEach(line => {
          const cols = line.split(',').map(c => c.replace(/^"|"$/g, '').trim());
          if (cols[0] && cols[1]) {
            state.subscribers.unshift({
              id: 'SUB-' + (1001 + state.subscribers.length + added),
              name: cols[0], email: cols[1], phone: cols[2] || '+91 98400 00000',
              location: cols[3] || 'Coimbatore', joined: new Date().toISOString().slice(0, 10),
              segment: cols[4] || 'New Customers', status: 'Subscribed', consent: true
            });
            added++;
          }
        });
        saveState();
        renderSubscribers();
        showToast(`Imported ${added} subscriber(s) from CSV.`, 'success');
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    $('#sub-select-all').addEventListener('change', e => {
      $$('.sub-row-check').forEach(cb => { cb.checked = e.target.checked; });
      updateBulkBar();
    });

    $('#btn-bulk-delete').addEventListener('click', () => {
      const ids = $$('.sub-row-check:checked').map(cb => cb.value);
      if (!ids.length) return;
      confirmDialog('Bulk Delete Subscribers', `Delete ${ids.length} selected subscriber(s)?`, () => {
        state.subscribers = state.subscribers.filter(s => !ids.includes(s.id));
        saveState();
        renderSubscribers();
        showToast(`${ids.length} subscriber(s) removed.`, 'info');
      });
    });
  }

  function updateBulkBar() {
    const count = $$('.sub-row-check:checked').length;
    $('#bulk-count').textContent = count;
    $('#btn-bulk-delete').classList.toggle('hidden', count === 0);
  }

  function renderSubscribers() {
    const q = $('#sub-search').value.trim().toLowerCase();
    const seg = $('#sub-filter-segment').value;
    const st = $('#sub-filter-status').value;

    const list = state.subscribers.filter(s =>
      (!q || s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q) || s.location.toLowerCase().includes(q)) &&
      (seg === 'all' || s.segment === seg) &&
      (st === 'all' || s.status === st)
    );

    $('#subscribers-tbody').innerHTML = list.map(s => `
      <tr>
        <td><input type="checkbox" class="sub-row-check" value="${s.id}" /></td>
        <td><code>${escapeHtml(s.id)}</code></td>
        <td><strong>${escapeHtml(s.name)}</strong></td>
        <td>${escapeHtml(s.email)}</td>
        <td>${escapeHtml(s.phone)}</td>
        <td>${escapeHtml(s.location)}</td>
        <td>${escapeHtml(s.joined)}</td>
        <td><span class="chip-soft">${escapeHtml(s.segment)}</span></td>
        <td>${statusBadge(s.status)}</td>
        <td>${s.consent && s.status !== 'Unsubscribed' ? '<span class="text-green"><i class="fa-solid fa-check"></i> Opted In</span>' : '<span class="text-red"><i class="fa-solid fa-ban"></i> Excluded</span>'}</td>
        <td>
          <div class="action-btns">
            <button class="btn btn-xs btn-outline" onclick="MarketAutoApp.editSubscriber('${s.id}')"><i class="fa-solid fa-pen"></i></button>
            <button class="btn btn-xs btn-danger" onclick="MarketAutoApp.deleteSubscriber('${s.id}')"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('');

    $$('.sub-row-check').forEach(cb => cb.addEventListener('change', updateBulkBar));
    $('#sub-select-all').checked = false;
    updateBulkBar();
  }

  function openSubscriberForm(existing = null) {
    const segs = ['New Customers', 'Regular Customers', 'Premium Customers', 'Inactive Customers', 'Festival Shoppers', 'Interested Customers'];
    openModal(existing ? 'Edit Subscriber' : 'Add New Subscriber', `
      <form id="sub-form">
        <div class="form-row-2">
          <div class="form-group"><label>Full Name</label><input type="text" id="sf-name" required value="${escapeHtml(existing?.name || '')}" /></div>
          <div class="form-group"><label>Email Address</label><input type="email" id="sf-email" required value="${escapeHtml(existing?.email || '')}" /></div>
        </div>
        <div class="form-row-2">
          <div class="form-group"><label>Phone Number</label><input type="tel" id="sf-phone" required value="${escapeHtml(existing?.phone || '+91 ')}" /></div>
          <div class="form-group"><label>City / Location</label><input type="text" id="sf-loc" required value="${escapeHtml(existing?.location || 'Coimbatore')}" /></div>
        </div>
        <div class="form-row-2">
          <div class="form-group"><label>Audience Segment</label><select id="sf-seg">${segs.map(g => `<option ${existing?.segment === g ? 'selected' : ''}>${g}</option>`).join('')}</select></div>
          <div class="form-group"><label>Subscription Status</label>
            <select id="sf-status">${['Subscribed', 'Unsubscribed', 'Pending'].map(st => `<option ${existing?.status === st ? 'selected' : ''}>${st}</option>`).join('')}</select>
          </div>
        </div>
        <label class="checkbox-label" style="margin-bottom:14px;">
          <input type="checkbox" id="sf-consent" ${existing ? (existing.consent ? 'checked' : '') : 'checked'} />
          <span>Explicit Email Marketing Consent Verified</span>
        </label>
        <button type="submit" class="btn btn-primary btn-block">${existing ? 'Update Subscriber' : 'Add Subscriber'}</button>
      </form>
    `);
    $('#sub-form').addEventListener('submit', e => {
      e.preventDefault();
      const status = $('#sf-status').value;
      const payload = {
        name: $('#sf-name').value.trim(),
        email: $('#sf-email').value.trim(),
        phone: $('#sf-phone').value.trim(),
        location: $('#sf-loc').value.trim(),
        segment: $('#sf-seg').value,
        status,
        consent: status === 'Unsubscribed' ? false : $('#sf-consent').checked
      };
      if (existing) Object.assign(existing, payload);
      else {
        state.subscribers.unshift({ id: 'SUB-' + (1001 + state.subscribers.length), joined: new Date().toISOString().slice(0, 10), ...payload });
        addNotification('New Subscriber', `${payload.name} (${payload.location}) added to ${payload.segment}.`);
      }
      saveState();
      closeModal();
      renderSubscribers();
      showToast('Subscriber saved!', 'success');
    });
  }

  // ==================== 5. ANALYTICS MODULE ====================
  function initAnalytics() {
    $('#analytics-campaign-select').addEventListener('change', renderAnalyticsDetails);
  }

  function renderAnalytics() {
    const sel = $('#analytics-campaign-select');
    const prev = sel.value;
    sel.innerHTML = `<option value="all">All Campaigns (Aggregate)</option>` +
      state.campaigns.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('');
    if (prev && [...sel.options].some(o => o.value === prev)) sel.value = prev;
    renderAnalyticsDetails();
  }

  function renderAnalyticsDetails() {
    const selectedId = $('#analytics-campaign-select').value;
    let m;
    if (selectedId === 'all') {
      m = state.campaigns.reduce((acc, c) => {
        Object.keys(acc).forEach(k => { acc[k] += (c.metrics[k] || 0); });
        return acc;
      }, { sent: 0, delivered: 0, opened: 0, clicked: 0, bounced: 0, unsubscribed: 0, conversions: 0 });
    } else {
      m = state.campaigns.find(c => c.id === selectedId)?.metrics || { sent: 0, delivered: 0, opened: 0, clicked: 0, bounced: 0, unsubscribed: 0, conversions: 0 };
    }

    const openRate = m.delivered ? ((m.opened / m.delivered) * 100).toFixed(2) : '0.00';
    const clickRate = m.delivered ? ((m.clicked / m.delivered) * 100).toFixed(2) : '0.00';
    const bounceRate = m.sent ? ((m.bounced / m.sent) * 100).toFixed(2) : '0.00';
    const convRate = m.delivered ? ((m.conversions / m.delivered) * 100).toFixed(2) : '0.00';

    const items = [
      { label: 'Emails Sent', val: m.sent.toLocaleString('en-IN'), sub: `Bounce Rate: ${bounceRate}%` },
      { label: 'Emails Delivered', val: m.delivered.toLocaleString('en-IN'), sub: `${m.bounced} Bounced` },
      { label: 'Opened Emails', val: m.opened.toLocaleString('en-IN'), sub: `Open Rate: ${openRate}%` },
      { label: 'Clicked Emails', val: m.clicked.toLocaleString('en-IN'), sub: `Click Rate: ${clickRate}%` },
      { label: 'Conversions', val: m.conversions.toLocaleString('en-IN'), sub: `Conv. Rate: ${convRate}%` },
      { label: 'Unsubscribed Users', val: m.unsubscribed.toLocaleString('en-IN'), sub: 'Auto-excluded' }
    ];

    $('#analytics-kpis').innerHTML = items.map(i => `
      <div class="stat-card">
        <div>
          <div class="stat-label">${i.label}</div>
          <div class="stat-value">${i.val}</div>
          <div class="stat-trend up">${i.sub}</div>
        </div>
        <div class="stat-icon"><i class="fa-solid fa-chart-simple"></i></div>
      </div>
    `).join('');

    const c = chartColors();
    destroyChart('anFunnel');
    charts.anFunnel = new Chart($('#chart-analytics-funnel'), {
      type: 'bar',
      data: {
        labels: ['Sent', 'Delivered', 'Opened', 'Clicked', 'Conversions'],
        datasets: [{ label: 'Volume', data: [m.sent, m.delivered, m.opened, m.clicked, m.conversions], backgroundColor: ['#9CA3AF', '#2563EB', '#DC2626', '#F59E0B', '#16A34A'], borderRadius: 6 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: c.text } }, y: { ticks: { color: c.text }, grid: { color: c.grid } } } }
    });

    const sentCamps = state.campaigns.filter(x => x.metrics.delivered > 0).slice(0, 6);
    destroyChart('anOpenCmp');
    charts.anOpenCmp = new Chart($('#chart-analytics-open-cmp'), {
      type: 'bar',
      data: {
        labels: sentCamps.map(x => x.name.split(' ').slice(0, 2).join(' ')),
        datasets: [{ label: 'Open Rate %', data: sentCamps.map(x => +((x.metrics.opened / x.metrics.delivered) * 100).toFixed(1)), backgroundColor: '#DC2626', borderRadius: 6 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: c.text } } }, scales: { x: { ticks: { color: c.text } }, y: { ticks: { color: c.text }, grid: { color: c.grid } } } }
    });

    destroyChart('anClickCmp');
    charts.anClickCmp = new Chart($('#chart-analytics-click-cmp'), {
      type: 'bar',
      data: {
        labels: sentCamps.map(x => x.name.split(' ').slice(0, 2).join(' ')),
        datasets: [{ label: 'Click Rate %', data: sentCamps.map(x => +((x.metrics.clicked / x.metrics.delivered) * 100).toFixed(1)), backgroundColor: '#F59E0B', borderRadius: 6 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: c.text } } }, scales: { x: { ticks: { color: c.text } }, y: { ticks: { color: c.text }, grid: { color: c.grid } } } }
    });

    destroyChart('anGrowth');
    charts.anGrowth = new Chart($('#chart-analytics-growth'), {
      type: 'line',
      data: {
        labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
          { label: 'New Subscribers', data: [1100, 1150, 1300, 1280, 1450, 1620], borderColor: '#DC2626', tension: 0.3 },
          { label: 'Conversions', data: [140, 165, 190, 220, 245, 290], borderColor: '#16A34A', tension: 0.3 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: c.text } } }, scales: { x: { ticks: { color: c.text } }, y: { ticks: { color: c.text }, grid: { color: c.grid } } } }
    });
  }

  // ==================== 6. AUTOMATION WORKFLOWS ====================
  function initWorkflows() {
    $('#btn-new-workflow').addEventListener('click', () => openWorkflowForm());
  }

  function renderWorkflows() {
    $('#workflows-list').innerHTML = state.workflows.map(w => `
      <div class="wf-item ${w.id === selectedWorkflowId ? 'active' : ''}" onclick="MarketAutoApp.selectWorkflow('${w.id}')">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <strong style="font-size:0.9rem;">${escapeHtml(w.name)}</strong>
          ${statusBadge(w.status)}
        </div>
        <span class="muted" style="font-size:0.76rem;">Runs: ${w.runs} • Conv: ${w.conversionRate}%</span>
      </div>
    `).join('');

    const wf = state.workflows.find(w => w.id === selectedWorkflowId) || state.workflows[0];
    if (!wf) {
      $('#workflow-canvas-header').innerHTML = '<h4>No workflows</h4>';
      $('#workflow-canvas').innerHTML = '';
      return;
    }
    selectedWorkflowId = wf.id;

    $('#workflow-canvas-header').innerHTML = `
      <div>
        <h4>${escapeHtml(wf.name)}</h4>
        <span class="muted" style="font-size:0.78rem;">Status: ${wf.status} • Total Executions: ${wf.runs}</span>
      </div>
      <div class="toolbar-actions wrap">
        <button class="btn btn-xs btn-primary" onclick="MarketAutoApp.simulateWorkflow('${wf.id}')"><i class="fa-solid fa-play"></i> Simulate Run</button>
        <button class="btn btn-xs btn-outline" onclick="MarketAutoApp.toggleWorkflow('${wf.id}')">${wf.status === 'Active' ? 'Disable' : 'Enable'}</button>
        <button class="btn btn-xs btn-outline" onclick="MarketAutoApp.addWorkflowStep('${wf.id}')"><i class="fa-solid fa-plus"></i> Add Step</button>
        <button class="btn btn-xs btn-danger" onclick="MarketAutoApp.deleteWorkflow('${wf.id}')"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;

    const icons = { trigger: 'fa-bolt', delay: 'fa-clock', condition: 'fa-code-branch', email: 'fa-envelope', end: 'fa-flag-checkered' };
    $('#workflow-canvas').innerHTML = wf.steps.map((s, idx) => `
      <div class="wf-node ${s.type}">
        <div style="display:flex;align-items:center;gap:10px;">
          <i class="fa-solid ${icons[s.type] || 'fa-circle'} text-red"></i>
          <div>
            <span style="font-size:0.7rem;text-transform:uppercase;color:var(--text-muted);font-weight:700;">${s.type}</span>
            <div style="font-weight:600;font-size:0.9rem;">${escapeHtml(s.label)}</div>
          </div>
        </div>
        ${s.type !== 'end' ? `<button class="btn btn-xs btn-outline" onclick="MarketAutoApp.editWorkflowStep('${wf.id}', ${idx})"><i class="fa-solid fa-pen"></i></button>` : ''}
      </div>
      ${idx < wf.steps.length - 1 ? '<div class="wf-arrow"><i class="fa-solid fa-arrow-down"></i></div>' : ''}
    `).join('');
  }

  function openWorkflowForm() {
    openModal('Create Automation Workflow', `
      <form id="wf-form">
        <div class="form-group"><label>Workflow Name</label><input type="text" id="wf-name" required placeholder="e.g., Diwali VIP Follow-up" /></div>
        <div class="form-group"><label>Trigger Event</label>
          <select id="wf-trigger">
            <option>New Subscriber Joined</option>
            <option>Landing Page Form Submitted</option>
            <option>Checkout Abandoned</option>
            <option>Segment: Festival Shoppers</option>
          </select>
        </div>
        <div class="form-group"><label>Initial Delay</label>
          <select id="wf-delay"><option>Wait 1 Hour</option><option>Wait 1 Day</option><option>Wait 3 Days</option></select>
        </div>
        <div class="form-group"><label>Email Action</label><input type="text" id="wf-email" required value="Send Welcome to SouthStar Email" /></div>
        <button type="submit" class="btn btn-primary btn-block">Create Workflow</button>
      </form>
    `);
    $('#wf-form').addEventListener('submit', e => {
      e.preventDefault();
      const wf = {
        id: 'WF-' + Date.now().toString().slice(-4),
        name: $('#wf-name').value.trim(),
        status: 'Active',
        runs: 0,
        conversionRate: 0,
        steps: [
          { type: 'trigger', label: $('#wf-trigger').value },
          { type: 'delay', label: $('#wf-delay').value },
          { type: 'email', label: $('#wf-email').value.trim() },
          { type: 'end', label: 'End Workflow' }
        ]
      };
      state.workflows.unshift(wf);
      selectedWorkflowId = wf.id;
      saveState();
      closeModal();
      renderWorkflows();
      addNotification('Workflow Activated', `${wf.name} created and enabled.`);
      showToast('Workflow created!', 'success');
    });
  }

  // ==================== 7. LANDING PAGES ====================
  function initLandingPages() {
    $('#btn-new-lp').addEventListener('click', () => openLPForm());
  }

  function renderLandingPages() {
    $('#landing-pages-grid').innerHTML = state.landingPages.map(lp => `
      <div class="lp-card">
        <img src="${escapeHtml(lp.image)}" alt="${escapeHtml(lp.title)}" class="lp-thumb" />
        <div class="lp-body">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong>${escapeHtml(lp.title)}</strong>
              ${statusBadge(lp.published ? 'Published' : 'Unpublished')}
            </div>
            <p class="muted" style="font-size:0.82rem;">${escapeHtml(lp.heading)}</p>
            <div style="margin-top:8px;font-size:0.78rem;" class="muted">Visits: ${lp.visits.toLocaleString('en-IN')} • Signups: ${lp.conversions}</div>
          </div>
          <div class="lp-actions">
            <button class="btn btn-xs btn-primary" onclick="MarketAutoApp.previewLP('${lp.id}')"><i class="fa-regular fa-eye"></i> Preview</button>
            <button class="btn btn-xs btn-outline" onclick="MarketAutoApp.editLP('${lp.id}')"><i class="fa-solid fa-pen"></i> Edit</button>
            <button class="btn btn-xs btn-outline" onclick="MarketAutoApp.toggleLP('${lp.id}')">${lp.published ? 'Unpublish' : 'Publish'}</button>
            <button class="btn btn-xs btn-danger" onclick="MarketAutoApp.deleteLP('${lp.id}')"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function openLPForm(existing = null) {
    openModal(existing ? 'Edit Landing Page' : 'Create Landing Page', `
      <form id="lp-form">
        <div class="form-group"><label>Page Title</label><input type="text" id="lp-title" required value="${escapeHtml(existing?.title || '')}" /></div>
        <div class="form-group"><label>Hero Heading</label><input type="text" id="lp-heading" required value="${escapeHtml(existing?.heading || '')}" /></div>
        <div class="form-group"><label>Description</label><textarea id="lp-desc" rows="2" required>${escapeHtml(existing?.description || '')}</textarea></div>
        <div class="form-row-2">
          <div class="form-group"><label>Banner Image</label>
            <select id="lp-img">
              <option value="assets/images/pongal-banner.svg" ${existing?.image?.includes('pongal') ? 'selected' : ''}>Pongal Banner</option>
              <option value="assets/images/summer-banner.svg" ${existing?.image?.includes('summer') ? 'selected' : ''}>Summer Sale Banner</option>
              <option value="assets/images/product-banner.svg" ${existing?.image?.includes('product') ? 'selected' : ''}>Product Launch Banner</option>
              <option value="assets/images/newsletter-banner.svg" ${existing?.image?.includes('newsletter') ? 'selected' : ''}>Newsletter Banner</option>
            </select>
          </div>
          <div class="form-group"><label>CTA Button Label</label><input type="text" id="lp-cta" required value="${escapeHtml(existing?.ctaText || 'Get Started')}" /></div>
        </div>
        <div class="form-group"><label>Footer Text</label><input type="text" id="lp-footer" required value="${escapeHtml(existing?.footer || '© 2026 SouthStar Digital Marketing Solutions')}" /></div>
        <button type="submit" class="btn btn-primary btn-block">${existing ? 'Save Landing Page' : 'Create Landing Page'}</button>
      </form>
    `);
    $('#lp-form').addEventListener('submit', e => {
      e.preventDefault();
      const payload = {
        title: $('#lp-title').value.trim(),
        heading: $('#lp-heading').value.trim(),
        description: $('#lp-desc').value.trim(),
        image: $('#lp-img').value,
        ctaText: $('#lp-cta').value.trim(),
        footer: $('#lp-footer').value.trim()
      };
      if (existing) Object.assign(existing, payload);
      else state.landingPages.unshift({ id: 'LP-' + Date.now().toString().slice(-3), ...payload, features: ['Fast Setup', 'Mobile Ready', 'Instant Analytics'], published: true, visits: 0, conversions: 0 });
      saveState();
      closeModal();
      renderLandingPages();
      showToast('Landing page saved!', 'success');
    });
  }

  // ==================== 8. REPORTS MODULE ====================
  let currentReportRows = [];

  function initReports() {
    $('#btn-generate-report').addEventListener('click', generateReport);
    $('#btn-export-report-csv').addEventListener('click', () => {
      if (!currentReportRows.length) return;
      downloadCSV('marketauto-report.csv', currentReportRows);
      showToast('Report exported to CSV!', 'success');
    });
    $('#btn-print-report').addEventListener('click', () => window.print());
    $('#roi-calculator-form').addEventListener('submit', e => {
      e.preventDefault();
      renderROICalc();
    });
  }

  function renderReportsModule() {
    const sel = $('#report-campaign-filter');
    sel.innerHTML = '<option value="all">All Campaigns</option>' + state.campaigns.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('');
    generateReport();
    renderROICalc();
  }

  function generateReport() {
    const type = $('#report-type').value;
    const range = $('#report-date-range').value;
    const campId = $('#report-campaign-filter').value;
    $('#report-output-title').textContent = `${type} (${range})`;
    $('#report-generated-at').textContent = 'Generated: ' + new Date().toLocaleTimeString('en-IN');

    const camps = campId === 'all' ? state.campaigns : state.campaigns.filter(c => c.id === campId);
    const totalRev = camps.reduce((s, c) => s + (c.metrics.revenue || 0), 0);
    const totalSent = camps.reduce((s, c) => s + (c.metrics.sent || 0), 0);
    const totalConv = camps.reduce((s, c) => s + (c.metrics.conversions || 0), 0);

    $('#report-summary-cards').innerHTML = `
      <div class="mini-metric"><span>Campaigns Included</span><strong>${camps.length}</strong></div>
      <div class="mini-metric"><span>Total Emails Sent</span><strong>${totalSent.toLocaleString('en-IN')}</strong></div>
      <div class="mini-metric"><span>Total Conversions</span><strong>${totalConv.toLocaleString('en-IN')}</strong></div>
      <div class="mini-metric"><span>Attributed Revenue</span><strong class="text-green">${formatINR(totalRev)}</strong></div>
    `;

    $('#report-thead').innerHTML = '<tr><th>Campaign</th><th>Type</th><th>Sent</th><th>Opened</th><th>Conversions</th><th>Revenue (₹)</th></tr>';
    currentReportRows = [['Campaign', 'Type', 'Sent', 'Opened', 'Conversions', 'Revenue (INR)']];

    $('#report-tbody').innerHTML = camps.map(c => {
      currentReportRows.push([c.name, c.type, c.metrics.sent, c.metrics.opened, c.metrics.conversions, c.metrics.revenue]);
      return `<tr>
        <td><strong>${escapeHtml(c.name)}</strong></td>
        <td>${escapeHtml(c.type)}</td>
        <td>${c.metrics.sent.toLocaleString('en-IN')}</td>
        <td>${c.metrics.opened.toLocaleString('en-IN')}</td>
        <td>${c.metrics.conversions.toLocaleString('en-IN')}</td>
        <td>${formatINR(c.metrics.revenue)}</td>
      </tr>`;
    }).join('');
  }

  function renderROICalc() {
    const rev = Number($('#roi-revenue').value) || 0;
    const cost = Number($('#roi-cost').value) || 1;
    const profit = rev - cost;
    const roi = ((profit / cost) * 100).toFixed(2);
    $('#roi-calc-result').innerHTML = `
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span>Net Profit:</span><strong>${formatINR(profit)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span>Marketing ROI:</span><strong class="${roi >= 0 ? 'text-green' : 'text-red'}" style="font-size:1.2rem;">${roi}%</strong></div>
    `;
  }

  // ==================== 9. USER MANAGEMENT ====================
  function initUsers() {
    $('#btn-new-user').addEventListener('click', () => openUserForm());
  }

  function renderUsers() {
    $('#users-tbody').innerHTML = state.users.map(u => `
      <tr>
        <td><div style="display:flex;align-items:center;gap:10px;"><div class="avatar-circle sm">${getInitials(u.name)}</div><strong>${escapeHtml(u.name)}</strong></div></td>
        <td>${escapeHtml(u.email)}</td>
        <td><span class="chip-soft">${escapeHtml(u.role)}</span></td>
        <td>${escapeHtml(u.title)}</td>
        <td>${escapeHtml(u.location)}</td>
        <td>${statusBadge(u.status)}</td>
        <td>
          <div class="action-btns">
            <button class="btn btn-xs btn-outline" onclick="MarketAutoApp.viewUser('${u.id}')"><i class="fa-regular fa-id-card"></i></button>
            <button class="btn btn-xs btn-outline" onclick="MarketAutoApp.editUser('${u.id}')"><i class="fa-solid fa-pen"></i></button>
            <button class="btn btn-xs btn-outline" onclick="MarketAutoApp.toggleUser('${u.id}')">${u.status === 'Active' ? 'Deactivate' : 'Activate'}</button>
            <button class="btn btn-xs btn-danger" onclick="MarketAutoApp.deleteUser('${u.id}')"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  function openUserForm(existing = null) {
    const roles = ['Administrator', 'Marketing Manager', 'Campaign Executive', 'Analyst'];
    openModal(existing ? 'Edit Team Member' : 'Add Team Member', `
      <form id="user-form">
        <div class="form-row-2">
          <div class="form-group"><label>Full Name</label><input type="text" id="uf-name" required value="${escapeHtml(existing?.name || '')}" /></div>
          <div class="form-group"><label>Email</label><input type="email" id="uf-email" required value="${escapeHtml(existing?.email || '')}" /></div>
        </div>
        <div class="form-row-2">
          <div class="form-group"><label>Role</label><select id="uf-role">${roles.map(r => `<option ${existing?.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
          <div class="form-group"><label>Job Title</label><input type="text" id="uf-title" required value="${escapeHtml(existing?.title || 'Marketing Executive')}" /></div>
        </div>
        <div class="form-row-2">
          <div class="form-group"><label>Location</label><input type="text" id="uf-loc" required value="${escapeHtml(existing?.location || 'Coimbatore, TN')}" /></div>
          <div class="form-group"><label>Password (Demo)</label><input type="text" id="uf-pass" required value="${escapeHtml(existing?.password || 'demo123')}" /></div>
        </div>
        <button type="submit" class="btn btn-primary btn-block">${existing ? 'Update Member' : 'Add Team Member'}</button>
      </form>
    `);
    $('#user-form').addEventListener('submit', e => {
      e.preventDefault();
      const payload = {
        name: $('#uf-name').value.trim(),
        email: $('#uf-email').value.trim(),
        role: $('#uf-role').value,
        title: $('#uf-title').value.trim(),
        location: $('#uf-loc').value.trim(),
        password: $('#uf-pass').value
      };
      if (existing) Object.assign(existing, payload);
      else state.users.push({ id: 'USR-' + String(state.users.length + 1).padStart(3, '0'), phone: '+91 98422 10000', status: 'Active', ...payload });
      saveState();
      closeModal();
      renderUsers();
      showToast('Team member saved!', 'success');
    });
  }

  // ==================== PUBLIC ACTION HANDLERS (FOR INLINE ONCLICK) ====================
  window.MarketAutoApp = {
    launchCampaign(id) {
      const c = state.campaigns.find(x => x.id === id);
      if (!c) return;
      const eligible = state.subscribers.filter(s => s.status === 'Subscribed' && s.consent && (c.audience === 'All Subscribed' || s.segment === c.audience));
      const excluded = state.subscribers.filter(s => s.status === 'Unsubscribed' || !s.consent).length;
      const simSent = Math.max(eligible.length * 120, 450);
      const simDelivered = Math.round(simSent * 0.975);
      const simOpened = Math.round(simDelivered * 0.44);
      const simClicked = Math.round(simDelivered * 0.19);
      const simConv = Math.round(simDelivered * 0.032);
      const simRev = simConv * 680;

      c.status = 'Completed';
      c.metrics.sent += simSent;
      c.metrics.delivered += simDelivered;
      c.metrics.opened += simOpened;
      c.metrics.clicked += simClicked;
      c.metrics.bounced += (simSent - simDelivered);
      c.metrics.conversions += simConv;
      c.metrics.revenue += simRev;

      state.baseline.emailsSent += simSent;
      state.baseline.conversions += simConv;
      state.baseline.revenue += simRev;

      saveState();
      renderCampaigns();
      addNotification('Campaign Completed', `"${c.name}" simulated ${simSent.toLocaleString('en-IN')} sends (${excluded} unsubscribed excluded).`);
      showToast(`Simulated launch complete! ${simSent.toLocaleString('en-IN')} emails sent (unsubscribed contacts excluded).`, 'success');
    },
    editCampaign(id) {
      const c = state.campaigns.find(x => x.id === id);
      if (c) openCampaignForm(c);
    },
    duplicateCampaign(id) {
      const c = state.campaigns.find(x => x.id === id);
      if (!c) return;
      const copy = JSON.parse(JSON.stringify(c));
      copy.id = 'CMP-2026-' + String(state.campaigns.length + 1).padStart(2, '0');
      copy.name = c.name + ' (Copy)';
      copy.status = 'Draft';
      copy.metrics = { sent: 0, delivered: 0, opened: 0, clicked: 0, bounced: 0, unsubscribed: 0, conversions: 0, revenue: 0 };
      state.campaigns.unshift(copy);
      saveState();
      renderCampaigns();
      showToast('Campaign duplicated!', 'success');
    },
    togglePauseCampaign(id) {
      const c = state.campaigns.find(x => x.id === id);
      if (!c) return;
      c.status = c.status === 'In Progress' ? 'Scheduled' : 'In Progress';
      saveState();
      renderCampaigns();
      showToast(`Campaign status set to ${c.status}.`, 'info');
    },
    deleteCampaign(id) {
      confirmDialog('Delete Campaign', 'Are you sure you want to delete this campaign?', () => {
        state.campaigns = state.campaigns.filter(x => x.id !== id);
        saveState();
        renderCampaigns();
        showToast('Campaign deleted.', 'info');
      });
    },
    previewTemplate(id) {
      const t = state.templates.find(x => x.id === id);
      if (!t) return;
      const rendered = t.html.replace(/\{\{name\}\}/g, 'Suresh Kumar');
      openPreviewModal(`Template Preview — ${t.name}`, `
        <div style="margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div><strong>Subject:</strong> ${escapeHtml(t.subject)}</div>
          <button class="btn btn-xs btn-primary" onclick="MarketAutoApp.sendTestEmail('${t.id}')"><i class="fa-solid fa-paper-plane"></i> Send Test Email (Simulated)</button>
        </div>
        <div style="border:1px solid var(--border);border-radius:12px;padding:16px;background:#fff;">${rendered}</div>
      `);
    },
    sendTestEmail(id) {
      const t = state.templates.find(x => x.id === id);
      showToast(`Simulated test email "${t?.name}" sent to ${currentUser.email}.`, 'success');
    },
    editTemplate(id) {
      const t = state.templates.find(x => x.id === id);
      if (t) openTemplateForm(t);
    },
    duplicateTemplate(id) {
      const t = state.templates.find(x => x.id === id);
      if (!t) return;
      state.templates.unshift({ ...t, id: 'TPL-' + Date.now().toString().slice(-4), name: t.name + ' (Copy)', modified: new Date().toISOString().slice(0, 10) });
      saveState();
      renderTemplates();
      showToast('Template duplicated!', 'success');
    },
    deleteTemplate(id) {
      confirmDialog('Delete Template', 'Remove this email template?', () => {
        state.templates = state.templates.filter(x => x.id !== id);
        saveState();
        renderTemplates();
        showToast('Template deleted.', 'info');
      });
    },
    editSubscriber(id) {
      const s = state.subscribers.find(x => x.id === id);
      if (s) openSubscriberForm(s);
    },
    deleteSubscriber(id) {
      confirmDialog('Delete Subscriber', 'Remove this subscriber from CRM?', () => {
        state.subscribers = state.subscribers.filter(x => x.id !== id);
        saveState();
        renderSubscribers();
        showToast('Subscriber deleted.', 'info');
      });
    },
    selectWorkflow(id) {
      selectedWorkflowId = id;
      renderWorkflows();
    },
    toggleWorkflow(id) {
      const w = state.workflows.find(x => x.id === id);
      if (!w) return;
      w.status = w.status === 'Active' ? 'Paused' : 'Active';
      saveState();
      renderWorkflows();
      showToast(`Workflow ${w.status}.`, 'info');
    },
    simulateWorkflow(id) {
      const w = state.workflows.find(x => x.id === id);
      if (!w) return;
      w.runs += 25;
      saveState();
      renderWorkflows();
      addNotification('Workflow Executed', `Simulated 25 contacts through "${w.name}".`);
      showToast(`Simulated execution for "${w.name}" (+25 runs).`, 'success');
    },
    addWorkflowStep(id) {
      const w = state.workflows.find(x => x.id === id);
      if (!w) return;
      openModal('Add Workflow Step', `
        <form id="wf-step-form">
          <div class="form-group"><label>Step Type</label>
            <select id="wfs-type"><option value="delay">Delay</option><option value="condition">Condition</option><option value="email">Email Action</option></select>
          </div>
          <div class="form-group"><label>Step Description</label><input type="text" id="wfs-label" required placeholder="e.g., Wait 2 Days" /></div>
          <button type="submit" class="btn btn-primary btn-block">Insert Step</button>
        </form>
      `);
      $('#wf-step-form').addEventListener('submit', e => {
        e.preventDefault();
        w.steps.splice(w.steps.length - 1, 0, { type: $('#wfs-type').value, label: $('#wfs-label').value.trim() });
        saveState();
        closeModal();
        renderWorkflows();
        showToast('Workflow step added!', 'success');
      });
    },
    editWorkflowStep(id, idx) {
      const w = state.workflows.find(x => x.id === id);
      if (!w || !w.steps[idx]) return;
      openModal('Configure Step', `
        <form id="wf-edit-step">
          <div class="form-group"><label>Step Label</label><input type="text" id="wfes-label" required value="${escapeHtml(w.steps[idx].label)}" /></div>
          <button type="submit" class="btn btn-primary btn-block">Update Step</button>
        </form>
      `);
      $('#wf-edit-step').addEventListener('submit', e => {
        e.preventDefault();
        w.steps[idx].label = $('#wfes-label').value.trim();
        saveState();
        closeModal();
        renderWorkflows();
      });
    },
    deleteWorkflow(id) {
      confirmDialog('Delete Workflow', 'Delete this automation workflow?', () => {
        state.workflows = state.workflows.filter(x => x.id !== id);
        selectedWorkflowId = state.workflows[0]?.id || null;
        saveState();
        renderWorkflows();
        showToast('Workflow deleted.', 'info');
      });
    },
    previewLP(id) {
      const lp = state.landingPages.find(x => x.id === id);
      if (!lp) return;
      openPreviewModal(`Landing Page Preview — ${lp.title}`, `
        <div style="border:1px solid var(--border);border-radius:14px;overflow:hidden;background:var(--surface);">
          <img src="${escapeHtml(lp.image)}" alt="${escapeHtml(lp.title)}" style="width:100%;max-height:220px;object-fit:cover;" />
          <div style="padding:24px;text-align:center;">
            <h2 style="margin-bottom:10px;">${escapeHtml(lp.heading)}</h2>
            <p class="muted" style="max-width:560px;margin:0 auto 18px;">${escapeHtml(lp.description)}</p>
            <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:20px;">
              ${(lp.features || []).map(f => `<span class="chip-soft"><i class="fa-solid fa-check"></i> ${escapeHtml(f)}</span>`).join('')}
            </div>
            <form id="lp-preview-signup" style="max-width:420px;margin:0 auto;display:flex;gap:8px;flex-wrap:wrap;">
              <input type="email" id="lp-sub-email" required placeholder="Enter your email address" style="flex:1;padding:10px 12px;border-radius:8px;border:1px solid var(--border);" />
              <button type="submit" class="btn btn-primary">${escapeHtml(lp.ctaText)}</button>
            </form>
          </div>
          <div style="padding:14px;background:var(--surface-alt);text-align:center;font-size:0.78rem;" class="muted">${escapeHtml(lp.footer)}</div>
        </div>
      `);
      $('#lp-preview-signup').addEventListener('submit', e => {
        e.preventDefault();
        const email = $('#lp-sub-email').value.trim();
        lp.conversions += 1;
        state.subscribers.unshift({
          id: 'SUB-' + (1001 + state.subscribers.length),
          name: email.split('@')[0], email, phone: '+91 98400 12345', location: 'Coimbatore',
          joined: new Date().toISOString().slice(0, 10), segment: 'New Customers', status: 'Subscribed', consent: true
        });
        saveState();
        renderLandingPages();
        showToast('Simulated signup captured & added to Subscribers!', 'success');
        $('#preview-modal').classList.add('hidden');
      });
    },
    editLP(id) {
      const lp = state.landingPages.find(x => x.id === id);
      if (lp) openLPForm(lp);
    },
    toggleLP(id) {
      const lp = state.landingPages.find(x => x.id === id);
      if (!lp) return;
      lp.published = !lp.published;
      saveState();
      renderLandingPages();
      showToast(`Landing page ${lp.published ? 'Published' : 'Unpublished'}.`, 'info');
    },
    deleteLP(id) {
      confirmDialog('Delete Landing Page', 'Remove this landing page?', () => {
        state.landingPages = state.landingPages.filter(x => x.id !== id);
        saveState();
        renderLandingPages();
        showToast('Landing page deleted.', 'info');
      });
    },
    viewUser(id) {
      const u = state.users.find(x => x.id === id);
      if (!u) return;
      openModal('Team Member Profile', `
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:16px;">
          <div class="avatar-circle" style="width:52px;height:52px;font-size:1.1rem;">${getInitials(u.name)}</div>
          <div><h4>${escapeHtml(u.name)}</h4><span class="chip-soft">${escapeHtml(u.role)}</span></div>
        </div>
        <div class="list-stack">
          <div class="list-row"><span>Title</span><strong>${escapeHtml(u.title)}</strong></div>
          <div class="list-row"><span>Email</span><strong>${escapeHtml(u.email)}</strong></div>
          <div class="list-row"><span>Phone</span><strong>${escapeHtml(u.phone)}</strong></div>
          <div class="list-row"><span>Location</span><strong>${escapeHtml(u.location)}</strong></div>
          <div class="list-row"><span>Status</span>${statusBadge(u.status)}</div>
        </div>
      `);
    },
    editUser(id) {
      const u = state.users.find(x => x.id === id);
      if (u) openUserForm(u);
    },
    toggleUser(id) {
      const u = state.users.find(x => x.id === id);
      if (!u) return;
      if (u.id === currentUser.id) return showToast('You cannot deactivate your own active session.', 'warning');
      u.status = u.status === 'Active' ? 'Inactive' : 'Active';
      saveState();
      renderUsers();
      showToast(`User ${u.status}.`, 'info');
    },
    deleteUser(id) {
      if (id === currentUser.id) return showToast('Cannot delete the currently logged-in user.', 'warning');
      confirmDialog('Delete User', 'Remove this team member?', () => {
        state.users = state.users.filter(x => x.id !== id);
        saveState();
        renderUsers();
        showToast('User removed.', 'info');
      });
    }
  };

  // ==================== BOOTSTRAP ====================
  function bootstrap() {
    applyTheme();
    initAuth();
    initShellEvents();
    initDashboard();
    initCampaigns();
    initTemplates();
    initSubscribers();
    initAnalytics();
    initWorkflows();
    initLandingPages();
    initReports();
    initUsers();

    if (currentUser) {
      enterApp();
    }
  }

  document.addEventListener('DOMContentLoaded', bootstrap);
})();

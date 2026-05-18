# Inquiry Automation — How It Works

**Project:** WorkNest Interiors  
**Prepared For:** Riya (Maintenance & Operations)  
**Last Updated:** 2026-05-18

---

## 1. Overview
This document explains the automated inquiry workflow for the WorkNest Interiors Contact Form. The system is designed to instantly acknowledge the customer and notify the team the moment a lead submits the form, requiring **zero manual intervention**.

## 2. Tools & Platforms Used
* **Frontend:** HTML/CSS/JavaScript (Website Contact Form)
* **Backend Automation:** Google Apps Script
* **Data Storage:** Google Sheets
* **Email Delivery:** Google Workspace (Gmail / MailApp)

## 3. Step-by-Step Workflow Sequence
1. **Trigger:** A customer visits `contact.html` and clicks the **"Submit Inquiry"** button.
2. **Data Transmission:** The browser securely sends the form data (Name, Email, Product, etc.) to our custom Google Apps Script Web App URL via a POST request.
3. **Data Storage:** The Apps Script instantly receives the data and appends it as a new row in the designated Google Sheet.
4. **Action 1 (Customer Acknowledgment):** The script dynamically pulls the customer's *First Name* and *Product of Interest*. It instantly sends a personalized, friendly email to the customer confirming receipt.
5. **Action 2 (Team Notification):** The script bundles all the form fields into a clean, 5-second scannable format and sends a notification email to `team@worknest.in`.
6. **Confirmation:** The customer sees a success message on the website.

## 4. Where Customer Data is Stored
All inquiries are permanently logged in the **WorkNest Inquiries Google Sheet**. Each row contains the timestamp, customer details, product selected, and any additional notes provided.

## 5. Daily Checks for the Team
* **Check the Inbox:** Ensure `team@worknest.in` is being monitored for new lead notification emails.
* **Review the Google Sheet:** The Google Sheet serves as the master database. Check it daily to track lead volume, follow-ups, and ensure no emails were missed.

## 6. Troubleshooting Guidance
If the automation fails (e.g., customers aren't getting emails or data isn't saving):

* **Issue: "Emails are not sending but data is in the sheet."**
  * *Fix:* Check the Google account running the Apps Script. Ensure the account hasn't hit its daily email sending limit (100 for free Gmail, 1,500 for Google Workspace).
* **Issue: "Nothing is happening. Form shows an error on the website."**
  * *Fix:* Ensure the Google Apps Script Web App URL inside `contact.html` (line 40) matches the current "Deployed" URL. If the script was edited, Riya must click **Deploy > Manage Deployments > Edit > Create New Version** for changes to take effect.
* **Issue: "Missing fields in the notification email."**
  * *Fix:* Do not change the `name="..."` attributes in the HTML form without also updating the corresponding `e.parameter` values in the Google Apps Script.

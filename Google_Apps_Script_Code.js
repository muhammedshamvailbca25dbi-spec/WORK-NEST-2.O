function doPost(e) {
  try {
    // 1. Get the active sheet where the script is attached
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // 2. Extract form data securely (works with FormData)
    var fullName = e.parameter.fullName || "";
    var email = e.parameter.email || "";
    var phone = e.parameter.phone || "";
    var product = e.parameter.product || "";
    var city = e.parameter.city || "";
    var units = e.parameter.units || "";
    var details = e.parameter.details || "None"; // Defaults to "None" if empty
    
    var timestamp = new Date();
    
    // 3. Append to Google Sheet (Day 8 functionality preserved)
    sheet.appendRow([timestamp, fullName, email, phone, product, city, units, details]);
    
    // 4. Extract First Name for the dynamic customer email
    var firstName = fullName.split(" ")[0];
    if (!firstName) firstName = "there";
    
    // 5. TASK 1: Send Customer Acknowledgement Email
    // Rules: Greet by First Name, Mention Product, Under 100 words, Human tone, Sign-off: Anand / WorkNest Team
    var customerSubject = "We received your inquiry - WorkNest Interiors";
    var customerBody = "Hi " + firstName + ",\n\n" +
                       "Thanks for your interest in the " + product + ". Someone from our team will get back to you within 24 hours with pricing and delivery details.\n\n" +
                       "Anand\n" +
                       "WorkNest Team";
                       
    MailApp.sendEmail({
      to: email,
      subject: customerSubject,
      body: customerBody,
      name: "WorkNest Team"
    });
    
    // 6. TASK 2: Send Team Notification Email
    // Rules: Send to team@worknest.in, specific Subject format, strict scannable Body format
    var teamEmail = "mohdshamvail@gmail.com"; // NOTE: During testing, change this to your own email to take screenshots!
    var teamSubject = "New Inquiry — " + product + " — " + fullName;
    var teamBody = "Name: " + fullName + "\n" +
                   "Email: " + email + "\n" +
                   "Phone: " + phone + "\n" +
                   "Product: " + product + "\n" +
                   "City: " + city + "\n" +
                   "Units: " + units + "\n" +
                   "Notes: " + details;
                   
    MailApp.sendEmail({
      to: teamEmail,
      subject: teamSubject,
      body: teamBody,
      name: "WorkNest Automations"
    });
    
    // 7. Return CORS-friendly success JSON to the website
    return ContentService
      .createTextOutput(JSON.stringify({"result":"success", "message": "Inquiry submitted and emails sent"}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch(error) {
    // Return error response gracefully
    return ContentService
      .createTextOutput(JSON.stringify({"result":"error", "error": error.message}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

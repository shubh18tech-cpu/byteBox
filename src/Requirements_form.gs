/**
 * Simple Client Website Requirements Form
 * Creates a Google Form in your Google Drive.
 *
 * Setup:
 * 1. Open https://script.new while signed into your Google account.
 * 2. Delete the sample code and paste this entire file's contents.
 * 3. Click Run and select createClientRequirementsForm.
 * 4. Approve Google's permission prompt.
 * 5. Open the execution log to get the Form edit link and client link.
 */

function createClientRequirementsForm() {
  var form = FormApp.create('Website Project Details');
  form.setDescription(
    'Please share a few details about your business and the website you need. ' +
    'I will confirm the final price, features, and timeline with you separately.'
  );
  form.setConfirmationMessage(
    'Thank you! I have received your details and will contact you to confirm the website scope, price, and timeline.'
  );
  form.setCollectEmail(false);

  form.addTextItem()
    .setTitle('Your name')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Business / brand name')
    .setRequired(true);

  form.addTextItem()
    .setTitle('WhatsApp number')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Email address (optional)')
    .setRequired(false);

  form.addTextItem()
    .setTitle('Instagram / Facebook / existing website link (if any)')
    .setRequired(false);

  form.addMultipleChoiceItem()
    .setTitle('What do you mainly need the website for?')
    .setChoiceValues([
      'Show my services',
      'Show my portfolio / previous work',
      'Show products / catalogue',
      'Get customer enquiries',
      'Share business information',
      'Other'
    ])
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('Which sections do you need?')
    .setChoiceValues([
      'Home',
      'About',
      'Services / Products',
      'Portfolio / Gallery',
      'Pricing',
      'Contact'
    ])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Briefly describe your business and services')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Share 1–2 website designs you like (optional)')
    .setRequired(false);

  form.addMultipleChoiceItem()
    .setTitle('Do you have a logo, photos, and website text ready?')
    .setChoiceValues([
      'Yes, everything is ready',
      'Some items are ready',
      'No, I need help arranging them'
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Do you already have a domain name or hosting?')
    .setChoiceValues([
      'Both',
      'Domain only',
      'Hosting only',
      'Neither',
      'Not sure'
    ])
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('Which contact options should the website have?')
    .setChoiceValues([
      'WhatsApp button',
      'Call button',
      'Enquiry form',
      'Google Maps location',
      'Social media links'
    ])
    .setRequired(true);

  form.addDateItem()
    .setTitle('When would you like the website to be ready?')
    .setRequired(false);

  form.addParagraphTextItem()
    .setTitle('Anything else I should know? (optional)')
    .setRequired(false);

  Logger.log('FORM EDIT LINK: ' + form.getEditUrl());
  Logger.log('CLIENT FORM LINK: ' + form.getPublishedUrl());
}

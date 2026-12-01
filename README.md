# Luxury Rental Iceland

A static site for a quiet-luxury rental platform in Iceland: private villas, signature experiences, and bespoke journeys.

All villas, lodges, rates and journeys shown on the site are sample content, and are marked as such.

## Forms

Property listings (`list-property.html`) and enquiry forms are emailed to [saga@rekstrarlausnir.is](mailto:saga@rekstrarlausnir.is) through [FormSubmit](https://formsubmit.co). Host listings are also saved in the browser (`localStorage`). Photo fields record filenames only; files are not uploaded.

The first submission to that address sends a one-time activation email. Until the link in that message is confirmed, FormSubmit holds submissions (for 30 days) instead of delivering them.

The forms do not take payments or create bookings. No telephone number is listed.

## Local preview

```bash
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765`.

## Images

Photographs of sample houses, lodges and experiences are generated illustrative images, not pictures of real bookable properties. They are marked on the site with “Illustrative image” / “Myndskreyting”, in addition to the existing sample labels.

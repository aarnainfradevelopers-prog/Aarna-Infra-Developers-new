const fs = require('fs');
const path = require('path');

// The base64 image data from the logo provided
// This will be replaced with actual base64 data
const base64Image = `YOUR_BASE64_IMAGE_DATA_HERE`;

// Remove the data:image/png;base64, prefix if present
const base64Data = base64Image.replace(/^data:image\/\w+;base64,/, '');
const buffer = Buffer.from(base64Data, 'base64');

// Save to multiple locations
const locations = [
  path.join(__dirname, 'public', 'aarna-logo.png'),
  path.join(__dirname, 'public', 'favicon.ico'),
  path.join(__dirname, 'public', 'apple-touch-icon.png')
];

locations.forEach((location) => {
  fs.writeFileSync(location, buffer);
  console.log(`Saved logo to: ${location}`);
});

console.log('Logo saved successfully!');

# Google Drive Integration Setup

## Overview
The Link in Bio Builder now includes Google Drive integration for profile image uploads with advanced image positioning controls.

## Features Implemented

### ✅ Image Upload & Positioning
- **File Upload**: Upload images from local device (fallback for Google Drive)
- **Image Preview**: Live preview with 1:1 square crop frame
- **Position Controls**: X/Y positioning and scale adjustment
- **Real-time Updates**: See changes instantly in widget preview

### 🔧 Google Drive Integration (Setup Required)
- Google Drive API integration ready
- File picker functionality prepared
- Requires API key configuration

## Setup Instructions

### 1. Google Cloud Console Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the Google Drive API
4. Create credentials (API Key)
5. Configure OAuth consent screen if needed

### 2. API Key Configuration
Replace `YOUR_API_KEY` in `app.js` line 600 with your actual Google API key:

```javascript
await gapi.client.init({
    apiKey: 'YOUR_ACTUAL_API_KEY_HERE',
    discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest'],
});
```

### 3. Google Drive Picker (Optional Enhancement)
For full Google Drive integration, you can implement the Google Drive Picker:

```javascript
function createPicker() {
    if (pickerApiLoaded && oauthToken) {
        const picker = new google.picker.PickerBuilder()
            .addView(google.picker.ViewId.IMAGES)
            .setOAuthToken(oauthToken)
            .setDeveloperKey(developerKey)
            .setCallback(pickerCallback)
            .build();
        picker.setVisible(true);
    }
}
```

## Current Functionality

### Image Upload Options
1. **Google Drive Button**: Currently uses file input fallback
2. **URL Input**: Direct image URL entry
3. **File Upload**: Local file selection

### Image Positioning
- **X Position**: Horizontal positioning (0-100%)
- **Y Position**: Vertical positioning (0-100%)
- **Scale**: Image size adjustment (50-200%)
- **Reset**: Return to default position
- **Remove**: Clear current image

### Preview Features
- **Live Preview**: See positioning changes in real-time
- **Crop Frame**: 1:1 square preview with circular crop
- **Position Display**: Current values shown as percentages

## Usage

1. **Upload Image**: Click "Upload from Google Drive" or enter URL
2. **Position Image**: Use sliders to adjust X/Y position and scale
3. **Preview**: See changes in the live widget preview
4. **Reset**: Use "Reset Position" to return to center
5. **Remove**: Use "Remove Image" to clear the image

## Technical Details

### Data Structure
```javascript
profile: {
    imageUrl: string,
    imagePosition: {
        x: number,    // 0-100
        y: number,    // 0-100
        scale: number // 50-200
    }
}
```

### CSS Classes
- `.image-upload-container`: Main container
- `.crop-frame`: 1:1 square preview frame
- `.crop-image`: Positioned image element
- `.position-slider`: Control sliders
- `.widget-avatar-container`: Widget image container

### Transform Calculation
```javascript
const translateX = (x - 50) * 2; // Convert percentage to translate
const translateY = (y - 50) * 2;
const scale = scale / 100;
const transform = `translate(${translateX}%, ${translateY}%) scale(${scale})`;
```

## Next Steps

1. **Configure API Key**: Add your Google API key
2. **Test Upload**: Try uploading and positioning images
3. **Enhance Integration**: Implement full Google Drive Picker
4. **Add Features**: Consider adding image filters or effects

## Security Notes

- API keys should be restricted to your domain
- Consider implementing server-side proxy for production
- Validate uploaded images for security
- Implement file size limits

---

*The image positioning feature is fully functional and ready to use!*

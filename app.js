// Link in Bio Builder - Main Application
// A tool for creating embeddable link pages similar to Linktree
// Version: 1.0.0

const APP_VERSION = '1.0.0';

// Version information
function getVersionInfo() {
    return {
        version: APP_VERSION,
        buildDate: '2024-12-19',
        features: [
            'Profile Management',
            'Link Management with Drag & Drop',
            'Social Media Integration',
            'Advanced Styling System',
            'Background Gradients',
            'Button Gradients & Shadows',
            'Typography System',
            'Spacing Controls',
            'Import/Export',
            'Embeddable Widget',
            'Real-time Preview',
            'Responsive Design'
        ]
    };
}

// Make version info available globally for debugging
window.LinkBioBuilder = {
    version: APP_VERSION,
    getVersionInfo: getVersionInfo
};

// Application State
let appState = {
    currentView: 'dashboard',
    selectedTemplate: null,
    isFirstVisit: true,
    config: {
        profile: {
            imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjUwIiBjeT0iMzciIHI9IjE1IiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0yMCA4MEMyMCA3MC4zNTg5IDI3LjM1ODkgNjMgMzcgNjNINjNDNzIuNjQxMSA2MyA4MCA3MC4zNTg5IDgwIDgwVjEwMEgyMFY4MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+',
            name: 'Your Name',
            bio: 'This is for your bio or tagline!'
        },
        styling: {
            backgroundType: 'solid',
            backgroundColor: '#1a1a1a',
            backgroundColorEnd: '#1a1a1a',
            buttonBackgroundType: 'solid',
            buttonBackgroundColor: '#444444',
            buttonBackgroundColorEnd: '#666666',
            buttonColor: '#ffffff',
            textColor: '#ffffff',
            buttonStyle: 'rounded',
            buttonShadow: 'none',
            pageSpacing: 'normal',
            buttonSpacing: 'normal',
            titleFont: 'Arial, sans-serif',
            bodyFont: 'Arial, sans-serif',
            buttonFont: 'Arial, sans-serif'
        },
        links: [
            { id: 1, title: 'My Podcast', url: 'https://example.com/podcast', icon: '🎙️' },
            { id: 2, title: 'Book a Meeting', url: 'https://example.com/booking', icon: '📅' },
            { id: 3, title: 'LinkedIn Profile', url: 'https://linkedin.com/in/example', icon: '💼' }
        ],
        social: {
            instagram: '',
            twitter: '',
            linkedin: '',
            facebook: '',
            youtube: '',
            tiktok: ''
        }
    }
};

let linkIdCounter = 4;

// DOM Elements - will be initialized when DOM is ready
let elements = {};

// Initialize DOM elements
function initializeElements() {
    elements = {
        // Navigation
        dashboardBtn: document.getElementById('dashboardBtn'),
        previewBtn: document.getElementById('previewBtn'),
        
        // Views
        dashboardView: document.getElementById('dashboardView'),
        widgetView: document.getElementById('widgetView'),
        
        // Form inputs
        profileImage: document.getElementById('profileImage'),
        displayName: document.getElementById('displayName'),
        bio: document.getElementById('bio'),
        backgroundColor: document.getElementById('backgroundColor'),
        backgroundColorEnd: document.getElementById('backgroundColorEnd'),
        buttonBackgroundColor: document.getElementById('buttonBackgroundColor'),
        buttonBackgroundColorEnd: document.getElementById('buttonBackgroundColorEnd'),
        buttonColor: document.getElementById('buttonColor'),
        textColor: document.getElementById('textColor'),
        titleFont: document.getElementById('titleFont'),
        bodyFont: document.getElementById('bodyFont'),
        buttonFont: document.getElementById('buttonFont'),
        titleFontPreview: document.getElementById('titleFontPreview'),
        bodyFontPreview: document.getElementById('bodyFontPreview'),
        buttonFontPreview: document.getElementById('buttonFontPreview'),
        
        // Image upload elements
        uploadImage: document.getElementById('uploadImage'),
        dragDropZone: document.getElementById('dragDropZone'),
        imagePreview: document.getElementById('imagePreview'),
        previewImage: document.getElementById('previewImage'),
        removeImage: document.getElementById('removeImage'),
        
        // Social inputs
        instagram: document.getElementById('instagram'),
        twitter: document.getElementById('twitter'),
        linkedin: document.getElementById('linkedin'),
        facebook: document.getElementById('facebook'),
        youtube: document.getElementById('youtube'),
        tiktok: document.getElementById('tiktok'),
        
        // Buttons
        addLinkBtn: document.getElementById('addLinkBtn'),
        generateEmbedBtn: document.getElementById('generateEmbedBtn'),
        resetBtn: document.getElementById('resetBtn'),
        
        // Lists
        linksList: document.getElementById('linksList'),
        
        // Preview
        livePreview: document.getElementById('livePreview'),
        fullWidget: document.getElementById('fullWidget'),
        
        // Modal
        embedModal: document.getElementById('embedModal'),
        closeModal: document.getElementById('closeModal'),
        iframeCode: document.getElementById('iframeCode'),
        jsCode: document.getElementById('jsCode'),
        configJson: document.getElementById('configJson'),
        copyIframeBtn: document.getElementById('copyIframeBtn'),
        copyJsBtn: document.getElementById('copyJsBtn'),
        copyConfigBtn: document.getElementById('copyConfigBtn'),
        
        // Error container
        errorContainer: document.getElementById('errorContainer')
    };
}

// Initialize application
function init() {
    initializeElements();
    setupEventListeners();
    
    // Always go to dashboard with monochrome theme
    appState.isFirstVisit = false;
    loadInitialState();
    switchView('dashboard');
    
    renderLinks();
    updatePreview();
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    if (elements.dashboardBtn) elements.dashboardBtn.addEventListener('click', () => switchView('dashboard'));
    if (elements.previewBtn) elements.previewBtn.addEventListener('click', () => switchView('widget'));
    
    // Profile inputs
    if (elements.profileImage) elements.profileImage.addEventListener('input', handleProfileChange);
    if (elements.displayName) elements.displayName.addEventListener('input', handleProfileChange);
    if (elements.bio) elements.bio.addEventListener('input', handleProfileChange);
    
    // Image upload
    if (elements.uploadImage) elements.uploadImage.addEventListener('click', handleImageUpload);
    if (elements.dragDropZone) {
        elements.dragDropZone.addEventListener('click', handleImageUpload);
        elements.dragDropZone.addEventListener('dragover', handleDragOver);
        elements.dragDropZone.addEventListener('dragleave', handleDragLeave);
        elements.dragDropZone.addEventListener('drop', handleDrop);
    }
    if (elements.removeImage) elements.removeImage.addEventListener('click', removeImage);
    
    // Styling inputs
    if (elements.backgroundColor) elements.backgroundColor.addEventListener('input', handleStylingChange);
    if (elements.backgroundColorEnd) elements.backgroundColorEnd.addEventListener('input', handleStylingChange);
        if (elements.buttonBackgroundColor) elements.buttonBackgroundColor.addEventListener('input', handleStylingChange);
        if (elements.buttonBackgroundColorEnd) elements.buttonBackgroundColorEnd.addEventListener('input', handleStylingChange);
        if (elements.buttonColor) elements.buttonColor.addEventListener('input', handleStylingChange);
    if (elements.textColor) elements.textColor.addEventListener('input', handleStylingChange);
    if (elements.titleFont) elements.titleFont.addEventListener('change', handleTitleFontChange);
    if (elements.bodyFont) elements.bodyFont.addEventListener('change', handleBodyFontChange);
    if (elements.buttonFont) elements.buttonFont.addEventListener('change', handleButtonFontChange);
    
    // Background type selector
    document.querySelectorAll('.bg-type-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const button = e.currentTarget;
            document.querySelectorAll('.bg-type-btn').forEach(b => b.classList.remove('active'));
            button.classList.add('active');
            const type = button.dataset.type;
            appState.config.styling.backgroundType = type;
            elements.backgroundColorEnd.style.display = type === 'gradient' ? 'block' : 'none';
            updatePreview();
        });
    });
    
    // Color presets
    document.querySelectorAll('.color-preset').forEach(preset => {
        preset.addEventListener('click', (e) => {
            const color = e.target.dataset.color;
            elements.backgroundColor.value = color;
            appState.config.styling.backgroundColor = color;
            updatePreview();
        });
    });
    
            // Button background type selector
            document.querySelectorAll('.btn-bg-type-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const button = e.currentTarget;
                    document.querySelectorAll('.btn-bg-type-btn').forEach(b => b.classList.remove('active'));
                    button.classList.add('active');
                    appState.config.styling.buttonBackgroundType = button.dataset.btnType;
                    
                    // Show/hide gradient color picker
                    if (elements.buttonBackgroundColorEnd) {
                        elements.buttonBackgroundColorEnd.style.display = button.dataset.btnType === 'gradient' ? 'block' : 'none';
                    }
                    updatePreview();
                });
            });
            
            // Button style selector
            document.querySelectorAll('.style-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const button = e.currentTarget;
                    document.querySelectorAll('.style-btn').forEach(b => b.classList.remove('active'));
                    button.classList.add('active');
                    appState.config.styling.buttonStyle = button.dataset.style;
                    updatePreview();
                });
            });
            
            // Button shadow selector
            document.querySelectorAll('.shadow-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const button = e.currentTarget;
                    document.querySelectorAll('.shadow-btn').forEach(b => b.classList.remove('active'));
                    button.classList.add('active');
                    appState.config.styling.buttonShadow = button.dataset.shadow;
                    updatePreview();
                });
            });
            
            // Page spacing selector
            document.querySelectorAll('.page-spacing-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const button = e.currentTarget;
                    document.querySelectorAll('.page-spacing-btn').forEach(b => b.classList.remove('active'));
                    button.classList.add('active');
                    appState.config.styling.pageSpacing = button.dataset.pageSpacing;
                    updatePreview();
                });
            });
            
            // Button spacing selector
            document.querySelectorAll('.button-spacing-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const button = e.currentTarget;
                    document.querySelectorAll('.button-spacing-btn').forEach(b => b.classList.remove('active'));
                    button.classList.add('active');
                    appState.config.styling.buttonSpacing = button.dataset.buttonSpacing;
                    updatePreview();
                });
            });
    
    // Social inputs
    Object.keys(appState.config.social).forEach(platform => {
        const input = elements[platform];
        if (input) {
            input.addEventListener('input', handleSocialChange);
        }
    });
    
    // Buttons
    if (elements.addLinkBtn) elements.addLinkBtn.addEventListener('click', addNewLink);
    if (elements.generateEmbedBtn) elements.generateEmbedBtn.addEventListener('click', generateEmbedCode);
    if (elements.resetBtn) elements.resetBtn.addEventListener('click', resetForm);
    
    // Modal
    if (elements.closeModal) elements.closeModal.addEventListener('click', closeModal);
    if (elements.embedModal) {
        elements.embedModal.addEventListener('click', (e) => {
            if (e.target === elements.embedModal) closeModal();
        });
    }
    
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tabName = e.target.dataset.tab;
            switchTab(tabName);
        });
    });
    
    // Copy buttons
    if (elements.copyIframeBtn && elements.iframeCode) {
        elements.copyIframeBtn.addEventListener('click', () => copyToClipboard(elements.iframeCode.value, 'iFrame code'));
    }
    if (elements.copyJsBtn && elements.jsCode) {
        elements.copyJsBtn.addEventListener('click', () => copyToClipboard(elements.jsCode.value, 'JavaScript code'));
    }
    if (elements.copyConfigBtn && elements.configJson) {
        elements.copyConfigBtn.addEventListener('click', () => copyToClipboard(elements.configJson.value, 'Configuration JSON'));
    }
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elements.embedModal && elements.embedModal.classList.contains('active')) {
            closeModal();
        }
    });
}


// No template functions needed - using monochrome theme

// Load styling into form
function loadStylingIntoForm() {
    const { styling } = appState.config;
    
    if (elements.backgroundColor) elements.backgroundColor.value = styling.backgroundColor;
    if (elements.backgroundColorEnd) elements.backgroundColorEnd.value = styling.backgroundColorEnd || styling.backgroundColor;
        if (elements.buttonBackgroundColor) elements.buttonBackgroundColor.value = styling.buttonBackgroundColor || '#444444';
        if (elements.buttonBackgroundColorEnd) elements.buttonBackgroundColorEnd.value = styling.buttonBackgroundColorEnd || '#666666';
        if (elements.buttonColor) elements.buttonColor.value = styling.buttonColor;
    if (elements.textColor) elements.textColor.value = styling.textColor || '#ffffff';
    if (elements.titleFont) elements.titleFont.value = styling.titleFont || 'Arial, sans-serif';
    if (elements.bodyFont) elements.bodyFont.value = styling.bodyFont || 'Arial, sans-serif';
    if (elements.buttonFont) elements.buttonFont.value = styling.buttonFont || 'Arial, sans-serif';
    
    // Update font previews
    updateTitleFontPreview(styling.titleFont || 'Arial, sans-serif');
    updateBodyFontPreview(styling.bodyFont || 'Arial, sans-serif');
    updateButtonFontPreview(styling.buttonFont || 'Arial, sans-serif');
    
    // Update background type
    document.querySelectorAll('.bg-type-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.type === styling.backgroundType);
    });
    
    if (elements.backgroundColorEnd) {
        elements.backgroundColorEnd.style.display = styling.backgroundType === 'gradient' ? 'block' : 'none';
    }
    
        // Update button background type
        document.querySelectorAll('.btn-bg-type-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.btnType === styling.buttonBackgroundType);
        });
        
        // Show/hide gradient color picker
        if (elements.buttonBackgroundColorEnd) {
            elements.buttonBackgroundColorEnd.style.display = styling.buttonBackgroundType === 'gradient' ? 'block' : 'none';
        }
        
        // Update button style
        document.querySelectorAll('.style-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.style === styling.buttonStyle);
        });
        
        // Update button shadow
        document.querySelectorAll('.shadow-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.shadow === styling.buttonShadow);
        });
            
            // Update page spacing
            document.querySelectorAll('.page-spacing-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.pageSpacing === styling.pageSpacing);
            });
            
            // Update button spacing
            document.querySelectorAll('.button-spacing-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.buttonSpacing === styling.buttonSpacing);
            });
}

// Load initial state into form
function loadInitialState() {
    const { config } = appState;
    
    // Profile
    if (elements.profileImage) elements.profileImage.value = config.profile.imageUrl || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjUwIiBjeT0iMzciIHI9IjE1IiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0yMCA4MEMyMCA3MC4zNTg5IDI3LjM1ODkgNjMgMzcgNjNINjNDNzIuNjQxMSA2MyA4MCA3MC4zNTg5IDgwIDgwVjEwMEgyMFY4MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+';
    if (elements.displayName) elements.displayName.value = config.profile.name;
    if (elements.bio) elements.bio.value = config.profile.bio;
    
    // Ensure imageUrl is never empty
    if (!config.profile.imageUrl) {
        config.profile.imageUrl = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjUwIiBjeT0iMzciIHI9IjE1IiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0yMCA4MEMyMCA3MC4zNTg5IDI3LjM1ODkgNjMgMzcgNjNINjNDNzIuNjQxMSA2MyA4MCA3MC4zNTg5IDgwIDgwVjEwMEgyMFY4MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+';
    }
    
    // Show image preview if image URL exists
    if (config.profile.imageUrl && !config.profile.imageUrl.includes('data:image/svg+xml')) {
        showImagePreview(config.profile.imageUrl);
    }
    
    // Styling
    loadStylingIntoForm();
    
    // Font families are now set in loadStylingIntoForm()
    
    // Set active button style
    const buttonStyleElement = document.querySelector(`[data-style="${config.styling.buttonStyle}"]`);
    if (buttonStyleElement) {
        buttonStyleElement.classList.add('active');
    }
    
    // Social
    Object.entries(config.social).forEach(([platform, url]) => {
        if (elements[platform]) {
            elements[platform].value = url;
        }
    });
}

// Handle profile changes
function handleProfileChange(e) {
    const field = e.target.id.replace(/([A-Z])/g, match => match.toLowerCase());
    let key = field;
    
    if (field === 'profileimage') {
        key = 'imageUrl';
        // Show image preview if URL is provided
        if (e.target.value) {
            showImagePreview(e.target.value);
        } else {
            hideImagePreview();
        }
    }
    if (field === 'displayname') key = 'name';
    
    appState.config.profile[key] = e.target.value;
    
    // Ensure imageUrl is never empty
    if (key === 'imageUrl' && !appState.config.profile.imageUrl) {
        appState.config.profile.imageUrl = 'https://via.placeholder.com/100';
    }
    
    updatePreview();
}

// Image upload and processing functions

// Handle image upload
function handleImageUpload() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.onchange = handleFileUpload;
    fileInput.click();
}

// Drag and drop handlers
function handleDragOver(e) {
    e.preventDefault();
    elements.dragDropZone.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.preventDefault();
    elements.dragDropZone.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    elements.dragDropZone.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        const file = files[0];
        if (file.type.startsWith('image/')) {
            // Create a fake event object for handleFileUpload
            const fakeEvent = {
                target: { files: [file] }
            };
            handleFileUpload(fakeEvent);
        } else {
            showError('Please drop an image file.');
        }
    }
}

// Handle file upload with compression and processing
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
        showError('Please select an image file.');
        return;
    }
    
    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
        showError('Image file is too large. Please choose an image smaller than 10MB.');
        return;
    }
    
    // Process and compress the image
    processAndCompressImage(file);
}

// Process and compress image using Canvas
function processAndCompressImage(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            // Create canvas for processing
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            // Set canvas size (max 800x800 for optimization)
            const maxSize = 800;
            let { width, height } = img;
            
            if (width > height) {
                if (width > maxSize) {
                    height = (height * maxSize) / width;
                    width = maxSize;
                }
            } else {
                if (height > maxSize) {
                    width = (width * maxSize) / height;
                    height = maxSize;
                }
            }
            
            canvas.width = width;
            canvas.height = height;
            
            // Draw and compress image
            ctx.drawImage(img, 0, 0, width, height);
            
            // Convert to compressed data URL
            const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.8); // 80% quality
            
            // Update the app state
            appState.config.profile.imageUrl = compressedDataUrl;
            elements.profileImage.value = compressedDataUrl;
            showImagePreview(compressedDataUrl);
            updatePreview();
            
            // Show success message with file size info
            const originalSize = Math.round(file.size / 1024);
            const compressedSize = Math.round(compressedDataUrl.length / 1024);
            const savings = Math.round(((file.size - compressedDataUrl.length) / file.size) * 100);
            showSuccess(`Image uploaded and compressed! ${originalSize}KB → ${compressedSize}KB (${savings}% smaller)`);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// Show image preview
function showImagePreview(imageUrl) {
    elements.previewImage.src = imageUrl;
    elements.imagePreview.style.display = 'flex';
}

// Hide image preview
function hideImagePreview() {
    elements.imagePreview.style.display = 'none';
}


// Reset image position
function resetImagePosition() {
    appState.config.profile.imagePosition = { x: 50, y: 50, scale: 100 };
    
    // Update UI
    updatePositionCrosshair(50, 50);
    updateScaleButtons(100);
    updatePresetButtons(document.querySelector('.position-preset[data-x="50"][data-y="50"]'));
    updateImagePosition();
    updatePreview();
}

// Remove image
function removeImage() {
    appState.config.profile.imageUrl = 'https://via.placeholder.com/100';
    elements.profileImage.value = '';
    hideImagePreview();
    updatePreview();
}

// Handle styling changes
function handleStylingChange(e) {
    const field = e.target.id;
    appState.config.styling[field] = e.target.value;
    updatePreview();
}

// Handle title font changes
function handleTitleFontChange(e) {
    const fontFamily = e.target.value;
    appState.config.styling.titleFont = fontFamily;
    
    // Update font preview
    updateTitleFontPreview(fontFamily);
    
    // Load Google Font if needed
    loadGoogleFont(fontFamily);
    
    updatePreview();
}

// Handle body font changes
function handleBodyFontChange(e) {
    const fontFamily = e.target.value;
    appState.config.styling.bodyFont = fontFamily;
    
    // Update font preview
    updateBodyFontPreview(fontFamily);
    
    // Load Google Font if needed
    loadGoogleFont(fontFamily);
    
    updatePreview();
}

// Handle button font changes
function handleButtonFontChange(e) {
    const fontFamily = e.target.value;
    appState.config.styling.buttonFont = fontFamily;
    
    // Update font preview
    updateButtonFontPreview(fontFamily);
    
    // Load Google Font if needed
    loadGoogleFont(fontFamily);
    
    updatePreview();
}

// Update title font preview
function updateTitleFontPreview(fontFamily) {
    const previewText = elements.titleFontPreview.querySelector('.font-preview-text');
    if (previewText) {
        previewText.style.fontFamily = fontFamily;
    }
}

// Update body font preview
function updateBodyFontPreview(fontFamily) {
    const previewText = elements.bodyFontPreview.querySelector('.font-preview-text');
    if (previewText) {
        previewText.style.fontFamily = fontFamily;
    }
}

// Update button font preview
function updateButtonFontPreview(fontFamily) {
    const previewText = elements.buttonFontPreview.querySelector('.font-preview-text');
    if (previewText) {
        previewText.style.fontFamily = fontFamily;
    }
}

// Load Google Font
function loadGoogleFont(fontFamily) {
    // List of Google Fonts that need to be loaded
    const googleFonts = [
        'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 
        'Poppins', 'Source Sans Pro', 'Nunito', 'Playfair Display', 
        'Merriweather', 'Crimson Text', 'Fira Code', 'JetBrains Mono'
    ];
    
    // Extract font name from font family string
    const fontName = fontFamily.split(',')[0].replace(/['"]/g, '');
    
    if (googleFonts.includes(fontName)) {
        // Check if font is already loaded
        if (!document.querySelector(`link[href*="${fontName}"]`)) {
            const link = document.createElement('link');
            link.href = `https://fonts.googleapis.com/css2?family=${fontName.replace(' ', '+')}:wght@300;400;500;600;700&display=swap`;
            link.rel = 'stylesheet';
            document.head.appendChild(link);
            
            // Add loading class temporarily to all font previews
            if (elements.titleFontPreview) elements.titleFontPreview.classList.add('font-loading');
            if (elements.bodyFontPreview) elements.bodyFontPreview.classList.add('font-loading');
            if (elements.buttonFontPreview) elements.buttonFontPreview.classList.add('font-loading');
            
            // Remove loading class after font loads
            setTimeout(() => {
                if (elements.titleFontPreview) {
                    elements.titleFontPreview.classList.remove('font-loading');
                    elements.titleFontPreview.classList.add('font-loaded');
                }
                if (elements.bodyFontPreview) {
                    elements.bodyFontPreview.classList.remove('font-loading');
                    elements.bodyFontPreview.classList.add('font-loaded');
                }
                if (elements.buttonFontPreview) {
                    elements.buttonFontPreview.classList.remove('font-loading');
                    elements.buttonFontPreview.classList.add('font-loaded');
                }
            }, 1000);
        }
    }
}

// Handle social media changes
function handleSocialChange(e) {
    const platform = e.target.id;
    appState.config.social[platform] = e.target.value;
    updatePreview();
}

// Switch between views
function switchView(view) {
    appState.currentView = view;
    
    // Update navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    // Hide all views
    elements.dashboardView.classList.remove('active');
    elements.widgetView.classList.remove('active');
    
    if (view === 'dashboard') {
        elements.dashboardBtn.classList.add('active');
        elements.dashboardView.classList.add('active');
    } else {
        elements.previewBtn.classList.add('active');
        elements.widgetView.classList.add('active');
        updateFullWidget();
    }
}

// Add new link
function addNewLink() {
    if (appState.config.links.length >= 10) {
        showError('Maximum of 10 links allowed');
        return;
    }
    
    const newLink = {
        id: linkIdCounter++,
        title: '',
        url: '',
        icon: ''
    };
    
    appState.config.links.push(newLink);
    renderLinks();
    updatePreview();
}

// Remove link
function removeLink(id) {
    appState.config.links = appState.config.links.filter(link => link.id !== id);
    renderLinks();
    updatePreview();
}

// Update link
function updateLink(id, field, value) {
    const link = appState.config.links.find(l => l.id === id);
    if (link) {
        link[field] = value;
        updatePreview();
    }
}

// Drag and drop handlers for links
let draggedElement = null;

function handleDragStart(e) {
    draggedElement = e.target.closest('.link-item');
    draggedElement.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', draggedElement.outerHTML);
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    
    const afterElement = getDragAfterElement(elements.linksList, e.clientY);
    const dragging = document.querySelector('.dragging');
    
    if (afterElement == null) {
        elements.linksList.appendChild(dragging);
    } else {
        elements.linksList.insertBefore(dragging, afterElement);
    }
}

function handleDrop(e) {
    e.preventDefault();
    if (draggedElement) {
        draggedElement.classList.remove('dragging');
        draggedElement = null;
    }
}

function handleDragEnd(e) {
    if (draggedElement) {
        draggedElement.classList.remove('dragging');
        draggedElement = null;
    }
    
    // Update the order in appState.config.links
    const linkElements = Array.from(elements.linksList.children);
    const newOrder = linkElements.map(el => {
        const index = parseInt(el.dataset.index);
        return appState.config.links[index];
    });
    
    appState.config.links = newOrder;
    renderLinks(); // Re-render to update dataset.index values
    updatePreview();
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.link-item:not(.dragging)')];
    
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// Render links list
function renderLinks() {
    elements.linksList.innerHTML = '';
    
    appState.config.links.forEach((link, index) => {
        const linkElement = document.createElement('div');
        linkElement.className = 'link-item';
        linkElement.draggable = true;
        linkElement.dataset.index = index;
        linkElement.innerHTML = `
            <div class="link-item-header">
                <span class="drag-handle">⋮⋮</span>
                <button class="delete-link" onclick="removeLink(${link.id})">
                    Delete
                </button>
            </div>
            <div class="link-inputs">
                <input type="text" placeholder="Link Title" value="${link.title}" 
                       onInput="updateLink(${link.id}, 'title', this.value)" class="form-control">
                <input type="url" placeholder="https://example.com" value="${link.url}" 
                       onInput="updateLink(${link.id}, 'url', this.value)" class="form-control">
                <input type="text" placeholder="🔗" value="${link.icon}" 
                       onInput="updateLink(${link.id}, 'icon', this.value)" class="form-control">
            </div>
        `;
        
        // Add drag and drop event listeners
        linkElement.addEventListener('dragstart', handleDragStart);
        linkElement.addEventListener('dragover', handleDragOver);
        linkElement.addEventListener('drop', handleDrop);
        linkElement.addEventListener('dragend', handleDragEnd);
        
        elements.linksList.appendChild(linkElement);
    });
}


// Render standalone widget
function renderStandaloneWidget(config) {
    // Create minimal HTML structure for standalone widget
    document.body.innerHTML = `
        <div class="widget-container">
            <div class="widget">
                ${renderWidget(config, false)}
            </div>
        </div>
        <style>
            ${getStandaloneStyles()}
        </style>
    `;
    
    // Apply background styling
    const widget = document.querySelector('.widget');
    const { styling } = config;
    
    if (styling.backgroundType === 'gradient') {
        widget.style.background = `linear-gradient(135deg, ${styling.backgroundColor} 0%, ${styling.backgroundColorEnd} 100%)`;
        widget.classList.add('has-gradient');
    } else {
        widget.style.background = styling.backgroundColor;
    }
}

// Get standalone widget styles
function getStandaloneStyles() {
    return `
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: transparent;
        }
        
        .widget-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 24px;
            background: transparent;
        }
        
        .widget {
            max-width: 400px;
            width: 100%;
            background: white;
            border-radius: 16px;
            padding: 24px;
            text-align: center;
            position: relative;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
        
        .widget.has-gradient {
            background: linear-gradient(135deg, var(--widget-bg-start, #6366f1) 0%, var(--widget-bg-end, #8b5cf6) 100%);
        }
        
        .widget-profile {
            margin-bottom: 24px;
        }
        
        .widget-avatar {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            object-fit: cover;
            margin: 0 auto 16px;
            display: block;
            border: 3px solid rgba(255, 255, 255, 0.3);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .widget-name {
            font-size: 24px;
            font-weight: 700;
            margin-bottom: 8px;
            color: #333;
        }
        
        .widget-bio {
            color: #666;
            font-size: 16px;
            line-height: 1.5;
            margin-bottom: 24px;
        }
        
        .widget-links {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin-bottom: 24px;
        }
        
        .widget-link {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 12px 20px;
            background: #6366f1;
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 500;
            transition: all 0.2s ease;
            position: relative;
            gap: 8px;
        }
        
        .widget-link:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        
        .widget-link:active {
            transform: translateY(0);
        }
        
        .widget-link.rounded {
            border-radius: 8px;
        }
        
        .widget-link.square {
            border-radius: 4px;
        }
        
        .widget-link.pill {
            border-radius: 50px;
        }
        
        .widget-social {
            display: flex;
            justify-content: center;
            gap: 12px;
            flex-wrap: wrap;
        }
        
        .social-link {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            text-decoration: none;
            font-size: 18px;
            transition: all 0.2s ease;
        }
        
        .social-link:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: scale(1.1);
        }
    `;
}

// Render widget HTML
function renderWidget(config, isPreview = false) {
    const { profile, styling, links, social } = config;
    
    const validLinks = links.filter(link => link.title && link.url);
    const validSocial = Object.entries(social).filter(([key, url]) => url);
    
    const socialIcons = {
        instagram: '📷',
        twitter: '🐦',
        linkedin: '💼',
        facebook: '📘',
        youtube: '▶️',
        tiktok: '🎵'
    };
    
    // Define page spacing values
    const pageSpacingValues = {
        cozy: { padding: '16px', margin: '8px', gap: '8px' },
        normal: { padding: '24px', margin: '16px', gap: '12px' },
        comfortable: { padding: '32px', margin: '24px', gap: '16px' }
    };
    
    // Define button spacing values
    const buttonSpacingValues = {
        cozy: { gap: '8px', margin: '8px' },
        normal: { gap: '12px', margin: '16px' },
        comfortable: { gap: '16px', margin: '24px' }
    };
    
    const pageSpacing = pageSpacingValues[styling.pageSpacing] || pageSpacingValues.normal;
    const buttonSpacing = buttonSpacingValues[styling.buttonSpacing] || buttonSpacingValues.normal;
    
    const widgetStyle = `
        background: ${styling.backgroundType === 'gradient' ? 
            `linear-gradient(135deg, ${styling.backgroundColor}, ${styling.backgroundColorEnd || styling.backgroundColor})` : 
            styling.backgroundColor};
        ${isPreview ? 'border: 1px solid #e5e7eb;' : ''}
        padding: ${pageSpacing.padding};
        border-radius: 16px;
        max-width: 400px;
        width: 100%;
        text-align: center;
        position: relative;
        overflow: hidden;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    `;
    
    // Define shadow values
    const shadowValues = {
        none: 'none',
        subtle: '0 2px 4px rgba(0, 0, 0, 0.1)',
        medium: '0 4px 8px rgba(0, 0, 0, 0.15)',
        strong: '0 6px 12px rgba(0, 0, 0, 0.2)'
    };
    
    const buttonShadow = shadowValues[styling.buttonShadow] || shadowValues.none;
    
    // Define button background
    const buttonBackground = styling.buttonBackgroundType === 'gradient' ? 
        `linear-gradient(135deg, ${styling.buttonBackgroundColor}, ${styling.buttonBackgroundColorEnd || styling.buttonBackgroundColor})` : 
        styling.buttonBackgroundColor || '#444444';
    
    const linkElements = validLinks.map(link => `
        <a href="${link.url}" target="_blank" class="widget-link ${styling.buttonStyle}" 
           style="background: ${buttonBackground}; color: ${styling.buttonColor}; font-family: ${styling.buttonFont || 'Arial, sans-serif'}; margin-bottom: ${buttonSpacing.margin}; box-shadow: ${buttonShadow};">
            ${link.icon ? `<span>${link.icon}</span>` : ''}
            ${link.title}
        </a>
    `).join('');
    
    const socialElements = validSocial.map(([platform, url]) => `
        <a href="${url}" target="_blank" class="social-link">
            ${socialIcons[platform] || '🔗'}
        </a>
    `).join('');
    
    
    // Ensure imageUrl is never empty
    const imageUrl = profile.imageUrl && profile.imageUrl.trim() ? profile.imageUrl : 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjUwIiBjeT0iMzciIHI9IjE1IiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0yMCA4MEMyMCA3MC4zNTg5IDI3LjM1ODkgNjMgMzcgNjNINjNDNzIuNjQxMSA2MyA4MCA3MC4zNTg5IDgwIDgwVjEwMEgyMFY4MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+';
    
    return `
        <div class="widget" style="${widgetStyle}">
            <div class="widget-profile" style="color: ${styling.textColor || '#333'}; margin-bottom: ${pageSpacing.margin};">
                <img src="${imageUrl}" 
                     alt="${profile.name || 'Profile'}" class="widget-avatar" 
                     onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjUwIiBjeT0iMzciIHI9IjE1IiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0yMCA4MEMyMCA3MC4zNTg5IDI3LjM1ODkgNjMgMzcgNjNINjNDNzIuNjQxMSA2MyA4MCA3MC4zNTg5IDgwIDgwVjEwMEgyMFY4MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+'">
                <h2 class="widget-name" style="font-family: ${styling.titleFont || 'Arial, sans-serif'}; color: ${styling.textColor || '#333'}; margin-bottom: ${pageSpacing.margin};">${profile.name || 'Your Name'}</h2>
                ${profile.bio ? `<p class="widget-bio" style="font-family: ${styling.bodyFont || 'Arial, sans-serif'}; color: ${styling.textColor || '#666'}; margin-bottom: ${pageSpacing.margin};">${profile.bio}</p>` : ''}
            </div>
            
            ${validLinks.length > 0 ? `
            <div class="widget-links" style="gap: ${buttonSpacing.gap};">
                ${linkElements}
            </div>
            ` : ''}
            
            ${validSocial.length > 0 ? `
            <div class="widget-social" style="gap: ${pageSpacing.gap}; margin-top: ${pageSpacing.margin};">
                ${socialElements}
            </div>
            ` : ''}
        </div>
    `;
}

// Adjust color brightness
function adjustColor(color, amount) {
    const hex = color.replace('#', '');
    const r = Math.max(0, Math.min(255, parseInt(hex.substr(0, 2), 16) + amount));
    const g = Math.max(0, Math.min(255, parseInt(hex.substr(2, 2), 16) + amount));
    const b = Math.max(0, Math.min(255, parseInt(hex.substr(4, 2), 16) + amount));
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// Generate embed code
function generateEmbedCode() {
    const { config } = appState;
    
    // Validation
    if (!config.profile.name.trim()) {
        showError('Please enter a display name');
        return;
    }
    
    const validLinks = config.links.filter(link => link.title && link.url);
    if (validLinks.length === 0) {
        showError('Please add at least one link');
        return;
    }
    
    // Validate URLs
    const invalidLinks = validLinks.filter(link => !isValidUrl(link.url));
    if (invalidLinks.length > 0) {
        showError('Please ensure all URLs start with http:// or https://');
        return;
    }
    
    const validSocial = Object.values(config.social).filter(url => url);
    const invalidSocial = validSocial.filter(url => !isValidUrl(url));
    if (invalidSocial.length > 0) {
        showError('Please ensure all social media URLs start with http:// or https://');
        return;
    }
    
    // Generate embed code
    const encodedConfig = encodeURIComponent(JSON.stringify(config));
    const widgetUrl = `${window.location.origin}${window.location.pathname}`;
    
    const iframeCode = `<iframe src="${widgetUrl}?config=${encodedConfig}" 
        width="100%" 
        height="600" 
        style="border: none;">
</iframe>`;
    
    // Define spacing values based on pageSpacing setting
    const spacingValues = {
        cozy: { padding: '16px', margin: '8px', gap: '8px' },
        normal: { padding: '24px', margin: '16px', gap: '12px' },
        comfortable: { padding: '32px', margin: '24px', gap: '16px' }
    };
    
    const spacing = spacingValues[config.styling.pageSpacing] || spacingValues.normal;
    
    const jsCode = `<div id="link-bio-widget"></div>
<script>
(function() {
    const config = ${JSON.stringify(config, null, 2)};
    const widgetContainer = document.getElementById('link-bio-widget');
    
    // Define page spacing values
    const pageSpacingValues = {
        cozy: { padding: '16px', margin: '8px', gap: '8px' },
        normal: { padding: '24px', margin: '16px', gap: '12px' },
        comfortable: { padding: '32px', margin: '24px', gap: '16px' }
    };
    
    // Define button spacing values
    const buttonSpacingValues = {
        cozy: { gap: '8px', margin: '8px' },
        normal: { gap: '12px', margin: '16px' },
        comfortable: { gap: '16px', margin: '24px' }
    };
    
    const pageSpacing = pageSpacingValues[config.styling.pageSpacing] || pageSpacingValues.normal;
    const buttonSpacing = buttonSpacingValues[config.styling.buttonSpacing] || buttonSpacingValues.normal;
    
    // Define shadow values
    const shadowValues = {
        none: 'none',
        subtle: '0 2px 4px rgba(0, 0, 0, 0.1)',
        medium: '0 4px 8px rgba(0, 0, 0, 0.15)',
        strong: '0 6px 12px rgba(0, 0, 0, 0.2)'
    };
    
    const buttonShadow = shadowValues[config.styling.buttonShadow] || shadowValues.none;
    
    // Define button background
    const buttonBackground = config.styling.buttonBackgroundType === 'gradient' ? 
        \`linear-gradient(135deg, \${config.styling.buttonBackgroundColor}, \${config.styling.buttonBackgroundColorEnd || config.styling.buttonBackgroundColor})\` : 
        config.styling.buttonBackgroundColor || '#444444';
    
    // Create widget HTML
    const widgetHTML = \`
        <div class="widget-container" style="display: flex; justify-content: center; align-items: center; min-height: 100vh; padding: 24px; background: transparent;">
            <div class="widget" style="max-width: 400px; width: 100%; background: \${config.styling.backgroundType === 'gradient' ? \`linear-gradient(135deg, \${config.styling.backgroundColor}, \${config.styling.backgroundColorEnd || config.styling.backgroundColor})\` : config.styling.backgroundColor}; border-radius: 16px; padding: \${pageSpacing.padding}; text-align: center; position: relative; overflow: hidden; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);">
                <div class="widget-profile" style="margin-bottom: \${pageSpacing.margin};">
                    <img src="\${config.profile.imageUrl || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjUwIiBjeT0iMzciIHI9IjE1IiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0yMCA4MEMyMCA3MC4zNTg5IDI3LjM1ODkgNjMgMzcgNjNINjNDNzIuNjQxMSA2MyA4MCA3MC4zNTg5IDgwIDgwVjEwMEgyMFY4MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+'}" 
                         alt="\${config.profile.name}" 
                         class="widget-avatar" 
                         style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; margin: 0 auto 16px; display: block; border: 3px solid rgba(255, 255, 255, 0.3); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);"
                         onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjUwIiBjeT0iMzciIHI9IjE1IiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0yMCA4MEMyMCA3MC4zNTg5IDI3LjM1ODkgNjMgMzcgNjNINjNDNzIuNjQxMSA2MyA4MCA3MC4zNTg5IDgwIDgwVjEwMEgyMFY4MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+'">
                    <h2 class="widget-name" style="font-size: 24px; font-weight: 700; margin-bottom: \${pageSpacing.margin}; color: \${config.styling.textColor || '#333'}; font-family: \${config.styling.titleFont || 'Arial, sans-serif'};">\${config.profile.name || 'Your Name'}</h2>
                    \${config.profile.bio ? \`<p class="widget-bio" style="color: \${config.styling.textColor || '#666'}; font-size: 16px; line-height: 1.5; margin-bottom: \${pageSpacing.margin}; font-family: \${config.styling.bodyFont || 'Arial, sans-serif'};">\${config.profile.bio}</p>\` : ''}
                </div>
                
                \${config.links.filter(link => link.title && link.url).length > 0 ? \`
                <div class="widget-links" style="display: flex; flex-direction: column; gap: \${buttonSpacing.gap}; margin-bottom: \${pageSpacing.margin};">
                    \${config.links.filter(link => link.title && link.url).map(link => \`
                        <a href="\${link.url}" target="_blank" class="widget-link" 
                           style="display: flex; align-items: center; justify-content: center; padding: 12px 20px; background: \${buttonBackground}; color: \${config.styling.buttonColor}; text-decoration: none; border-radius: \${config.styling.buttonStyle === 'pill' ? '50px' : config.styling.buttonStyle === 'square' ? '4px' : '8px'}; font-weight: 500; transition: all 0.2s ease; position: relative; gap: 8px; font-family: \${config.styling.buttonFont || 'Arial, sans-serif'}; margin-bottom: \${buttonSpacing.margin}; box-shadow: \${buttonShadow};">
                            \${link.icon ? \`<span>\${link.icon}</span>\` : ''}
                            \${link.title}
                        </a>
                    \`).join('')}
                </div>
                \` : ''}
                
                \${Object.entries(config.social).filter(([key, url]) => url).length > 0 ? \`
                <div class="widget-social" style="display: flex; justify-content: center; gap: \${pageSpacing.gap}; flex-wrap: wrap; margin-top: \${pageSpacing.margin};">
                    \${Object.entries(config.social).filter(([key, url]) => url).map(([platform, url]) => \`
                        <a href="\${url}" target="_blank" class="social-link" 
                           style="display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; background: rgba(255, 255, 255, 0.2); border-radius: 50%; text-decoration: none; font-size: 18px; transition: all 0.2s ease;">
                            \${['instagram', 'twitter', 'linkedin', 'facebook', 'youtube', 'tiktok'].includes(platform) ? ['📷', '🐦', '💼', '📘', '▶️', '🎵'][['instagram', 'twitter', 'linkedin', 'facebook', 'youtube', 'tiktok'].indexOf(platform)] : '🔗'}
                        </a>
                    \`).join('')}
                </div>
                \` : ''}
            </div>
        </div>
    \`;
    
    // Insert widget HTML
    widgetContainer.innerHTML = widgetHTML;
    
    // Add hover effects
    const links = widgetContainer.querySelectorAll('.widget-link');
    links.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        });
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
    
    const socialLinks = widgetContainer.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(255, 255, 255, 0.3)';
            this.style.transform = 'scale(1.1)';
        });
        link.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(255, 255, 255, 0.2)';
            this.style.transform = 'scale(1)';
        });
    });
})();
</script>`;
    
    elements.iframeCode.value = iframeCode;
    elements.jsCode.value = jsCode;
    elements.configJson.value = JSON.stringify(config, null, 2);
    
    elements.embedModal.classList.add('active');
}

// Validate URL
function isValidUrl(url) {
    return url.startsWith('http://') || url.startsWith('https://');
}

// Close modal
function closeModal() {
    elements.embedModal.classList.remove('active');
}

// Switch views
function switchView(view) {
    appState.currentView = view;
    
    // Update navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    // Hide all views
    elements.dashboardView.classList.remove('active');
    elements.widgetView.classList.remove('active');
    
    if (view === 'dashboard') {
        elements.dashboardBtn.classList.add('active');
        elements.dashboardView.classList.add('active');
    } else {
        elements.previewBtn.classList.add('active');
        elements.widgetView.classList.add('active');
        updateFullWidget();
    }
}

// Switch tabs
function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}Tab`).classList.add('active');
}

// Copy to clipboard
async function copyToClipboard(text, label = 'Code') {
    try {
        await navigator.clipboard.writeText(text);
        showSuccess(`${label} copied to clipboard!`);
    } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showSuccess(`${label} copied to clipboard!`);
    }
}

// Reset form
function resetForm() {
    if (confirm('Are you sure you want to reset all data? This action cannot be undone.')) {
        // Reset to default state
                appState.config = {
                    profile: {
                        imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjUwIiBjeT0iMzciIHI9IjE1IiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0yMCA4MEMyMCA3MC4zNTg5IDI3LjM1ODkgNjMgMzcgNjNINjNDNzIuNjQxMSA2MyA4MCA3MC4zNTg5IDgwIDgwVjEwMEgyMFY4MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+',
                        name: 'Your Name',
                        bio: 'This is for your bio or tagline!'
                    },
            styling: {
                backgroundColor: '#1a1a1a',
                backgroundColorEnd: '#1a1a1a',
                buttonBackgroundType: 'solid',
                buttonBackgroundColor: '#444444',
                buttonBackgroundColorEnd: '#666666',
                buttonColor: '#ffffff',
                textColor: '#ffffff',
                buttonStyle: 'rounded',
                buttonShadow: 'none',
                pageSpacing: 'normal',
                buttonSpacing: 'normal',
                backgroundType: 'solid',
                titleFont: 'Arial, sans-serif',
                bodyFont: 'Arial, sans-serif',
                buttonFont: 'Arial, sans-serif'
            },
            links: [],
            social: {
                instagram: '',
                twitter: '',
                linkedin: '',
                facebook: '',
                youtube: '',
                tiktok: ''
            }
        };
        
        linkIdCounter = 1;
        loadInitialState();
        renderLinks();
        updatePreview();
        showSuccess('Form has been reset');
    }
}

// Close modal
function closeModal() {
    if (elements.embedModal) {
        elements.embedModal.classList.remove('active');
    }
}

// Show error message
function showError(message) {
    if (elements.errorContainer) {
        elements.errorContainer.innerHTML = `<div class="alert alert--error">${message}</div>`;
        elements.errorContainer.style.display = 'block';
        setTimeout(() => {
            elements.errorContainer.style.display = 'none';
        }, 5000);
    }
}

// Show success message
function showSuccess(message) {
    if (elements.errorContainer) {
        elements.errorContainer.innerHTML = `<div class="alert alert--success">${message}</div>`;
        elements.errorContainer.style.display = 'block';
        setTimeout(() => {
            elements.errorContainer.style.display = 'none';
        }, 3000);
    }
}

// Handle URL parameters (for embedded widgets)
function handleUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const configParam = params.get('config');
    
    if (configParam) {
        try {
            const config = JSON.parse(decodeURIComponent(configParam));
            renderStandaloneWidget(config);
            return true;
        } catch (e) {
            console.error('Invalid config parameter:', e);
            document.body.innerHTML = '<div style="text-align: center; padding: 50px; color: #666; font-family: Arial, sans-serif;">Invalid widget configuration</div>';
            return true;
        }
    }
    return false;
}


// Show image preview
function showImagePreview(imageUrl) {
    if (elements.previewImage && elements.imagePreview) {
        elements.previewImage.src = imageUrl;
        elements.imagePreview.style.display = 'flex';
    }
}

// Hide image preview
function hideImagePreview() {
    if (elements.imagePreview) {
        elements.imagePreview.style.display = 'none';
    }
}

// Update preview
function updatePreview() {
    if (elements.livePreview) {
        elements.livePreview.innerHTML = renderWidget(appState.config, true);
    }
}

// Update full widget preview
function updateFullWidget() {
    if (elements.fullWidget) {
        elements.fullWidget.innerHTML = renderWidget(appState.config, false);
    }
}

// Show success message
function showSuccess(message) {
    if (elements.errorContainer) {
        elements.errorContainer.innerHTML = `<div class="alert alert--success">${message}</div>`;
        elements.errorContainer.style.display = 'block';
        setTimeout(() => {
            elements.errorContainer.style.display = 'none';
        }, 3000);
    }
}

// Show error message
function showError(message) {
    if (elements.errorContainer) {
        elements.errorContainer.innerHTML = `<div class="alert alert--error">${message}</div>`;
        elements.errorContainer.style.display = 'block';
        setTimeout(() => {
            elements.errorContainer.style.display = 'none';
        }, 5000);
    }
}

// Toggle collapsible section
function toggleSection(sectionId) {
    const section = document.getElementById(sectionId);
    const header = section.previousElementSibling;
    const toggleIcon = header.querySelector('.toggle-icon');
    
    if (section.classList.contains('collapsed')) {
        // Expand section
        section.classList.remove('collapsed');
        header.classList.remove('collapsed');
        toggleIcon.textContent = '▼';
    } else {
        // Collapse section
        section.classList.add('collapsed');
        header.classList.add('collapsed');
        toggleIcon.textContent = '▶';
    }
}

// Make functions globally accessible for inline event handlers
window.toggleSection = toggleSection;
window.removeLink = removeLink;
window.updateLink = updateLink;

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (!handleUrlParams()) {
            init();
        }
    });
} else {
    if (!handleUrlParams()) {
        init();
    }
}
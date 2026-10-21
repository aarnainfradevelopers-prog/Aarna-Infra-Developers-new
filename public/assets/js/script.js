/**
 * =================================================================
 * FORMS.JS - Complete Form Handler with Custom Modals
 * Aarna Infra Developers Website
 * =================================================================
 * FIXES APPLIED:
 * - submitForm now handles both JSON and plain-text PHP responses
 * - Site visit project field selector fixed (projectname vs project_name)
 * - Button selector fallback added for all form types
 * - Removed dependency on validate.js (remove that script from HTML)
 * =================================================================
 */

(function() {
  "use strict";

  // ========================================================================
  // CUSTOM ALERT MODAL SYSTEM WITH CALLBACK
  // ========================================================================

  function showAlertModal(title, message, type = 'success', onClose = null) {
    const existingModal = document.getElementById('customAlertModal');
    if (existingModal) existingModal.remove();

    const modal = document.createElement('div');
    modal.id = 'customAlertModal';
    modal.className = 'custom-alert-modal';

    const iconMap = {
      'success': '✓',
      'error': '✕',
      'warning': '⚠',
      'info': 'ℹ',
      'download': '📥'
    };

    modal.innerHTML = `
      <div class="custom-alert-overlay"></div>
      <div class="custom-alert-box ${type}">
        <div class="custom-alert-icon ${type}">${iconMap[type] || iconMap.info}</div>
        <h3 class="custom-alert-title">${title}</h3>
        <div class="custom-alert-message">${message}</div>
        <button class="custom-alert-btn ${type}">OK, Got It!</button>
      </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    const closeModal = () => {
      modal.remove();
      document.body.style.overflow = '';
      if (onClose && typeof onClose === 'function') onClose();
    };

    modal.querySelector('.custom-alert-overlay').addEventListener('click', closeModal);
    modal.querySelector('.custom-alert-btn').addEventListener('click', closeModal);
    setTimeout(() => modal.querySelector('.custom-alert-btn').focus(), 100);

    const keyHandler = (e) => {
      if (e.key === 'Enter' || e.key === 'Escape') {
        closeModal();
        document.removeEventListener('keydown', keyHandler);
      }
    };
    document.addEventListener('keydown', keyHandler);
  }

  function showBrochureSuccessModal(projectName, email, onClose = null) {
    const existingModal = document.getElementById('customAlertModal');
    if (existingModal) existingModal.remove();

    const modal = document.createElement('div');
    modal.id = 'customAlertModal';
    modal.className = 'custom-alert-modal';

    modal.innerHTML = `
      <div class="custom-alert-overlay"></div>
      <div class="custom-alert-box download brochure-success">
        <div class="custom-alert-icon download">📥</div>
        <h3 class="custom-alert-title">Brochure Downloaded Successfully!</h3>
        <div class="brochure-success-content">
          <div class="success-checkmark">
            <div class="check-icon">
              <span class="icon-line line-tip"></span>
              <span class="icon-line line-long"></span>
              <div class="icon-circle"></div>
              <div class="icon-fix"></div>
            </div>
          </div>
          <p class="custom-alert-message">
            <strong>${projectName}</strong> brochure has been downloaded successfully!
          </p>
          <div class="download-info">
            <i class="bi bi-check-circle-fill" style="color: #28a745; font-size: 1.2rem;"></i>
            <span style="color: #555; margin-left: 8px;">The PDF file is now available on your device</span>
          </div>
        </div>
        <button class="custom-alert-btn download">
          <i class="bi bi-check-circle"></i> Got It, Thanks!
        </button>
      </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    const closeModal = () => {
      modal.remove();
      document.body.style.overflow = '';
      if (onClose && typeof onClose === 'function') onClose();
    };

    modal.querySelector('.custom-alert-overlay').addEventListener('click', closeModal);
    modal.querySelector('.custom-alert-btn').addEventListener('click', closeModal);

    setTimeout(() => {
      modal.querySelector('.custom-alert-btn').focus();
      const checkmark = modal.querySelector('.success-checkmark');
      if (checkmark) checkmark.classList.add('animate');
    }, 100);

    const keyHandler = (e) => {
      if (e.key === 'Enter' || e.key === 'Escape') {
        closeModal();
        document.removeEventListener('keydown', keyHandler);
      }
    };
    document.addEventListener('keydown', keyHandler);
  }

  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;

    const iconMap = { 'success': '✓', 'error': '✕', 'warning': '⚠', 'info': 'ℹ' };

    toast.innerHTML = `
      <div class="toast-content">
        <span class="toast-icon">${iconMap[type]}</span>
        <span class="toast-message">${message}</span>
      </div>
      <button class="toast-close" onclick="this.closest('.toast-notification').remove()">×</button>
    `;

    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 5000);
  }

  // ========================================================================
  // UTILITY FUNCTIONS
  // ========================================================================

  function validateEmail(email) {
    const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return re.test(String(email).toLowerCase());
  }

  function validatePhone(phone) {
    return /^[0-9]{10}$/.test(phone);
  }

  function validateName(name) {
    return /^[a-zA-Z\s.'-]{2,50}$/.test(name);
  }

  function validatePAN(pan) {
    return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan);
  }

  function validateAadhaar(aadhaar) {
    return /^[0-9]{12}$/.test(aadhaar);
  }

  function sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
  }

  function highlightErrorField(field) {
    if (!field) return;
    field.classList.add('error');
    if (!document.querySelector('.error-scrolled')) {
      field.classList.add('error-scrolled');
      field.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => field.focus(), 500);
    }
  }

  function clearAllErrors(form) {
    if (!form) return;
    form.querySelectorAll('.error').forEach(f => {
      f.classList.remove('error');
      f.classList.remove('error-scrolled');
    });
    form.querySelectorAll('.field-error').forEach(e => e.remove());
  }

  // Gets the submit/action button from any form regardless of type attribute
  function getFormButton(form) {
    return form.querySelector('button[type="submit"]')
        || form.querySelector('button[type="button"]')
        || form.querySelector('button');
  }

  function setLoadingState(button, isLoading) {
    if (!button) return;
    if (isLoading) {
      button.disabled = true;
      button.dataset.originalText = button.innerHTML;
      button.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
    } else {
      button.disabled = false;
      button.innerHTML = button.dataset.originalText || 'Submit';
    }
  }

  // ========================================================================
  // FORM VALIDATION FUNCTIONS
  // ========================================================================

  window.validateContactForm = function() {
    const form = document.querySelector('.php-email-form');
    if (!form) return false;

    clearAllErrors(form);

    const nameField    = form.querySelector('[name="name"]');
    const emailField   = form.querySelector('[name="email"]');
    const subjectField = form.querySelector('[name="subject"]');
    const messageField = form.querySelector('[name="message"]');

    const name    = nameField?.value.trim()    || '';
    const email   = emailField?.value.trim()   || '';
    const subject = subjectField?.value.trim() || '';
    const message = messageField?.value.trim() || '';

    let errors = [];

    if (!name) {
      errors.push('• Name is required');
      highlightErrorField(nameField);
    } else if (name.length < 2) {
      errors.push('• Name must be at least 2 characters');
      highlightErrorField(nameField);
    } else if (!validateName(name)) {
      errors.push('• Name can only contain letters and spaces');
      highlightErrorField(nameField);
    }

    if (!email) {
      errors.push('• Email is required');
      highlightErrorField(emailField);
    } else if (!validateEmail(email)) {
      errors.push('• Please enter a valid email address');
      highlightErrorField(emailField);
    }

    if (!subject) {
      errors.push('• Subject is required');
      highlightErrorField(subjectField);
    } else if (subject.length < 5) {
      errors.push('• Subject must be at least 5 characters');
      highlightErrorField(subjectField);
    }

    if (!message) {
      errors.push('• Message is required');
      highlightErrorField(messageField);
    } else if (message.length < 10) {
      errors.push('• Message must be at least 10 characters');
      highlightErrorField(messageField);
    }

    if (errors.length > 0) {
      showAlertModal('Please Complete All Fields', errors.join('<br>'), 'error');
      return false;
    }

    submitForm(form, 'contact');
    return false;
  };

  window.validateEnquiryForm = function() {
    const form = document.getElementById('customEnquireForm');
    if (!form) return false;

    clearAllErrors(form);

    const nameField    = form.querySelector('[name="name"]');
    const emailField   = form.querySelector('[name="email"]');
    const phoneField   = form.querySelector('[name="phone"]');
    const projectField = form.querySelector('[name="project"]');
    const messageField = form.querySelector('[name="message"]');

    const name    = nameField?.value.trim()    || '';
    const email   = emailField?.value.trim()   || '';
    const phone   = phoneField?.value.trim()   || '';
    const project = projectField?.value        || '';
    const message = messageField?.value.trim() || '';

    let errors = [];

    if (!name) {
      errors.push('• Name is required');
      highlightErrorField(nameField);
    } else if (name.length < 2) {
      errors.push('• Name must be at least 2 characters');
      highlightErrorField(nameField);
    } else if (!validateName(name)) {
      errors.push('• Name can only contain letters and spaces');
      highlightErrorField(nameField);
    }

    if (!email) {
      errors.push('• Email is required');
      highlightErrorField(emailField);
    } else if (!validateEmail(email)) {
      errors.push('• Please enter a valid email address');
      highlightErrorField(emailField);
    }

    if (!phone) {
      errors.push('• Phone is required');
      highlightErrorField(phoneField);
    } else if (!validatePhone(phone)) {
      errors.push('• Please enter a valid 10-digit mobile number');
      highlightErrorField(phoneField);
    }

    if (!project) {
      errors.push('• Please select a project');
      highlightErrorField(projectField);
    }

    if (!message) {
      errors.push('• Message is required');
      highlightErrorField(messageField);
    } else if (message.length < 10) {
      errors.push('• Message must be at least 10 characters');
      highlightErrorField(messageField);
    }

    if (errors.length > 0) {
      showAlertModal('Please Complete All Fields', errors.join('<br>'), 'error');
      return false;
    }

    submitForm(form, 'enquiry');
    return false;
  };

  window.validateForm = function() {
    const form = document.getElementById('RequestForm');
    if (!form) return false;

    clearAllErrors(form);

    const nameField    = form.querySelector('[name="name"]');
    const emailField   = form.querySelector('[name="email"]');
    const phoneField   = form.querySelector('[name="phone"]');
    const messageField = form.querySelector('[name="message"]');

    const name    = nameField?.value.trim()    || '';
    const email   = emailField?.value.trim()   || '';
    const phone   = phoneField?.value.trim()   || '';
    const message = messageField?.value.trim() || '';

    let errors = [];

    if (!name) {
      errors.push('• Name is required');
      highlightErrorField(nameField);
    } else if (name.length < 2) {
      errors.push('• Name must be at least 2 characters');
      highlightErrorField(nameField);
    } else if (!validateName(name)) {
      errors.push('• Name can only contain letters and spaces');
      highlightErrorField(nameField);
    }

    if (!email) {
      errors.push('• Email is required');
      highlightErrorField(emailField);
    } else if (!validateEmail(email)) {
      errors.push('• Please enter a valid email address');
      highlightErrorField(emailField);
    }

    if (!phone) {
      errors.push('• Phone is required');
      highlightErrorField(phoneField);
    } else if (!validatePhone(phone)) {
      errors.push('• Please enter a valid 10-digit mobile number');
      highlightErrorField(phoneField);
    }

    if (!message) {
      errors.push('• Message is required');
      highlightErrorField(messageField);
    } else if (message.length < 10) {
      errors.push('• Message must be at least 10 characters');
      highlightErrorField(messageField);
    }

    if (errors.length > 0) {
      showAlertModal('Please Complete All Fields', errors.join('<br>'), 'error');
      return false;
    }

    submitForm(form, 'request');
    return false;
  };

  window.validateSiteVisitForm = function() {
    // FIX: selector targets .property-contact form OR any form with sitevisit fields
    const form = document.querySelector('.property-contact form')
              || document.querySelector('form[action*="sitevisit"]');
    if (!form) return false;

    clearAllErrors(form);

    const nameField      = form.querySelector('[name="inputName"]');
    const mobileField    = form.querySelector('[name="inputMobile"]');
    const visitDateField = form.querySelector('[name="visitDate"]');
    const visitTimeField = form.querySelector('[name="visitTime"]');
    const messageField   = form.querySelector('[name="textMessage"]');

    // FIX: Yuvapark.html uses name="projectname" (no underscore)
    // Support both variants
    const projectField   = form.querySelector('[name="projectname"]')
                        || form.querySelector('[name="project_name"]')
                        || form.querySelector('[name="project"]');

    const name      = nameField?.value.trim()    || '';
    const mobile    = mobileField?.value.trim()  || '';
    const visitDate = visitDateField?.value      || '';
    const visitTime = visitTimeField?.value      || '';
    const message   = messageField?.value.trim() || '';
    const project   = projectField?.value        || '';

    let errors = [];

    if (!name) {
      errors.push('• Name is required');
      highlightErrorField(nameField);
    } else if (name.length < 2) {
      errors.push('• Name must be at least 2 characters');
      highlightErrorField(nameField);
    } else if (!validateName(name)) {
      errors.push('• Name can only contain letters and spaces');
      highlightErrorField(nameField);
    }

    if (!mobile) {
      errors.push('• Mobile is required');
      highlightErrorField(mobileField);
    } else if (!validatePhone(mobile)) {
      errors.push('• Please enter a valid 10-digit mobile number');
      highlightErrorField(mobileField);
    }

    if (!visitDate) {
      errors.push('• Please select a visit date');
      highlightErrorField(visitDateField);
    } else {
      const selectedDate = new Date(visitDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        errors.push('• Please select a future date');
        highlightErrorField(visitDateField);
      }
    }

    if (!visitTime) {
      errors.push('• Please select a visit time');
      highlightErrorField(visitTimeField);
    }

    if (!message) {
      errors.push('• Message is required');
      highlightErrorField(messageField);
    } else if (message.length < 5) {
      errors.push('• Message must be at least 5 characters');
      highlightErrorField(messageField);
    }

    // Only validate project if field exists and is a visible select/input
    if (projectField && projectField.type !== 'hidden' && !project) {
      errors.push('• Please select a project');
      highlightErrorField(projectField);
    }

    if (errors.length > 0) {
      showAlertModal('Please Complete All Fields', errors.join('<br>'), 'error');
      return false;
    }

    submitForm(form, 'sitevisit');
    return false;
  };

  window.validateBrochureForm = function() {
    const form = document.getElementById('BrochureDownloadForm');
    if (!form) return false;

    clearAllErrors(form);

    const nameField    = form.querySelector('[name="name"]');
    const emailField   = form.querySelector('[name="email"]');
    const phoneField   = form.querySelector('[name="phone"]');
    const projectField = form.querySelector('[name="project"]');

    const name    = nameField?.value.trim()  || '';
    const email   = emailField?.value.trim() || '';
    const phone   = phoneField?.value.trim() || '';
    const project = projectField?.value      || '';

    let errors = [];

    if (!name) {
      errors.push('• Name is required');
      highlightErrorField(nameField);
    } else if (name.length < 2) {
      errors.push('• Name must be at least 2 characters');
      highlightErrorField(nameField);
    } else if (!validateName(name)) {
      errors.push('• Name can only contain letters and spaces');
      highlightErrorField(nameField);
    }

    if (!email) {
      errors.push('• Email is required');
      highlightErrorField(emailField);
    } else if (!validateEmail(email)) {
      errors.push('• Please enter a valid email address');
      highlightErrorField(emailField);
    }

    if (!phone) {
      errors.push('• Phone is required');
      highlightErrorField(phoneField);
    } else if (!validatePhone(phone)) {
      errors.push('• Please enter a valid 10-digit mobile number');
      highlightErrorField(phoneField);
    }

    if (!project) {
      errors.push('• Please select a project');
      highlightErrorField(projectField);
    }

    if (errors.length > 0) {
      showAlertModal('Please Complete All Fields', errors.join('<br>'), 'error');
      return false;
    }

    return true;
  };

  window.validateChannelPartnerForm = function() {
    const form = document.getElementById('channelPartnerForm');
    if (!form) return false;

    clearAllErrors(form);

    const fullNameField          = form.querySelector('[name="fullName"]');
    const companyNameField       = form.querySelector('[name="companyName"]');
    const emailField             = form.querySelector('[name="email"]');
    const phoneField             = form.querySelector('[name="phone"]');
    const panNumberField         = form.querySelector('[name="panNumber"]');
    const aadhaarNumberField     = form.querySelector('[name="aadhaarNumber"]');
    const businessTypeField      = form.querySelector('[name="businessType"]');
    const registeredAddressField = form.querySelector('[name="registeredAddress"]');

    const fullName          = fullNameField?.value.trim()                || '';
    const companyName       = companyNameField?.value.trim()             || '';
    const email             = emailField?.value.trim()                   || '';
    const phone             = phoneField?.value.trim()                   || '';
    const panNumber         = panNumberField?.value.trim().toUpperCase() || '';
    const aadhaarNumber     = aadhaarNumberField?.value.trim()           || '';
    const businessType      = businessTypeField?.value                   || '';
    const registeredAddress = registeredAddressField?.value.trim()       || '';

    let errors = [];

    if (!fullName) {
      errors.push('• Full name is required');
      highlightErrorField(fullNameField);
    } else if (fullName.length < 3) {
      errors.push('• Full name must be at least 3 characters');
      highlightErrorField(fullNameField);
    } else if (!validateName(fullName)) {
      errors.push('• Full name can only contain letters and spaces');
      highlightErrorField(fullNameField);
    }

    if (!companyName) {
      errors.push('• Company name is required');
      highlightErrorField(companyNameField);
    } else if (companyName.length < 3) {
      errors.push('• Company name must be at least 3 characters');
      highlightErrorField(companyNameField);
    }

    if (!email) {
      errors.push('• Email is required');
      highlightErrorField(emailField);
    } else if (!validateEmail(email)) {
      errors.push('• Please enter a valid email address');
      highlightErrorField(emailField);
    }

    if (!phone) {
      errors.push('• Phone is required');
      highlightErrorField(phoneField);
    } else if (!validatePhone(phone)) {
      errors.push('• Please enter a valid 10-digit phone number');
      highlightErrorField(phoneField);
    }

    if (!panNumber) {
      errors.push('• PAN number is required');
      highlightErrorField(panNumberField);
    } else if (!validatePAN(panNumber)) {
      errors.push('• Please enter a valid PAN (Format: ABCDE1234F)');
      highlightErrorField(panNumberField);
    }

    if (!aadhaarNumber) {
      errors.push('• Aadhaar number is required');
      highlightErrorField(aadhaarNumberField);
    } else if (!validateAadhaar(aadhaarNumber)) {
      errors.push('• Please enter a valid 12-digit Aadhaar number');
      highlightErrorField(aadhaarNumberField);
    }

    if (!businessType) {
      errors.push('• Please select business type');
      highlightErrorField(businessTypeField);
    }

    if (!registeredAddress) {
      errors.push('• Registered address is required');
      highlightErrorField(registeredAddressField);
    } else if (registeredAddress.length < 10) {
      errors.push('• Please enter complete address (minimum 10 characters)');
      highlightErrorField(registeredAddressField);
    }

    if (errors.length > 0) {
      showAlertModal('Please Complete All Fields', errors.join('<br>'), 'error');
      return false;
    }

    submitForm(form, 'channelpartner');
    return false;
  };

  // ========================================================================
  // FORM SUBMISSION
  // ========================================================================

  /**
   * Submit form via AJAX.
   *
   * FIX: Uses response.text() first, then tries JSON.parse().
   * This handles BOTH old PHP files (returning plain text like "OK")
   * AND updated PHP files (returning JSON like {"success":true}).
   * Previously response.json() threw a SyntaxError on plain-text responses
   * which fell into .catch() → "Unable to submit form" error.
   */
  function submitForm(form, formType) {
    const submitBtn = getFormButton(form);
    setLoadingState(submitBtn, true);
    showToast('Submitting your information...', 'info');

    const formData = new FormData(form);
    const action   = form.getAttribute('action');

    if (!action) {
      setLoadingState(submitBtn, false);
      showAlertModal('Configuration Error', 'Form action is missing. Please contact support.', 'error');
      return;
    }

    fetch(action, {
      method: 'POST',
      body: formData
    })
    .then(response => {
      // Always read as text first to avoid JSON parse crash
      return response.text();
    })
    .then(text => {
      setLoadingState(submitBtn, false);

      // Try to parse as JSON (updated PHP files return JSON)
      let data = null;
      try {
        data = JSON.parse(text);
      } catch (e) {
        // Not JSON — old PHP file returning plain text
        data = null;
      }

      if (data !== null) {
        // JSON response path (modern PHP)
        if (!data.success) {
          showAlertModal(
            'Submission Failed',
            data.message || 'An error occurred. Please try again.',
            'error'
          );
          return;
        }
      } else {
        // Plain text response path (legacy PHP)
        // Treat any response that doesn't contain 'error' as success
        if (text.toLowerCase().includes('error')) {
          showAlertModal(
            'Submission Failed',
            text.replace(/error:/gi, '').trim() || 'An error occurred. Please try again.',
            'error'
          );
          return;
        }
      }

      // SUCCESS — show appropriate modal
      const successMessages = {
        'contact': {
          title: 'Message Sent Successfully!',
          message: 'Thank you for contacting us. Our team will respond within 24 hours.'
        },
        'enquiry': {
          title: 'Enquiry Submitted!',
          message: 'Thank you for your interest. Our property consultant will contact you shortly.'
        },
        'request': {
          title: 'Callback Request Received!',
          message: 'We have received your callback request. Our team will call you within 2 hours.'
        },
        'sitevisit': {
          title: 'Site Visit Scheduled!',
          message: 'Your site visit has been scheduled. We will send you a confirmation shortly.'
        },
        'channelpartner': {
          title: 'Application Submitted!',
          message: 'Thank you for applying as a Channel Partner. Our team will review and contact you within 48 hours.'
        }
      };

      const success = successMessages[formType] || {
        title: 'Success!',
        message: 'Your form has been submitted successfully.'
      };

      showAlertModal(success.title, success.message, 'success', () => {
        form.reset();
        clearAllErrors(form);
        closeAllPopups();
      });

      showToast('Form submitted successfully!', 'success');
    })
    .catch(error => {
      setLoadingState(submitBtn, false);
      showAlertModal(
        'Network Error',
        'Unable to reach the server. Please check your internet connection and try again.',
        'error'
      );
      console.error('Form submission error:', error);
    });
  }

  /**
   * Submit Brochure Form and Trigger Download
   * FIX: Removed target="_blank" (conflicts with download attribute)
   * FIX: Uses getFormButton() for correct button selection
   */
  window.submitBrochureForm = function() {
    const form = document.getElementById('BrochureDownloadForm');
    if (!form) return;

    if (!validateBrochureForm()) return;

    const submitBtn = getFormButton(form);
    setLoadingState(submitBtn, true);
    showToast('Processing your request...', 'info');

    const formData = new FormData(form);
    const action   = form.getAttribute('action');

    fetch(action, {
      method: 'POST',
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      setLoadingState(submitBtn, false);

      if (!data.success) {
        showAlertModal(
          'Download Failed',
          data.message || 'An error occurred. Please try again.',
          'error'
        );
        return;
      }

      const projectName = data.project;
      const email       = data.email;
      const downloadUrl = data.download_url; // e.g. "/assets/img/brochure/..."
      const fileName    = data.file_name;

      showBrochureSuccessModal(projectName, email, () => {
        closeBrochurePopup();
        form.reset();
        clearAllErrors(form);
      });

      setTimeout(() => {
        const link = document.createElement('a');
        link.href          = downloadUrl;
        link.download      = fileName;
        // No target="_blank" — conflicts with download attribute
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('Brochure downloaded successfully!', 'success');
      }, 500);
    })
    .catch(error => {
      setLoadingState(submitBtn, false);
      showAlertModal(
        'Network Error',
        'An error occurred. Please check your connection and try again.',
        'error'
      );
      console.error('Brochure form error:', error);
    });
  };

  // ========================================================================
  // POPUP CONTROL FUNCTIONS
  // ========================================================================

  window.openBrochurePopup = function() {
    const popup = document.getElementById('brochure-popup');
    if (popup) {
      popup.style.display = 'block';
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeBrochurePopup = function() {
    const popup = document.getElementById('brochure-popup');
    if (popup) {
      popup.style.display = 'none';
      document.body.style.overflow = '';
    }
  };

  window.openGeneralPopup = function() {
    const popup = document.getElementById('general-popup');
    if (popup) {
      popup.style.display = 'block';
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeGeneralPopup = function() {
    const popup = document.getElementById('general-popup');
    if (popup) {
      popup.style.display = 'none';
      document.body.style.overflow = '';
    }
  };

  window.openPopup = function(popupId) {
    const popup   = document.getElementById(popupId);
    const overlay = document.querySelector('.overlay');
    if (popup) {
      popup.classList.add('active');
      popup.style.display = 'block';
      document.body.style.overflow = 'hidden';
    }
    if (overlay) {
      overlay.classList.add('active');
      overlay.style.display = 'block';
    }
  };

  window.closeEnquirePopup = function() {
    const popup   = document.getElementById('customEnquirePopup');
    const overlay = document.querySelector('.overlay');
    if (popup) {
      popup.classList.remove('active');
      popup.style.display = 'none';
      document.body.style.overflow = '';
    }
    if (overlay) {
      overlay.classList.remove('active');
      overlay.style.display = 'none';
    }
  };

  function closeAllPopups() {
    closeBrochurePopup();
    closeGeneralPopup();
    closeEnquirePopup();
    document.body.style.overflow = '';
  }

  // ========================================================================
  // EVENT LISTENERS & INITIALIZATION
  // ========================================================================

  document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Initializing Forms.js...');

    // Contact Form — prevent default HTML submit, use custom handler
    const contactForm = document.querySelector('.php-email-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopImmediatePropagation(); // Stop validate.js from also handling it
        validateContactForm();
      });
    }

    // Popup Close Buttons
    const closeBtn = document.getElementById('close');
    if (closeBtn) closeBtn.addEventListener('click', closeBrochurePopup);

    const closeBtnGeneral = document.getElementById('close-btn');
    if (closeBtnGeneral) closeBtnGeneral.addEventListener('click', closeGeneralPopup);

    const closeEnquireBtn = document.getElementById('customCloseEnquire');
    if (closeEnquireBtn) closeEnquireBtn.addEventListener('click', closeEnquirePopup);

    const openEnquireBtn = document.getElementById('customOpenEnquirePopup');
    if (openEnquireBtn) {
      openEnquireBtn.addEventListener('click', function() {
        openPopup('customEnquirePopup');
      });
    }

    // Close popup on outside click
    window.addEventListener('click', function(event) {
      const brochurePopup = document.getElementById('brochure-popup');
      const generalPopup  = document.getElementById('general-popup');
      if (event.target === brochurePopup) closeBrochurePopup();
      if (event.target === generalPopup)  closeGeneralPopup();
      if (event.target.classList && event.target.classList.contains('overlay')) closeEnquirePopup();
    });

    // Auto-set minimum visit date to tomorrow
    const visitDateInputs = document.querySelectorAll('[name="visitDate"]');
    visitDateInputs.forEach(input => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      input.setAttribute('min', tomorrow.toISOString().split('T')[0]);
    });

    // PAN card: auto-uppercase, max 10 chars
    document.querySelectorAll('[name="panNumber"], [name="pan_card"]').forEach(input => {
      input.addEventListener('input', function() {
        this.value = this.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (this.value.length > 10) this.value = this.value.substr(0, 10);
      });
    });

    // Phone: digits only, max 10
    document.querySelectorAll(
      'input[type="tel"], [name="phone"], [name="mobile"], [name="inputMobile"], [name="whatsapp"]'
    ).forEach(input => {
      input.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '');
        if (this.value.length > 10) this.value = this.value.substr(0, 10);
      });
    });

    // Aadhaar: digits only, max 12
    document.querySelectorAll('[name="aadhaarNumber"], [name="aadhaar"]').forEach(input => {
      input.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '');
        if (this.value.length > 12) this.value = this.value.substr(0, 12);
      });
    });

    // Name: letters, spaces, dots, hyphens only
    document.querySelectorAll('[name="name"], [name="fullName"], [name="inputName"]').forEach(input => {
      input.addEventListener('input', function() {
        this.value = this.value.replace(/[^a-zA-Z\s.'-]/g, '');
      });
    });

    // Email: auto lowercase on blur
    document.querySelectorAll('[type="email"], [name="email"]').forEach(input => {
      input.addEventListener('blur', function() {
        this.value = this.value.toLowerCase().trim();
      });
    });

    // Prevent Enter key submission except in textarea
    document.querySelectorAll('form').forEach(form => {
      form.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
          e.preventDefault();
        }
      });
    });

    // Clear error highlight on input
    document.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('input', function() {
        this.classList.remove('error', 'error-scrolled');
      });
    });

    console.log('✅ Forms.js initialized successfully!');
    console.log('📝 All form validations active');
    console.log('🎨 Custom modals ready');
    console.log('🔔 Toast notifications enabled');
  });

  // ========================================================================
  // PUBLIC API
  // ========================================================================

  window.AarnaForms = {
    validateEmail,
    validatePhone,
    validateName,
    validatePAN,
    validateAadhaar,
    showAlertModal,
    showBrochureSuccessModal,
    showToast,
    sanitizeInput
  };

})();

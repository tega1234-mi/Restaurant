// Booking Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.querySelector('form');
    
    if (bookingForm) {
        // Update form action to use FormSubmit.co for email delivery
        bookingForm.action = 'https://formsubmit.co/tegaiayide@gmail.com';
        bookingForm.method = 'POST';
        
        // Add honeypot field for security
        const honeypot = document.createElement('input');
        honeypot.type = 'hidden';
        honeypot.name = '_captcha';
        honeypot.value = 'false';
        bookingForm.appendChild(honeypot);
        
        // Add success page redirect
        const successRedirect = document.createElement('input');
        successRedirect.type = 'hidden';
        successRedirect.name = '_next';
        successRedirect.value = window.location.origin + '/?booking=success';
        bookingForm.appendChild(successRedirect);
        
        // Add subject line
        const subject = document.createElement('input');
        subject.type = 'hidden';
        subject.name = '_subject';
        subject.value = 'New Restaurant Booking Request';
        bookingForm.appendChild(subject);
        
        // Add autoresponse email to customer
        const autoReply = document.createElement('input');
        autoReply.type = 'hidden';
        autoReply.name = '_autoresponse';
        autoReply.value = 'Thank you for your booking request! We will confirm your reservation shortly.';
        bookingForm.appendChild(autoReply);
        
        // Add form submission handler
        bookingForm.addEventListener('submit', function(e) {
            // Basic validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const datetime = document.getElementById('datetime').value.trim();
            const people = document.getElementById('select1').value;
            const message = document.getElementById('message').value.trim();
            
            // Validate required fields
            if (!name) {
                e.preventDefault();
                showAlert('Please enter your name', 'danger');
                return;
            }
            
            if (!email || !isValidEmail(email)) {
                e.preventDefault();
                showAlert('Please enter a valid email address', 'danger');
                return;
            }
            
            if (!datetime) {
                e.preventDefault();
                showAlert('Please select a date and time', 'danger');
                return;
            }
            
            if (!people) {
                e.preventDefault();
                showAlert('Please select number of people', 'danger');
                return;
            }
            
            // Create professional formatted email content
            const bookingDetailsHTML = formatBookingDetails(name, email, datetime, people, message);
            
            // Add formatted data fields
            const formattedData = document.createElement('input');
            formattedData.type = 'hidden';
            formattedData.name = 'message';
            formattedData.value = bookingDetailsHTML;
            bookingForm.appendChild(formattedData);
            
            // Add customer email field
            const customerEmail = document.createElement('input');
            customerEmail.type = 'hidden';
            customerEmail.name = 'email';
            customerEmail.value = email;
            bookingForm.appendChild(customerEmail);
            
            // Show loading state
            const submitBtn = bookingForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Booking...';
            
            // Restore button after submission
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
        
        // Check for success parameter in URL
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('booking') === 'success') {
            showAlert('Your booking has been received! We will contact you shortly.', 'success');
            bookingForm.reset();
        }
    }
});

/**
 * Format booking details in professional HTML format
 */
function formatBookingDetails(name, email, datetime, people, message) {
    const currentDate = new Date().toLocaleString();
    const peopleCount = people === '1' ? '1 Person' : `${people} People`;
    
    const formattedEmail = `
╔════════════════════════════════════════════════════════════╗
║                    RESTAURANT BOOKING                       ║
║                  RESERVATION CONFIRMATION                   ║
╚════════════════════════════════════════════════════════════╝

—————————————————————————————————————————————————————————————
CUSTOMER INFORMATION
—————————————————————————————————————————————————————————————

Full Name:              ${name}
Email Address:         ${email}
Contact Email:         ${email}

—————————————————————————————————————————————————————————————
RESERVATION DETAILS
—————————————————————————————————————————————————————————————

Date & Time:           ${datetime}
Number of Guests:      ${peopleCount}
Special Request(s):    ${message && message.length > 0 ? message : 'None'}

—————————————————————————————————————————————————————————————
BOOKING INFORMATION
—————————————————————————————————————————————————————————————

Booking Received:      ${currentDate}
Booking Status:        PENDING CONFIRMATION
Reference Type:        Online Table Reservation

—————————————————————————————————————————————————————————————

IMPORTANT NOTICE:
✓ Please arrive 10-15 minutes before your reserved time
✓ If you need to cancel or modify, please contact us as soon as possible
✓ A confirmation email will be sent to your email address
✓ For any changes, call us or email us directly

—————————————————————————————————————————————————————————————

Thank you for choosing our restaurant!
We look forward to serving you.

Best Regards,
Restaurant Management Team

═════════════════════════════════════════════════════════════
`;
    
    return formattedEmail;
}

/**
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show alert message
 */
function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlert = document.querySelector('.booking-alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show booking-alert`;
    alert.setAttribute('role', 'alert');
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    // Insert alert before the form
    const bookingForm = document.querySelector('form');
    if (bookingForm) {
        bookingForm.parentElement.insertBefore(alert, bookingForm);
    }
    
    // Auto-dismiss success alerts after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            alert.remove();
        }, 5000);
    }
}

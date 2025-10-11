document.addEventListener('DOMContentLoaded', function() {
    // Form validation
    const form = document.getElementById('checkout-form');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const firstNameInput = document.getElementById('first-name');
    const lastNameInput = document.getElementById('last-name');
    const addressInput = document.getElementById('address');
    const cityInput = document.getElementById('city');
    const countryInput = document.getElementById('country');
    const stateInput = document.getElementById('state');
    const zipInput = document.getElementById('zip');
    const cardNumberInput = document.getElementById('card-number');
    const expiryDateInput = document.getElementById('expiry-date');
    const cvvInput = document.getElementById('cvv');

    // Payment method toggle
    const creditCardRadio = document.getElementById('credit-card');
    const paypalRadio = document.getElementById('paypal');
    const creditCardDetails = document.getElementById('credit-card-details');

    // Promo code
    const promoCodeInput = document.getElementById('promo-code');
    const applyPromoButton = document.getElementById('apply-promo');

    // Format card number with spaces
    cardNumberInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        let formattedValue = '';
        
        for (let i = 0; i < value.length; i++) {
            if (i > 0 && i % 4 === 0) {
                formattedValue += ' ';
            }
            formattedValue += value[i];
        }
        
        e.target.value = formattedValue.substring(0, 19); // Limit to 16 digits + 3 spaces
    });

    // Format expiry date
    expiryDateInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        
        if (value.length > 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        
        e.target.value = value;
    });

    // Limit CVV to 3 or 4 digits
    cvvInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        e.target.value = value.substring(0, 4);
    });

    // Toggle payment method details
    creditCardRadio.addEventListener('change', function() {
        if (this.checked) {
            creditCardDetails.style.display = 'block';
        }
    });

    paypalRadio.addEventListener('change', function() {
        if (this.checked) {
            creditCardDetails.style.display = 'none';
        }
    });

    // Apply promo code
    applyPromoButton.addEventListener('click', function(e) {
        e.preventDefault();
        const promoCode = promoCodeInput.value.trim();
        
        if (promoCode === '') {
            alert('Please enter a promo code');
            return;
        }
        
        // Example promo codes
        if (promoCode.toUpperCase() === 'DISCOUNT10') {
            alert('Promo code applied! 10% discount');
            // Here you would update the order summary with the discount
        } else if (promoCode.toUpperCase() === 'FREESHIP') {
            alert('Promo code applied! Free shipping');
            // Here you would update the order summary with free shipping
        } else {
            alert('Invalid promo code');
        }
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Reset error messages
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(message => {
            message.textContent = '';
        });
        
        let isValid = true;
        
        // Validate email
        if (!validateEmail(emailInput.value)) {
            document.getElementById('email-error').textContent = 'Please enter a valid email address';
            isValid = false;
        }
        
        // Validate phone
        if (!validatePhone(phoneInput.value)) {
            document.getElementById('phone-error').textContent = 'Please enter a valid phone number';
            isValid = false;
        }
        
        // Validate required fields
        if (firstNameInput.value.trim() === '') {
            document.getElementById('first-name-error').textContent = 'First name is required';
            isValid = false;
        }
        
        if (lastNameInput.value.trim() === '') {
            document.getElementById('last-name-error').textContent = 'Last name is required';
            isValid = false;
        }
        
        if (addressInput.value.trim() === '') {
            document.getElementById('address-error').textContent = 'Address is required';
            isValid = false;
        }
        
        if (cityInput.value.trim() === '') {
            document.getElementById('city-error').textContent = 'City is required';
            isValid = false;
        }
        
        if (countryInput.value === '') {
            document.getElementById('country-error').textContent = 'Please select a country';
            isValid = false;
        }
        
        if (stateInput.value.trim() === '') {
            document.getElementById('state-error').textContent = 'State/Province is required';
            isValid = false;
        }
        
        if (zipInput.value.trim() === '') {
            document.getElementById('zip-error').textContent = 'ZIP/Postal code is required';
            isValid = false;
        }
        
        // Validate credit card details if credit card is selected
        if (creditCardRadio.checked) {
            if (!validateCardNumber(cardNumberInput.value)) {
                document.getElementById('card-number-error').textContent = 'Please enter a valid card number';
                isValid = false;
            }
            
            if (!validateExpiryDate(expiryDateInput.value)) {
                document.getElementById('expiry-date-error').textContent = 'Please enter a valid expiry date (MM/YY)';
                isValid = false;
            }
            
            if (!validateCVV(cvvInput.value)) {
                document.getElementById('cvv-error').textContent = 'Please enter a valid CVV';
                isValid = false;
            }
        }
        
        if (isValid) {
            // Form is valid, submit it
            alert('Order placed successfully! Thank you for your purchase.');
            // Here you would typically submit the form to your server
            // form.submit();
        }
    });

    // Validation functions
    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    function validatePhone(phone) {
        const re = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
        return re.test(String(phone));
    }

    function validateCardNumber(cardNumber) {
        // Remove spaces and check if it's a valid card number (simplified)
        const number = cardNumber.replace(/\s+/g, '');
        return number.length >= 13 && number.length <= 19 && !isNaN(number);
    }

    function validateExpiryDate(expiryDate) {
        // Check format MM/YY
        const re = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
        if (!re.test(expiryDate)) {
            return false;
        }
        
        // Check if the date is in the future
        const parts = expiryDate.split('/');
        const month = parseInt(parts[0], 10);
        const year = parseInt('20' + parts[1], 10);
        
        const now = new Date();
        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth() + 1; // JavaScript months are 0-based
        
        if (year < currentYear || (year === currentYear && month < currentMonth)) {
            return false;
        }
        
        return true;
    }

    function validateCVV(cvv) {
        // CVV should be 3 or 4 digits
        const re = /^[0-9]{3,4}$/;
        return re.test(cvv);
    }
});
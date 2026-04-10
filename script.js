// Form validation and date setup
document.addEventListener('DOMContentLoaded', () => {
    
    // Setup initial dates
    const departDateInput = document.getElementById('departDate');
    const returnDateInput = document.getElementById('returnDate');
    
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    
    // Set min date for departure to today
    departDateInput.setAttribute('min', todayStr);
    departDateInput.value = todayStr;
    
    // Set return date minimum to departure date
    departDateInput.addEventListener('change', (e) => {
        returnDateInput.setAttribute('min', e.target.value);
        if(returnDateInput.value && returnDateInput.value < e.target.value) {
            returnDateInput.value = e.target.value;
        }
    });

    // Search form submission
    const searchForm = document.getElementById('searchForm');
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const from = document.getElementById('fromInput').value;
        const to = document.getElementById('toInput').value;
        const submitBtn = document.querySelector('.search-submit-btn');
        
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Searching...';
        
        // Simulate network request
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            alert(`Searching for flights from ${from} to ${to}... (This is a front-end simulation)`);
        }, 1500);
    });

    // Booking Modals
    const bookingModalElement = document.getElementById('bookingModal');
    const bookingModal = new bootstrap.Modal(bookingModalElement);
    const modalDestName = document.getElementById('modalDestName');

    // Handle "Explore Packages" (Destination Cards)
    document.querySelectorAll('.book-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const dest = e.target.getAttribute('data-dest');
            modalDestName.textContent = `Package for ${dest}`;
            bookingModal.show();
        });
    });

    // Handle "Book Now" (Hotel Cards)
    document.querySelectorAll('.book-now-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const hotel = e.target.getAttribute('data-hotel');
            modalDestName.textContent = `Booking at ${hotel}`;
            bookingModal.show();
        });
    });

    // Handle Checkout Form
    const checkoutForm = document.getElementById('checkoutForm');
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = checkoutForm.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            bookingModal.hide();
            
            // Show success alert using simple alert
            alert("Payment processed successfully! Your booking is confirmed.");
            checkoutForm.reset();
        }, 2000);
    });

    // One-Way / Round-Trip toggles
    document.querySelectorAll('.search-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active', 'bg-primary', 'text-white'));
            e.target.classList.add('active');
            
            if (e.target.textContent === 'One Way') {
                returnDateInput.disabled = true;
                returnDateInput.value = '';
            } else {
                returnDateInput.disabled = false;
            }
        });
    });

    // Set Initial state for Return Date (Disabled since One Way is active by default)
    returnDateInput.disabled = true;
});

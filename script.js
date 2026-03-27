// Smooth scroll to products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Handle Form Submission
document.getElementById('orderForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Stop page from refreshing

    const name = document.getElementById('name').value;
    const fish = document.getElementById('fishType').value;
    const feedback = document.getElementById('formFeedback');

    // Simple validation/interaction
    feedback.style.color = "green";
    feedback.innerHTML = `Thank you, ${name}! We have received your inquiry for ${fish}. We will contact you shortly.`;

    // Clear the form
    this.reset();
});
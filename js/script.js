document.addEventListener('DOMContentLoaded', () => {
    const watermark = document.getElementById('dnx-watermark');
    const dnxSection = document.getElementById('dnx-section');
    const closeBtn = document.getElementById('close-dnx');
    const mainContent = document.getElementById('main-content');

    // Open DNX Section
    watermark.addEventListener('click', () => {
        // Fade out main content
        mainContent.classList.add('fade-out');
        
        // Show DNX section
        dnxSection.classList.remove('hidden');
        // Small delay to allow display:block to apply before animation
        setTimeout(() => {
            dnxSection.classList.add('visible');
            document.body.style.overflow = 'hidden'; // Prevent scrolling body
        }, 10);
    });

    // Close DNX Section
    closeBtn.addEventListener('click', () => {
        dnxSection.classList.remove('visible');
        
        // Wait for transition to finish
        setTimeout(() => {
            dnxSection.classList.add('hidden');
            mainContent.classList.remove('fade-out');
            document.body.style.overflow = ''; // Restore scrolling
        }, 500);
    });
});

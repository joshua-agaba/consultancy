/**
 * Mentora Swiss Design Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    initAccordion();
});

function initAccordion() {
    const triggers = document.querySelectorAll('.acc-trigger');
    
    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const targetId = trigger.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            
            // Close other items
            document.querySelectorAll('.acc-content').forEach(content => {
                if (content !== targetContent) {
                    content.classList.remove('active');
                    content.previousElementSibling.classList.remove('active');
                }
            });

            // Toggle current item
            trigger.classList.toggle('active');
            targetContent.classList.toggle('active');
        });
    });
}


// PayPal Replica JavaScript
let currentModal = null;

// Open Send Money Modal
function openSendModal() {
    const modal = document.getElementById('sendModal');
    modal.style.display = 'block';
    currentModal = modal;
}

// Close Send Money Modal
function closeSendModal() {
    const modal = document.getElementById('sendModal');
    modal.style.display = 'none';
}

// Open Hold Message Modal
function openHoldModal() {
    const modal = document.getElementById('holdModal');
    modal.style.display = 'block';
    currentModal = modal;
}

// Close Hold Message Modal
function closeHoldModal() {
    const modal = document.getElementById('holdModal');
    modal.style.display = 'none';
}

// Handle Send Money Form Submission
function handleSendMoney(event) {
    event.preventDefault();
    
    // Close the send modal
    closeSendModal();
    
    // Show the hold message
    setTimeout(() => {
        openHoldModal();
    }, 300);
}

// Open Add Money Tab
function openAddMoneyTab() {
    const modal = document.getElementById('addMoneyModal');
    modal.style.display = 'block';
}

// Close Add Money Tab
function closeAddMoneyTab() {
    const modal = document.getElementById('addMoneyModal');
    modal.style.display = 'none';
}

// Set Amount from Preset Values
function setAmount(value) {
    const input = document.getElementById('customAmount');
    input.value = value;
}

// Format Amount with Commas
function formatAmount() {
    const input = document.getElementById('customAmount');
    let value = input.value.replace(/,/g, '');
    if (!isNaN(value)) {
        input.value = Number(value).toLocaleString();
    }
}

// Add Money Functionality
function addMoney() {
    const amount = document.getElementById('customAmount').value;
    alert(`You have added $${amount} to your PayPal balance.`);
    closeAddMoneyTab();
}

// Show Tab Functionality
function showTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => {
        tab.style.display = 'none';
    });
    document.getElementById(tabName).style.display = 'block';
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (currentModal && event.target === currentModal) {
        currentModal.style.display = 'none';
    }
}

// Prevent scrolling on the main container
document.addEventListener('touchmove', function(e) {
    e.preventDefault();
}, { passive: false });

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.action-btn, .send-btn, .continue-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Simulate PayPal's loading states
function showLoadingState() {
    const sendBtn = document.querySelector('.send-btn');
    if (sendBtn) {
        sendBtn.innerHTML = 'Processing...';
        sendBtn.disabled = true;
        
        setTimeout(() => {
            sendBtn.innerHTML = 'Send Now';
            sendBtn.disabled = false;
        }, 2000);
    }
}

// Enhanced form validation
document.getElementById('sendForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = this.querySelector('input[type="email"]').value;
    const amount = this.querySelector('input[type="number"]').value;
    
    if (!email || !amount || amount <= 0) {
        alert('Please enter valid email and amount');
        return;
    }
    
    showLoadingState();
    
    setTimeout(() => {
        handleSendMoney(e);
    }, 1500);
});
// Function to recursively get all text content, including traversing Shadow DOM
function getAllTextContent(root) {
  if (!root) return '';
  let text = '';
  
  if (root.nodeType === Node.TEXT_NODE) {
    text += root.nodeValue;
  }
  
  if (root.childNodes) {
    for (const child of root.childNodes) {
      text += getAllTextContent(child);
    }
  }
  
  if (root.shadowRoot) {
    text += getAllTextContent(root.shadowRoot);
  }
  
  return text;
}

// Function to recursively search for a button with specific text, including traversing Shadow DOM
function findButtonWithText(root, searchTexts) {
  if (!root) return null;

  // Check if root itself is a button-like element
  const tagName = root.tagName || '';
  const isButton = (
    tagName === 'BUTTON' || 
    tagName === 'YT-BUTTON-VIEW-MODEL' || 
    tagName === 'TP-YT-PAPER-BUTTON' || 
    (root.getAttribute && root.getAttribute('role') === 'button')
  );

  if (isButton) {
    const text = (root.textContent || '').trim().toLowerCase();
    if (searchTexts.some(st => text === st || text.includes(st))) {
      return root;
    }
  }

  // Search in children (Light DOM)
  if (root.children && root.children.length > 0) {
    for (const child of root.children) {
      const found = findButtonWithText(child, searchTexts);
      if (found) return found;
    }
  }

  // Search in Shadow DOM
  if (root.shadowRoot) {
    const found = findButtonWithText(root.shadowRoot, searchTexts);
    if (found) return found;
  }

  return null;
}

// Function to check and dismiss YouTube Premium popup
function dismissPremiumPopup(element) {
  if (!element || typeof element.querySelectorAll !== 'function') return;

  // Find all dialogs or popup containers
  const dialogs = element.tagName && (
    element.tagName === 'YT-DIALOG-VIEW-MODEL' ||
    element.tagName === 'TP-YT-PAPER-DIALOG' ||
    element.tagName === 'YTD-POPUP-CONTAINER'
  ) ? [element] : element.querySelectorAll('yt-dialog-view-model, tp-yt-paper-dialog, ytd-popup-container');

  dialogs.forEach(dialog => {
    const textContent = getAllTextContent(dialog);
    
    // Check if the dialog is a Premium upsell dialog
    const isPremiumPopup = (
      textContent.includes("Premium") && 
      (
        textContent.includes("Şimdi değil") || 
        textContent.includes("deneyin") || 
        textContent.includes("Not now") || 
        textContent.includes("deneme") ||
        textContent.includes("reklamsız") ||
        textContent.includes("reklamlar") ||
        textContent.includes("arka planda") ||
        textContent.includes("indirerek") ||
        textContent.includes("tadını çıkarın")
      )
    );

    if (isPremiumPopup) {
      console.log("[Premium Blocker] Premium popup detected. Attempting auto-dismiss...");

      // Search for dismiss/cancel buttons (Turkish and English variants)
      const dismissButtons = [
        'şimdi değil', 
        'not now', 
        'hayır teşekkürler', 
        'no thanks', 
        'iptal', 
        'cancel', 
        'kapat', 
        'close'
      ];
      
      const btn = findButtonWithText(dialog, dismissButtons);

      if (btn) {
        console.log("[Premium Blocker] Auto-clicking dismiss button:", btn.textContent.trim());
        btn.click();
        
        // Hide the dialog instantly as well to prevent flicker
        dialog.style.display = 'none';
        
        // Clean up backdrop and scrolling after a tiny delay
        setTimeout(cleanupBackdropAndScroll, 100);
        setTimeout(cleanupBackdropAndScroll, 500);
      } else {
        // Fallback: If no dismiss button was found, hide/remove the dialog and manually clean up
        console.log("[Premium Blocker] Dismiss button not found. Removing dialog manually.");
        dialog.style.display = 'none';
        dialog.remove();
        cleanupBackdropAndScroll();
      }
    }
  });
}

// Function to clean up backdrop and scroll lock
function cleanupBackdropAndScroll() {
  // Hide and remove backdrops
  const backdrops = document.querySelectorAll('tp-yt-iron-overlay-backdrop, .iron-overlay-backdrop');
  backdrops.forEach(backdrop => {
    backdrop.style.display = 'none';
    backdrop.remove();
  });

  // Restore scroll locks on body and html
  const scrollContainers = [document.body, document.documentElement];
  scrollContainers.forEach(container => {
    if (container) {
      container.style.overflow = '';
      container.style.overflowY = '';
      // Remove classes that YouTube adds to disable scrolling
      container.classList.remove('opened', 'iron-overlay-backdrop-opened');
    }
  });
}

// Observe the DOM for dynamically added nodes
const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    if (mutation.addedNodes) {
      mutation.addedNodes.forEach(node => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          dismissPremiumPopup(node);
        }
      });
    }
  }
});

// Start observing the whole document
observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});

// Run immediate check when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => dismissPremiumPopup(document.body));
} else {
  dismissPremiumPopup(document.body);
}

// Failsafe: periodic check every 1 second in case MutationObserver is bypassed
setInterval(() => {
  dismissPremiumPopup(document.body);
}, 1000);

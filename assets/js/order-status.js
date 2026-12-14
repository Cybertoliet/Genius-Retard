(async function () {
      const sessionId = new URLSearchParams(location.search).get('session_id');
      const status = document.getElementById('status');
      try {
        const consentNotice = sessionStorage.getItem('checkout-consent-notice');
        if (consentNotice) {
          const consentStatus = document.getElementById('consent-status');
          consentStatus.textContent = consentNotice;
          consentStatus.hidden = false;
          sessionStorage.removeItem('checkout-consent-notice');
        }
      } catch { /* Session storage may be disabled by the browser. */ }
      if (!sessionId) {
        document.getElementById('heading').textContent = 'We could not verify this order yet.';
        status.textContent = 'No checkout reference was provided. Check your Stripe receipt before trying again.';
        return;
      }
      for (let attempt = 0; attempt < 5; attempt += 1) {
        try {
          const response = await fetch(`/api/order-status?session_id=${encodeURIComponent(sessionId)}`, { cache: 'no-store' });
          const result = await response.json();
          if (response.ok && result.status === 'paid') {
            document.getElementById('heading').textContent = 'Payment received. The signal is yours.';
            if (result.fulfillmentStatus === 'submitted') {
              status.textContent = `Order ${result.orderReference} is confirmed and has been sent to production.`;
            } else if (result.fulfillmentStatus === 'needs_attention') {
              status.textContent = `Order ${result.orderReference} is paid, but production needs a manual review. Do not place a duplicate order.`;
            } else {
              status.textContent = `Order ${result.orderReference} is paid. We are confirming its production handoff. Keep your Stripe payment confirmation for your records.`;
            }
            try { localStorage.removeItem('genius-retard-cart-v1'); } catch { /* The cart may not be available in this browser. */ }
            return;
          }
          if (!response.ok && response.status !== 202) throw new Error(result.error || 'Order lookup failed.');
        } catch (error) {
          status.textContent = 'Payment is not confirmed in our order system yet. Please check your Stripe receipt; do not place a duplicate order.';
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }
      document.getElementById('heading').textContent = 'Your payment is being confirmed.';
      status.textContent = 'Stripe is still delivering the verified order event. Check your receipt and return here shortly.';
    }());

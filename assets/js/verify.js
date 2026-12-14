const token = new URLSearchParams(location.search).get('token') || '';
    const form = document.getElementById('confirm-form');
    const status = document.getElementById('status');
    if (!token) {
      form.hidden = true;
      status.textContent = 'This confirmation link is invalid or expired.';
    }
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const button = document.getElementById('submit-button');
      button.disabled = true;
      status.textContent = 'Confirming your address…';
      try {
        const response = await fetch('/api/verify-consent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token })
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Confirmation could not be completed.');
        form.hidden = true;
        status.textContent = result.message;
      } catch (error) {
        status.textContent = error.message;
        button.disabled = false;
      }
    });

const query = new URLSearchParams(location.search);
    const email = query.get('email') || '';
    const token = query.get('token') || '';
    const form = document.getElementById('unsubscribe-form');
    const status = document.getElementById('status');
    if (!email || !/^[a-f0-9]{64}$/i.test(token)) {
      form.hidden = true;
      status.textContent = 'This unsubscribe link is invalid.';
    }
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const button = document.getElementById('submit-button');
      button.disabled = true;
      status.textContent = 'Updating preferences…';
      try {
        const response = await fetch('/api/unsubscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, token })
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Preferences could not be updated.');
        form.hidden = true;
        status.textContent = result.message;
      } catch (error) {
        status.textContent = error.message;
        button.disabled = false;
      }
    });

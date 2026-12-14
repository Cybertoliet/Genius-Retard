let token = '';
    const loginPanel = document.getElementById('login-panel');
    const dashboard = document.getElementById('dashboard');
    const status = document.getElementById('dashboard-status');
    const element = (id) => document.getElementById(id);
    function cell(row, text) { const td = document.createElement('td'); td.textContent = text || '—'; row.append(td); }
    function addressLabel(value) {
      if (!value) return '—';
      return [value.line1 || value.address1, value.line2 || value.address2, value.city, value.state || value.state_code, value.postal_code || value.zip, value.country].filter(Boolean).join(', ');
    }
    async function request(url, options) {
      const response = await fetch(url, { ...options, headers: { Authorization: `Bearer ${token}`, ...(options && options.headers || {}) } });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Request failed.');
      return data;
    }
    function addRow(body, values) {
      const row = document.createElement('tr');
      values.forEach((value) => cell(row, value));
      body.append(row);
    }
    async function loadDashboard() {
      status.textContent = 'Loading secure CRM data…';
      const data = await request('/api/admin', { cache: 'no-store' });
      element('customer-count').textContent = data.customers.length.toLocaleString();
      element('order-count').textContent = data.orders.length.toLocaleString();
      element('subscriber-count').textContent = data.customers.filter((customer) => customer.marketing_consent || customer.marketingConsent).length.toLocaleString();
      const orders = element('orders-body'); orders.replaceChildren();
      data.orders.forEach((order) => {
        const items = (order.items || []).map((item) => `${item.quantity} × BLACK / ${item.size}`).join(', ');
        const fulfillmentStatus = order.fulfillmentStatus || order.fulfillment_status;
        const fulfillmentLabel = fulfillmentStatus === 'test_mode_skipped'
          ? 'TEST ONLY · NOT SENT TO PRINTFUL'
          : fulfillmentStatus;
        addRow(orders, [order.stripeSessionId || order.stripe_session_id, order.customerName || order.customer_name || order.customerEmail || order.customer_email, items, new Intl.NumberFormat('en-US', { style: 'currency', currency: String(order.currency || 'usd').toUpperCase() }).format((order.amountTotal || order.amount_total || 0) / 100), fulfillmentLabel, addressLabel(order.shippingAddress || order.shipping_address)]);
      });
      const customers = element('customers-body'); customers.replaceChildren();
      data.customers.forEach((customer) => addRow(customers, [customer.name, customer.email, customer.phone, addressLabel(customer.address), (customer.marketing_consent || customer.marketingConsent) ? `OPTED IN · ${customer.consent_source || customer.consentSource || 'checkout/signup'}` : 'NO MARKETING CONSENT']));
      status.textContent = 'CRM is up to date. Orders shown here are verified paid orders only.';
    }
    element('login-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      token = element('admin-token').value;
      element('login-status').textContent = 'Checking access…';
      try {
        await loadDashboard();
        loginPanel.hidden = true;
        dashboard.hidden = false;
        element('admin-token').value = '';
      } catch (error) {
        token = '';
        element('login-status').textContent = error.message;
      }
    });
    element('refresh-button').addEventListener('click', () => loadDashboard().catch((error) => { status.textContent = error.message; }));
    element('logout-button').addEventListener('click', () => {
      token = '';
      dashboard.hidden = true;
      loginPanel.hidden = false;
      element('login-status').textContent = 'CRM locked.';
    });
    element('announce-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const button = element('send-button');
      button.disabled = true;
      status.textContent = 'Sending announcement to opted-in subscribers…';
      try {
        const result = await request('/api/admin', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'announce', subject: element('announcement-subject').value, message: element('announcement-message').value })
        });
        status.textContent = result.message;
        element('announce-form').reset();
      } catch (error) {
        status.textContent = error.message;
      } finally {
        button.disabled = false;
      }
    });

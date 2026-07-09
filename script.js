// Combined array: normal items + items with variants
const allItems = [
  { 
    name: "ടേബിൾ സെറ്റ്",
    variants: [
      { name: "ടേബിൾ സെറ്റ് (08)", price: 350 },
      { name: "ടേബിൾ സെറ്റ് (10)", price: 400 }
    ]
  },
  { name: "ചെയർ സെറ്റിങ്‌സ്", price: 20 },
  { name: "കുഷ്യൻ ചെയർ", price: 50 },
  { 
    name: "ടേബിൾ",
    variants: [
      { name: "ടേബിൾ", price: 30 },
      { name: "ടേബിൾ (വൺ സൈഡ്)", price: 40 }
    ]
  },
  { name: "സ്റ്റൂൾ", price: 5 },
  { name: "ഫൈബർ", price: 10 },
  { name: "vip", price: 10 },
  { name: "വട്ടചെമ്പ്", price: 200 },
  { name: "ചെമ്പ് (per kg)", price: 8 },
  { name: "ചട്ടകം", price: 30 },
  { name: "കൊട്ടകൈൽ", price: 100 },
  { name: "കൊട്ട", price: 50 },
  { name: "ഷവ്വൽ", price: 50 },
  { 
    name: "ഉരുളി",
    variants: [
      { name: "ഉരുളി (S)", price: 150 },
      { name: "ഉരുളി (M)", price: 200 },
      { name: "ഉരുളി (VC)", price: 250 },
      { name: "ഉരുളി (B)", price: 500 }
    ]
  },
  { name: "അടുപ്പ്", price: 50 },
  { name: "എണ്ണ കോരി", price: 25 },
  { 
    name: "ഗ്യാസ് അടുപ്പ്",
    variants: [
      { name: "ഗ്യാസ് അടുപ്പ് (I)", price: 150 },
      { name: "ഗ്യാസ് അടുപ്പ് (II)", price: 200 },
      { name: "ഗ്യാസ് അടുപ്പ് (III)", price: 600 }
    ]
  },
  { name: "വാഷ് ബെയ്‌സിൻ", price: 350 },
  { 
    name: "ട്രമ്മ്",
    variants: [
      { name: "ട്രമ്മ് (S)", price: 100 },
      { name: "ട്രമ്മ് (B)", price: 200 }
    ]
  },
  { 
    name: "സ്റ്റാൻഡ്",
    variants: [
      { name: "സ്റ്റാൻഡ് (S)", price: 25 },
      { name: "സ്റ്റാൻഡ്(B)", price: 50 }
    ]
  },
  
  { name: "വെള്ള ടാങ്ക്", price: 600 },
  { name: "ഫ്ലാസ്ക്", price: 150 },
  { name: "ഫാൻ", price: 300 },
  { name: "അണ്ഡാവ്", price: 50 },
  { name: "വേസ്റ്റ് ബക്കറ്റ്", price: 25 },
  { name: "മിക്‌സി", price: 350 },
  { name: "സെറ്റ് ചെമ്പ്", price: 25 },
  { name: "വലിയ കൈൽ", price: 10 },
  { name: "തൊലുങ്ക്", price: 50 },
  { name: "ഷാൻ / കോരി", price: 12 },
  { name: "കറിബോൾ / കൈൽ", price: 7 },
  { name: "ബക്കറ്റ് /കൈൽ", price: 35 },
  { name: "തൂക്കി", price: 30 },
  { name: "ജഗ്ഗ്", price: 10 },
  { name: "അരപ്ലേറ്റ്", price: 3 },
  { name: "അരകോരി", price: 2 },
  { name: "സെറാമിക് പ്ലേറ്റ്", price: 4 },
  { name: "പുഡ്ഡിംഗ് ട്രേ", price: 25 }
];

const itemSelect = document.getElementById('item');
const qtyInput = document.getElementById('quantity');
const tbody = document.querySelector('#invoiceTable tbody');
const grandEl = document.getElementById('grandTotal');
const customerInput = document.getElementById('customer');
const transportInput = document.getElementById('transport');
const variantWrapper = document.getElementById('variantWrapper');
const extra1Input = document.getElementById('extra1');
const extra2Input = document.getElementById('extra2');
const extra3Input = document.getElementById('extra3');

let invoiceItems = [];
let selectedVariantPrice = null;

// Populate dropdown
function populateItemDropdown() {
  itemSelect.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = "";
  placeholder.textContent = "Select Item";
  placeholder.disabled = true;
  placeholder.selected = true;
  itemSelect.appendChild(placeholder);

  allItems.forEach(it => {
    const opt = document.createElement('option');
    opt.value = it.name;
    opt.textContent = it.name;
    itemSelect.appendChild(opt);
  });
}
populateItemDropdown();

// Variant dropdown
itemSelect.addEventListener('change', () => {
  const selectedMain = itemSelect.value;
  variantWrapper.innerHTML = '';
  selectedVariantPrice = null;

  const item = allItems.find(i => i.name === selectedMain);

  if (item && item.variants) {
    const variantSelect = document.createElement('select');
    variantSelect.id = 'variantSelect';
    variantSelect.innerHTML = '<option value="" disabled selected>Select Variant</option>';
    item.variants.forEach(v => {
      const opt = document.createElement('option');
      opt.value = v.price;
      opt.textContent = v.name;
      variantSelect.appendChild(opt);
    });
    variantWrapper.appendChild(variantSelect);

    variantSelect.addEventListener('change', () => {
      selectedVariantPrice = parseFloat(variantSelect.value);
    });
  }
});

// Add item
function addItem() {
  const name = itemSelect.value;
  const qty = parseInt(qtyInput.value) || 0;
  if (!name || qty <= 0) {
    alert("Please select a valid item and quantity.");
    return;
  }

  const item = allItems.find(i => i.name === name);
  let price, displayName;

  if (item && item.variants) {
    if (selectedVariantPrice === null) {
      alert("Please select a variant for this item.");
      return;
    }
    price = selectedVariantPrice;
    const variantSelect = document.getElementById('variantSelect');
    displayName = variantSelect.options[variantSelect.selectedIndex].text;
  } else if (item) {
    price = item.price;
    displayName = item.name;
  } else {
    alert("Item not found");
    return;
  }

  invoiceItems.push({
    name: displayName,
    price: price,
    quantity: qty,
    total: price * qty
  });

  renderInvoice();
  qtyInput.value = '';  // ✅ CHANGED: Now shows empty instead of 1
  itemSelect.value = "";
  variantWrapper.innerHTML = '';
  selectedVariantPrice = null;
}

// Fixed: Extra charges function
function addCharge(label, inputElement) {
  const fee = parseFloat(inputElement.value);
  if (isNaN(fee) || fee <= 0) {
    inputElement.value = "";
    renderInvoice();
    return;
  }
  
  const existing = invoiceItems.find(i => i.name === label);
  if (existing) {
    existing.total = fee;
    existing.price = fee;
    existing.quantity = "-";
  } else {
    invoiceItems.push({ name: label, price: fee, quantity: "-", total: fee });
  }
  inputElement.value = "";
  renderInvoice();
}

function addExtra1() { addCharge("⛺ പന്തൽ", extra1Input); }
function addExtra2() { addCharge("കാർപെറ്റ്", extra2Input); }
function addExtra3() { addCharge("✨ Ceiling & Decoration", extra3Input); }
function addTransport() { addCharge("🚚 Loading & Transportation", transportInput); }

// Fixed: Add custom item
function addCustomItem() {
  const nameInput = document.getElementById('customName');
  const amountInput = document.getElementById('customAmount');
  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);

  if (!name || isNaN(amount) || amount <= 0) {
    alert("Please enter a valid item name and amount.");
    return;
  }

  // Create a temporary object that behaves like an input element
  const tempInput = { value: amount };
  addCharge(name, tempInput);

  // Reset inputs
  nameInput.value = "";
  amountInput.value = "";
}

// Remove item
function removeItem(index) { 
  invoiceItems.splice(index, 1); 
  renderInvoice(); 
}

// Clear all
function clearAll() {
  if (confirm("Are you sure you want to clear all items?")) {
    invoiceItems = [];
    customerInput.value = '';
    itemSelect.value = '';
    transportInput.value = '';
    extra1Input.value = '';
    extra2Input.value = '';
    extra3Input.value = '';
    variantWrapper.innerHTML = '';
    renderInvoice();
  }
}

// Render table
function renderInvoice() {
  tbody.innerHTML = '';
  let grand = 0;
  invoiceItems.forEach((it, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<tr><td>${it.name}</td><td>₹${it.price.toFixed(2)}</td><td>${it.quantity}</td><td>₹${it.total.toFixed(2)}</td><td><button style="background:#dc3545;color:white;border:none;padding:5px 8px;border-radius:4px;" onclick="removeItem(${idx})">X</button></td></table>`;
    tbody.appendChild(tr);
    grand += Number(it.total);
  });
  grandEl.textContent = grand.toFixed(2);
}

// ✅ Enhanced Print Invoice with Top Alignment (No wasted space, No extra blank page)
function printInvoice() {
  if (invoiceItems.length === 0) { alert('No items to print'); return; }
  const sortedItems = [...invoiceItems];
  const customer = customerInput.value || "N/A";
  const dateStr = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
  const grand = grandEl.textContent;

  let html = `<html><head><meta charset="utf-8"><title>FMS Invoice</title><style>
    /* Professional Font Stack */
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
    
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    html, body {
      height: auto;  /* Changed from min-height to auto */
      width: 100%;
    }
    
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background: linear-gradient(135deg, #667eea20 0%, #764ba220 100%);
      padding: 20px 40px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
    }
    
    /* Main Invoice Container - Premium Card */
    .invoice {
      max-width: 820px;
      width: 100%;
      background: #ffffff;
      border-radius: 28px;
      box-shadow: 0 30px 60px rgba(10, 30, 50, 0.15), 0 10px 25px rgba(0, 0, 0, 0.05);
      position: relative;
      overflow: hidden;
      animation: fadeInUp 0.5s ease;
      margin: 0;
      page-break-after: avoid;  /* Prevent page break after invoice */
      page-break-inside: avoid;  /* Prevent page break inside invoice */
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    /* Decorative Pattern Overlay */
    .invoice::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 300px;
      height: 300px;
      background: radial-gradient(circle, rgba(102, 126, 234, 0.03) 0%, transparent 70%);
      border-radius: 50%;
      z-index: 0;
    }
    
    .invoice::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 250px;
      height: 250px;
      background: radial-gradient(circle, rgba(118, 75, 162, 0.03) 0%, transparent 70%);
      border-radius: 50%;
      z-index: 0;
    }
    
    /* Premium Header with Deep Gradient */
    .invoice-header {
      background: linear-gradient(145deg, #0B2A4A 0%, #1B3B5C 45%, #2A4A6E 100%);
      padding: 35px 40px;
      color: white;
      position: relative;
      z-index: 1;
      border-bottom: 5px solid #FDBB30;
    }
    
    /* Decorative Accent Lines */
    .invoice-header::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, transparent, #FDBB30, #ffffff, #FDBB30, transparent);
    }
    
    .header-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
    }
    
    .brand-section {
      position: relative;
    }
    
    .business-name {
      font-size: 34px;
      font-weight: 800;
      letter-spacing: -0.5px;
      line-height: 1.2;
      margin-bottom: 5px;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    }
    
    .business-sub {
      font-size: 13px;
      font-weight: 400;
      opacity: 0.8;
      letter-spacing: 2px;
      text-transform: uppercase;
      background: rgba(255, 255, 255, 0.1);
      display: inline-block;
      padding: 4px 12px;
      border-radius: 30px;
    }
    
    .invoice-badge {
      background: #FDBB30;
      color: #0B2A4A;
      padding: 12px 28px;
      border-radius: 50px;
      font-size: 20px;
      font-weight: 700;
      letter-spacing: 2px;
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
      border: 2px solid rgba(255, 255, 255, 0.3);
    }
    
    .business-details {
      display: flex;
      gap: 30px;
      margin-top: 15px;
      font-size: 14px;
      opacity: 0.9;
      border-top: 1px solid rgba(255, 255, 255, 0.2);
      padding-top: 15px;
    }
    
    .business-details span {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .business-details i {
      font-style: normal;
      background: rgba(255, 255, 255, 0.15);
      width: 28px;
      height: 28px;
      border-radius: 28px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    
    /* Content Area */
    .invoice-content {
      padding: 35px 40px;
      position: relative;
      z-index: 1;
      background: white;
    }
    
    /* Customer & Date - Enhanced Cards */
    .info-panel {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 35px;
      background: #F8FAFE;
      border-radius: 20px;
      padding: 15px 20px;
      border: 1px solid #E9EEF5;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.02);
    }
    
    .customer-card {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    
    .customer-icon {
      width: 48px;
      height: 48px;
      background: linear-gradient(135deg, #0B2A4A, #2A4A6E);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 20px;
      box-shadow: 0 8px 15px rgba(11, 42, 74, 0.2);
    }
    
    .customer-details {
      line-height: 1.5;
    }
    
    .customer-label {
      font-size: 11px;
      font-weight: 600;
      color: #6B7A8F;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 4px;
    }
    
    .customer-name {
      font-size: 18px;
      font-weight: 700;
      color: #0B2A4A;
    }
    
    .date-card {
      display: flex;
      align-items: center;
      gap: 15px;
      background: white;
      padding: 10px 20px;
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
      border: 1px solid #E9EEF5;
    }
    
    .date-icon {
      width: 40px;
      height: 40px;
      background: #FDBB3020;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #FDBB30;
      font-size: 18px;
    }
    
    .date-info {
      text-align: right;
    }
    
    .date-label {
      font-size: 10px;
      font-weight: 600;
      color: #8A99AA;
      text-transform: uppercase;
    }
    
    .date-value {
      font-size: 18px;
      font-weight: 700;
      color: #1B3B5C;
    }
    
    /* Section Title */
    .section-title {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 20px;
    }
    
    .section-title-bar {
      width: 5px;
      height: 25px;
      background: linear-gradient(135deg, #FDBB30, #FFD700);
      border-radius: 5px;
    }
    
    .section-title-text {
      font-size: 16px;
      font-weight: 600;
      color: #0B2A4A;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    /* Table - Modern Design */
    .table-wrapper {
      background: #F8FAFE;
      border-radius: 20px;
      padding: 5px;
      border: 1px solid #E9EEF5;
      margin-bottom: 25px;
      overflow: hidden;
    }
    
    .items-table {
      width: 100%;
      border-collapse: collapse;
      background: white;
      border-radius: 16px;
      overflow: hidden;
    }
    
    .items-table th {
      text-align: left;
      padding: 18px 16px;
      background: #F0F4FA;
      font-size: 13px;
      font-weight: 700;
      color: #0B2A4A;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-bottom: 2px solid #DDE3EC;
    }
    
    .items-table td {
      padding: 16px;
      font-size: 15px;
      color: #2C3E50;
      border-bottom: 1px solid #E9EEF5;
    }
    
    .items-table tr:last-child td {
      border-bottom: none;
    }
    
    .items-table tbody tr:hover {
      background: #F8FAFE;
    }
    
    .item-name {
      font-weight: 600;
      color: #0B2A4A;
    }
    
    .item-qty {
      font-weight: 500;
      color: #5A6B7C;
    }
    
    .item-total {
      font-weight: 700;
      color: #0B2A4A;
      font-size: 16px;
    }
    
    .extra-row {
      background-color: #F8F4FF;
    }
    
    .extra-row td {
      color: #5A4A7C;
    }
    
    /* Grand Total - Premium Style */
    .grand-total-section {
      margin-top: 25px;
      padding: 20px 25px;
      background: linear-gradient(145deg, #F8FAFE, #FFFFFF);
      border-radius: 20px;
      border: 1px solid #E9EEF5;
      display: flex;
      justify-content: flex-end;
      box-shadow: 0 8px 20px rgba(11, 42, 74, 0.05);
      position: relative;
      overflow: hidden;
    }
    
    .grand-total-section::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 6px;
      background: linear-gradient(135deg, #FDBB30, #FFD700);
    }
    
    .grand-total-content {
      width: 350px;
    }
    
    .grand-total-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }
    
    .grand-total-label {
      font-size: 18px;
      font-weight: 600;
      color: #0B2A4A;
      text-transform: uppercase;
      letter-spacing: 1.5px;
    }
    
    .grand-total-amount {
      font-size: 38px;
      font-weight: 800;
      color: #0B2A4A;
      line-height: 1;
    }
    
    .grand-total-amount:before {
      content: '₹';
      font-size: 24px;
      font-weight: 500;
      color: #FDBB30;
      margin-right: 8px;
    }
    
    /* Footer - Enhanced */
    .invoice-footer {
      margin-top: 35px;
      padding: 20px 0 0;
      border-top: 2px dashed #DDE3EC;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .footer-left {
      display: flex;
      gap: 15px;
    }
    
    .footer-badge {
      background: #F0F4FA;
      padding: 8px 16px;
      border-radius: 40px;
      font-size: 12px;
      font-weight: 500;
      color: #0B2A4A;
    }
    
    .footer-right {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    
    .signature-line {
      width: 150px;
      height: 2px;
      background: #DDE3EC;
      position: relative;
    }
    
    .signature-line::after {
      content: '';
      position: absolute;
      right: 0;
      top: -4px;
      width: 10px;
      height: 10px;
      background: #FDBB30;
      border-radius: 10px;
    }
    
    .signature-text {
      font-size: 13px;
      font-weight: 600;
      color: #0B2A4A;
    }
    
    /* Decorative Elements */
    .corner-decoration {
      position: absolute;
      bottom: 20px;
      right: 20px;
      opacity: 0.03;
      font-size: 80px;
      font-weight: 800;
      color: #0B2A4A;
      transform: rotate(-10deg);
      z-index: 0;
      pointer-events: none;
    }
    
    /* Print Optimization - FIXED to prevent extra blank page */
    @media print {
      @page {
        size: auto;
        margin: 10mm;  /* Set consistent margins */
      }
      
      html, body {
        height: auto;
        background: white;
        padding: 0;
        margin: 0;
        display: block;  /* Changed from flex to block for printing */
      }
      
      body {
        padding: 0;
        background: white;
      }
      
      .invoice {
        box-shadow: none;
        border-radius: 0;
        margin: 0 auto;
        max-width: 100%;
        page-break-after: avoid;
        page-break-before: avoid;
        page-break-inside: avoid;
      }
      
      .invoice-header {
        background: #0B2A4A;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      
      .invoice-badge {
        background: #FDBB30;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      
      .grand-total-section {
        background: #F8FAFE;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      
      /* Ensure no extra content pushes to next page */
      .invoice-content {
        padding: 20px 30px;
      }
    }
    
    /* Responsive */
    @media (max-width: 650px) {
      body { padding: 15px; }
      .invoice-header { padding: 25px; }
      .invoice-content { padding: 20px; }
      .info-panel { flex-direction: column; gap: 15px; align-items: flex-start; }
      .date-card { width: 100%; }
      .grand-total-content { width: 100%; }
    }
  </style></head><body>
    
    <div class="invoice">
      <!-- Premium Header -->
      <div class="invoice-header">
        <div class="header-top">
          <div class="brand-section">
            <div class="business-name">FMS EVENT MANAGEMENT & CATERING</div>
          </div>
          <div class="invoice-badge">INVOICE</div>
        </div>
        <div class="business-details">
          <span><i>📍</i> Pakkadapuraya</span>
          <span><i>📞</i> +91 77366 00949</span>
        </div>
      </div>
      
      <!-- Content -->
      <div class="invoice-content">
        
        <!-- Customer & Date - Enhanced Panel -->
        <div class="info-panel">
          <div class="customer-card">
            <div class="customer-icon">👤</div>
            <div class="customer-details">
              <div class="customer-label">Bill To</div>
              <div class="customer-name">${customer}</div>
            </div>
          </div>
          <div class="date-card">
            <div class="date-icon">📅</div>
            <div class="date-info">
              <div class="date-label">Date</div>
              <div class="date-value">${dateStr}</div>
            </div>
          </div>
        </div>
        
        <!-- Section Title -->
        <div class="section-title">
          <div class="section-title-bar"></div>
          <div class="section-title-text">Order Summary</div>
        </div>
        
        <!-- Table with Wrapper -->
        <div class="table-wrapper">
          <table class="items-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Qty</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>`;

  sortedItems.forEach(it => {
    const rowClass = it.quantity === "-" ? 'extra-row' : '';
    html += `<tr class="${rowClass}">
      <td class="item-name">${it.name}</td>
      <td class="item-qty">${it.quantity}</td>
      <td class="item-total">₹${it.total.toFixed(2)}</td>
    </tr>`;
  });

  html += `</tbody>
          </table>
        </div>
        
        <!-- Grand Total - Premium Section -->
        <div class="grand-total-section">
          <div class="grand-total-content">
            <div class="grand-total-row">
              <span class="grand-total-label">Grand Total</span>
              <span class="grand-total-amount">${grand}</span>
            </div>
          </div>
        </div>
        
      
      <!-- Decorative Corner Element -->
      <div class="corner-decoration">FMS</div>
    </div>
    
    <!-- Auto-print script -->
    <script>
      window.onload = function() {
        // Small delay to ensure rendering is complete
        setTimeout(function() {
          window.print();
        }, 200);
      }
    <\/script>
  </body></html>`;

  const w = window.open('', '_blank', 'width=900,height=700');
  w.document.write(html);
  w.document.close();
  w.focus();
}

renderInvoice();

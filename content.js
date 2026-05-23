function getAttendanceData() {
  const rows = document.querySelectorAll('tbody tr');
  const records = [];

  rows.forEach(row => {
    const cells = row.querySelectorAll('td');
    if (cells.length >= 6) {
      const date  = cells[0]?.innerText?.trim();
      const wHour = cells[5]?.innerText?.trim();

      // W. Hour অবশ্যই HH:MM ফরম্যাটে হতে হবে, যেমন "10:07"
      const timePattern = /^\d{2}:\d{2}$/;

      if (wHour && timePattern.test(wHour)) {
        const parts = wHour.split(':');
        const h     = parseInt(parts[0]);
        const m     = parseInt(parts[1]);

        // সর্বোচ্চ ১৬ ঘণ্টা — এর বেশি হলে ভুল ডেটা
        if (h >= 0 && h <= 16 && m >= 0 && m < 60) {
          const total = h + m / 60;
          if (total > 0) {
            records.push({ date, hours: total, display: wHour });
          }
        }
      }
    }
  });

  return records;
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getHours") {
    sendResponse({ records: getAttendanceData() });
  }
});
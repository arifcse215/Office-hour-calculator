document.getElementById('calcBtn').addEventListener('click', () => {
  const resultDiv = document.getElementById('result');
  const errorDiv  = document.getElementById('error');
  resultDiv.innerHTML = 'Calculating...';
  errorDiv.innerHTML  = '';

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action: "getHours" }, (response) => {

      if (chrome.runtime.lastError || !response) {
        errorDiv.innerHTML = 'Please open your attendance website first!';
        resultDiv.innerHTML = '';
        return;
      }

      const records = response.records;

      if (records.length === 0) {
        errorDiv.innerHTML = 'No data found!';
        resultDiv.innerHTML = '';
        return;
      }

      // মোট ঘণ্টা হিসাব
      const totalHours = records.reduce((sum, r) => sum + r.hours, 0);
      const totalH     = Math.floor(totalHours);
      const totalM     = Math.floor((totalHours - totalH) * 60);

      // গড় হিসাব
      const avgHours = totalHours / records.length;
      const avgH     = Math.floor(avgHours);
      const avgM     = Math.floor((avgHours - avgH) * 60);

      // সর্বোচ্চ ও সর্বনিম্ন দিন
      const maxDay = records.reduce((a, b) => a.hours > b.hours ? a : b);
      const minDay = records.reduce((a, b) => a.hours < b.hours ? a : b);

      resultDiv.innerHTML = `
        <div class="card">
          <div class="avg">${avgH}h ${avgM}m</div>
          <div class="label">Average per day</div>
        </div>
        <div class="card">
          <div class="info">Total days: <b>${records.length}</b></div>
          <div class="info">Total hours: <b>${totalH}h ${totalM}m</b></div>
          <div class="info">Highest: <b>${maxDay.display}</b> (${maxDay.date})</div>
          <div class="info">Lowest: <b>${minDay.display}</b> (${minDay.date})</div>
        </div>
      `;
    });
  });
});
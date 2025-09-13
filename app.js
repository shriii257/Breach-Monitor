const fileInput = document.getElementById('fileInput');
const startScan = document.getElementById('startScan');
const progressBar = document.getElementById('progressBar');
const results = document.getElementById('results');
const downloadReport = document.getElementById('downloadReport');

let scanResults = [];

startScan.addEventListener('click', () => {
  const files = fileInput.files;
  if (!files.length) {
    alert('Please upload at least one file.');
    return;
  }

  results.innerHTML = '';
  scanResults = [];
  progressBar.style.width = '0%';

  let totalFiles = files.length;
  let scanned = 0;

  Array.from(files).forEach(file => {
    const reader = new FileReader();
    reader.onload = function(e) {
      const content = e.target.result;

      // Simulated threat detection
      let threats = [];
      if (content.includes('spy')) threats.push('Potential Spy App');
      if (content.includes('virus')) threats.push('Potential Virus');
      if (content.includes('malware')) threats.push('Potential Malware');

      if (!threats.length) threats.push('No threats detected');

      scanResults.push({ file: file.name, threats });
      const li = document.createElement('li');
      li.textContent = `${file.name}: ${threats.join(', ')}`;
      results.appendChild(li);

      scanned++;
      progressBar.style.width = `${Math.floor((scanned/totalFiles)*100)}%`;
    };
    reader.readAsText(file);
  });
});

// Generate PDF report
downloadReport.addEventListener('click', () => {
  if (!scanResults.length) {
    alert('No scan results to generate PDF.');
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text('Breach-Monitor Report', 20, 20);

  let y = 30;
  scanResults.forEach(result => {
    doc.setFontSize(12);
    doc.text(`${result.file}: ${result.threats.join(', ')}`, 20, y);
    y += 10;
  });

  doc.save('Breach-Monitor_Report.pdf');
});

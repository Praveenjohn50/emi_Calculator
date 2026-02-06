const API_URL = "APP_SCRIPT_URL";

fetch(API_URL)
  .then(res => res.json())
  .then(data => {
    const dates = data.map(d => d.Date);
    const balance = data.map(d => d.ClosingPrincipal);
    const interest = data.map(d => d.Interest);
    const principal = data.map(d => d.Principal);

    new Chart(document.getElementById("balanceChart"), {
      type: "line",
      data: {
        labels: dates,
        datasets: [{
          label: "Outstanding Balance",
          data: balance,
          borderWidth: 2,
          tension: 0.3
        }]
      }
    });

    new Chart(document.getElementById("emiChart"), {
      type: "bar",
      data: {
        labels: dates,
        datasets: [
          { label: "Interest", data: interest },
          { label: "Principal", data: principal }
        ]
      }
    });
  });

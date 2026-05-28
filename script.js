let data = [];

document.getElementById("fileInput").addEventListener("change", function(event) {

    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = function(e) {
        const text = e.target.result;

        data = text.trim().split("\n").map(row => row.split(","));
    };

    reader.readAsText(file);
});

function analyzeLocation() {

    let table = document.getElementById("outputTable");
    let results = document.getElementById("results");

    table.innerHTML = "";

    if (data.length === 0) {
        results.innerHTML = "Please upload CSV file!";
        return;
    }

    let totalSales = 0;
    let highDemandRegions = [];
    let lowPresenceRegions = [];

    let regionMap = {};

    data.forEach((row, index) => {

        let tr = document.createElement("tr");

        row.forEach(cell => {
            let td = document.createElement(index === 0 ? "th" : "td");
            td.innerText = cell.trim();
            tr.appendChild(td);
        });

        table.appendChild(tr);

        if (index > 0) {

            let region = row[1];     // Region
            let sales = Number(row[2]); // Sales
            let presence = Number(row[3]); // Presence (stores)

            totalSales += sales;

            if (!regionMap[region]) {
                regionMap[region] = { sales: 0, presence: 0 };
            }

            regionMap[region].sales += sales;
            regionMap[region].presence += presence;
        }
    });

    for (let region in regionMap) {

        if (regionMap[region].sales > 50 && regionMap[region].presence < 3) {
            highDemandRegions.push(region);
        }

        if (regionMap[region].sales < 20) {
            lowPresenceRegions.push(region);
        }
    }

    results.innerHTML = `
        <b>Total Sales:</b> ${totalSales} <br><br>

        <b>High Demand but Low Presence Regions:</b>
        <ul>${highDemandRegions.map(r => `<li>${r}</li>`).join("")}</ul>

        <b>Low Performance Regions:</b>
        <ul>${lowPresenceRegions.map(r => `<li>${r}</li>`).join("")}</ul>

        <b>Insight:</b>
        Focus expansion in high demand regions with low store presence.
    `;
}
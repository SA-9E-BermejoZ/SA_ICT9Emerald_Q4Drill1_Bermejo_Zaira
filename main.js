 // Classification categories with their ranges and descriptions
    var categories = [
      { label: "Lifeline Consumer",     range: "0 – 100 kWh",   desc: "Discounted electricity rates to help low-income households.", max: 100 },
      { label: "Low Consumption",       range: "101 – 200 kWh", desc: "Normal residential rate.",                                    max: 200 },
      { label: "Average Consumption",   range: "201 – 300 kWh", desc: "Typical electricity usage.",                                  max: 300 },
      { label: "High Consumption",      range: "301 – 500 kWh", desc: "Higher electricity usage.",                                   max: 500 },
      { label: "Very High Consumption", range: "Above 500 kWh", desc: "Heavy electricity users.",                                    max: Infinity }
    ];

    // Main classifier function
    function checkClass() {
      var input = document.getElementById("consumption").value.trim();
      var errEl = document.getElementById("error-msg");
      errEl.textContent = "";

      // Validate: must be a non-negative number
      if (input === "" || isNaN(input) || Number(input) < 0) {
        errEl.textContent = "Please enter a valid non-negative number.";
        return;
      }

      var kwh = Number(input);

      // Find matching category using conditional logic
      var match = categories.find(function(c) { return kwh <= c.max; });

      // Display result using innerHTML
      document.getElementById("result-category").innerHTML = match.label;
      document.getElementById("result-desc").innerHTML = match.desc;
      document.getElementById("range-pill").innerHTML = match.range;
      document.getElementById("result-box").style.display = "block";
      document.getElementById("input-section").style.display = "none";
    }

    // Reset the form for a new entry
    function resetForm() {
      document.getElementById("consumption").value = "";
      document.getElementById("error-msg").textContent = "";
      document.getElementById("result-box").style.display = "none";
      document.getElementById("input-section").style.display = "block";
    }
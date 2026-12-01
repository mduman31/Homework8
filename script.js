(function () {
  const form = document.getElementById("ohana-form");
  const nameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email-address");
  const zipInput = document.getElementById("zip-code");
  const messageInput = document.getElementById("message-box");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const zipError = document.getElementById("zip-error");
  const messageError = document.getElementById("message-error");
  const resultPanel = document.getElementById("form-result");

  // Helper to show a visible error message in the DOM
  function setFieldError(inputEl, errorEl, message) {
    errorEl.textContent = message;
    inputEl.classList.add("invalid");
    inputEl.setAttribute("aria-invalid", "true");
  }

  // Helper to clear a field's error message automatically
  function clearFieldError(inputEl, errorEl) {
    errorEl.textContent = "";
    inputEl.classList.remove("invalid");
    inputEl.removeAttribute("aria-invalid");
  }

  // Auto-clear errors as soon as the user begins correcting each field
  nameInput.addEventListener("input", () => clearFieldError(nameInput, nameError));
  emailInput.addEventListener("input", () => clearFieldError(emailInput, emailError));
  zipInput.addEventListener("input", () => clearFieldError(zipInput, zipError));
  messageInput.addEventListener("input", () => clearFieldError(messageInput, messageError));

  // Bonus: Fetch city info & live weather from free public APIs with error handling
  async function fetchWeatherForZip(name, email, zip, userMessage) {
    resultPanel.hidden = false;
    resultPanel.classList.remove("api-error");
    resultPanel.innerHTML = `<p>Mahalo, <strong>${name}</strong>! Fetching live weather for ZIP code <strong>${zip}</strong>...</p>`;

    try {
      // Step 1: Look up coordinates for the user's U.S. ZIP code via Zippopotam.us API
      const zipResponse = await fetch(`https://zippopotam.us{encodeURIComponent(zip)}`);
      if (!zipResponse.ok) {
        throw new Error("ZIP code not found. Please check that you entered a valid U.S. ZIP code.");
      }

      const zipData = await zipResponse.json();
      const place = zipData.places[0];
      const city = place["place name"];
      const state = place["state abbreviation"];
      const lat = place.latitude;
      const lon = place.longitude;

      // Step 2: Fetch live temperature & wind for those coordinates via Open-Meteo API
      const weatherUrl = `https://open-meteo.com{lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph`;
      const weatherResponse = await fetch(weatherUrl);
      if (!weatherResponse.ok) {
        throw new Error("Live weather service is temporarily unavailable.");
      }

      const weatherData = await weatherResponse.json();
      const temp = Math.round(weatherData.current.temperature_2m);
      const wind = Math.round(weatherData.current.wind_speed_10m);

      resultPanel.innerHTML = `
        <h3>Aloha, ${name}! Submission Confirmed</h3>
        <p><strong>Confirmation Sent To:</strong> ${email}</p>
        <p><strong>Your Note:</strong> ${userMessage}</p>
        <hr style="margin: 0.65rem 0; border: 0; border-top: 1px solid #0a6847;" />
        <p><strong>Live Weather in ${city}, ${state} (${zip}):</strong> ${temp}&deg;F &bull; Wind ${wind} mph</p>
      `;
    } catch (error) {
      resultPanel.classList.add("api-error");
      resultPanel.innerHTML = `
        <h3>Submission Received, But Weather Lookup Failed</h3>
        <p>${error.message}</p>
      `;
    }
  }

  // Intercept submit event and validate all fields
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const zipVal = zipInput.value.trim();
    const messageVal = messageInput.value.trim();

    // 1. Validate Full Name (non-empty)
    if (nameVal === "") {
      setFieldError(nameInput, nameError, "Please enter your full name.");
      isValid = false;
    }

    // 2. Validate Email (non-empty + valid format containing @ and domain)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailVal === "") {
      setFieldError(emailInput, emailError, "Please enter your email address.");
      isValid = false;
    } else if (!emailPattern.test(emailVal)) {
      setFieldError(emailInput, emailError, "Please enter a valid email address containing '@' (e.g., name@domain.com).");
      isValid = false;
    }

    // 3. Validate ZIP Code (non-empty + 5-digit numeric format)
    const zipPattern = /^\d{5}$/;
    if (zipVal === "") {
      setFieldError(zipInput, zipError, "Please enter a 5-digit U.S. ZIP code.");
      isValid = false;
    } else if (!zipPattern.test(zipVal)) {
      setFieldError(zipInput, zipError, "ZIP code must be exactly 5 digits (e.g., 19720).");
      isValid = false;
    }

    // 4. Validate Message (non-empty)
    if (messageVal === "") {
      setFieldError(messageInput, messageError, "Please enter a short message before submitting.");
      isValid = false;
    }

    // Stop if any validation failed
    if (!isValid) {
      resultPanel.hidden = true;
      return;
    }

    // All fields valid -> Call API fetch and reset form
    fetchWeatherForZip(nameVal, emailVal, zipVal, messageVal);
    form.reset();
  });
})();

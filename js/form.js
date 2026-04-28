document.getElementById("quoteForm").addEventListener("submit", async e => {
  e.preventDefault();

  const form = e.target;

  if (!form.name.value || !form.email.value) {
    alert("Name and email are required.");
    return;
  }

  const data = {
    name: form.name.value,
    email: form.email.value,
    service: form.service.value,
    urgency: form.urgency.value,
    prime: form.prime.checked,
    details: form.details.value
  };

  const response = await fetch("/api/quotes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (response.ok) {
    window.location.href = "/";
  }
});
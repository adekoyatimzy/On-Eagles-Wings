document.getElementById('contactform').addEventListener('submit', function(e) {
  e.preventDefault(); 
  
  var form = this;
  var btn = document.getElementById('submitBtn');
  var status = document.getElementById('formStatus');

  btn.disabled = true;
  btn.innerText = 'Sending...';
  status.style.display = 'block';
  status.style.color = '#0A2540'; 
  status.innerText = 'Sending your message securely...';

  var formData = new FormData(form);

  fetch('https://api.staticforms.dev/submit', {
    method: 'POST',
    body: formData
  })
  .then(function(response) {
    return response.json();
  })
  .then(function(data) {

    if (data.success) {
      status.style.color = 'green';
      status.innerText = 'Thank you! Your message has been sent successfully.';
      form.reset();
    } else {
      status.style.color = 'red';
      status.innerText = 'Something went wrong. Please check your API key values and try again.';
    }
  })
  .catch(function() {
    status.style.color = 'red';
    status.innerText = 'Error sending message. Please try again.';
  })
  .finally(function() {

    btn.disabled = false;
    btn.innerText = 'Send Message';
  });
});

function copyText(id, btn) {
  var text = document.getElementById(id).innerText.trim();

  function showCopied() {
    btn.innerText = "Copied!";
    btn.classList.add("copied");
    setTimeout(function() {
      btn.innerText = "Copy";
      btn.classList.remove("copied");
    }, 2000);
  }

  function fallbackCopy() {
    var tempInput = document.createElement("textarea");
    tempInput.value = text;
    tempInput.style.position = "fixed";
    tempInput.style.opacity = "0";
    document.body.appendChild(tempInput);
    tempInput.focus();
    tempInput.select();
    try {
      document.execCommand("copy");
      showCopied();
    } catch (err) {
      alert("Please copy manually: " + text);
    }
    document.body.removeChild(tempInput);
  }

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(showCopied).catch(fallbackCopy);
  } else {
    fallbackCopy();
  }
}


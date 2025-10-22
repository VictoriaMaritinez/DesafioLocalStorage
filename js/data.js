const spanData = document.getElementById('data');
let data = JSON.parse(localStorage.getItem('data'))|| [];
spanData.textContent= data;
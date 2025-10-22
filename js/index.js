const inputText = document.getElementById('inputText');
const buttonText =document.getElementById('buttonText');

buttonText.addEventListener('click' , ()=>{
    const newText = inputText.value;

    let data = JSON.parse(localStorage.getItem('data'))|| [];
    data.push(newText);
    localStorage.setItem('data', JSON.stringify(data));
    inputText.value = "";
});
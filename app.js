




let inputTypeText = document.querySelector('.inputTypeText');
let sendButton = document.querySelector('.send-btn');
let number = document.querySelector('.number');
let minus = document.querySelector('.minus');
let plus = document.querySelector('.plus');
let rang = document.querySelector('.rang');

// inputTypeText.value = 0;
// number.textContent = 0;

sendButton.addEventListener('click' ,  () => {
    let value = Number(inputTypeText.value);
    number.textContent = value;

    

    
})
// inputTypeText.value = 0;
    
minus.addEventListener('click',() => {
        let value = Number(number.textContent);
        value--;
        number.textContent = value;
    })

    plus.addEventListener('click',() => {
        let value = Number(number.textContent);
        value++;
        number.textContent = value;
    })

rang.addEventListener('input' , () => {
    let valuee = rang.value;
    number.style.color = valuee;
})

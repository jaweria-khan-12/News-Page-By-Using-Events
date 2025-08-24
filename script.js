let extraContent = document.getElementById('extraContent');
let readMore = document.getElementById('readMore');

readMore.onclick = () => {
    if (extraContent.style.display === "none") {
        extraContent.style.display = 'inline';
        readMore.textContent = "Read Less"
    }

    else{
        extraContent.style.display = "none";
        readMore.textContent = "Read More";   
    }
}

function show() {
    document.getElementById('pic').className += ' hidden'
}
document.addEventListener("DOMContentLoaded",()=>{

// subscriptions
let subscriptions = document.getElementsByClassName("close-open")
let active=subscriptions[0].getElementsByClassName('data')[0];
for(let i of subscriptions){
    i.getElementsByClassName('subscription')[0].addEventListener('click',(e)=>{
        active.classList.toggle("none")
        active=i.getElementsByClassName('data')[0];
        active.classList.toggle("none")

    })
    
}



// image slider
    let mainImage = document.getElementById("main-image");
    let imageParent = document.getElementById("sub-images");
    let dots = document.getElementById("dots").children;

    let imageUrls = [];
    let currentImage = 0;

    for (let img of imageParent.children) {
        const bg = getComputedStyle(img).backgroundImage;
        imageUrls.push(bg);

        img.addEventListener("click", () => {
            mainImage.style.backgroundImage = bg;
            currentImage = imageUrls.indexOf(bg);
            updateDots();
        });
    }

    function nextImage() {
        currentImage++;
        if (currentImage >= imageUrls.length) currentImage = 0;
        mainImage.style.backgroundImage = imageUrls[currentImage];
        updateDots();
    }

    function prevImage() {
        currentImage--;
        if (currentImage < 0) currentImage = imageUrls.length - 1;
        mainImage.style.backgroundImage = imageUrls[currentImage];
        updateDots();
    }

    document.getElementById("left-arrow").addEventListener("click", prevImage);
    document.getElementById("right-arrow").addEventListener("click", nextImage);

    for (let dot of dots) {
        dot.addEventListener("click", () => {
            currentImage = Number(dot.id.split("-")[1]) - 1;
            mainImage.style.backgroundImage = imageUrls[currentImage];
            updateDots();
        });
    }

    function updateDots() {
        for (let d of dots) d.style.background = "transparent";
        dots[currentImage].style.background = "green";
    }

    updateDots();




    // extra cards collections

let coll=document.getElementById('third-part').children[0]
for(let a of coll.getElementsByTagName('div')){
    a.getElementsByTagName('h4')[0].addEventListener('click',()=>{
        a.getElementsByTagName('p')[0].classList.toggle('none');
       if( 'none' == a.getElementsByTagName('p')[0].className ){
           a.getElementsByTagName('h4')[0].getElementsByTagName('span')[0].innerHTML='+'
       }else{
           a.getElementsByTagName('h4')[0].getElementsByTagName('span')[0].innerHTML='-'

       }
    })
}





// percenatges
let percentage=document.getElementsByClassName('percentage')

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      percentage_count()
    } 
  });
}, {
  threshold: 0.5 // 50% visible
});

observer.observe(percentage[0]);

function percentage_count(){
let count=0;
let interval=setInterval(() => {
    count++;
    for(let i of percentage){
        let num=Number(i.classList[1]);
        if(count<=num){
            i.innerHTML=count+'%';
        }
    }

    if(count==100){
        clearInterval(interval);
    }
},20);
}



//form
let form = document.getElementById('form-1');

form.onsubmit = e => {
    e.preventDefault();

    let selectSub = form.querySelector('[name="select-sub"]').value;

    if (selectSub === 'single-sub') {
        removeField('fragrance1');
        removeField('fragrance2');
    } else {
        removeField('fragrance');
    }

    form.submit();
};

function removeField(name) {
    const field = document.querySelector(`[name="${name}"]`);
    if (field) field.remove(); // or field.disabled = true;
}


// mobile nav
let i1=document.getElementById('i1')
let i2=document.getElementById('i2')
let menumob=document.getElementById('menumob')

i1.addEventListener('click',()=>{
    i1.classList.toggle('none');
    i2.classList.toggle('none');
    menumob.classList.toggle('none')

})
i2.addEventListener('click',()=>{
    i1.classList.toggle('none');
    i2.classList.toggle('none');
    menumob.classList.toggle('none')

})




})

const listProducts = document.querySelector('.f-turbo-list');
let idNumber = 0;

function addProduct(url, turbo, $) {
    const limite = 8;
    
    if(listProducts.childElementCount >= limite) {
        alert('!demasiados productos en esta sección');
        return;
    }

    idNumber++;
    const card = document.createElement('div');
    const imgn = document.createElement('img');
    const pr = document.createElement('p');
    const tit = document.createElement('h1');
    const btShoppingCart = document.createElement('a');
    const imgShCart = document.createElement('img');
    
    const formatoPesos = $.toLocaleString('es-CO', {    
        style: 'currency',
        currency: 'COP'
    });

    card.classList.add('f-turbo-products');
    imgn.src = url;
    tit.textContent = `TURBO ${turbo}`;
    pr.textContent = formatoPesos;
    tit.classList.add('title-card')
    pr.classList.add('pr-card')
    btShoppingCart.setAttribute("type", "button");
    btShoppingCart.classList.add('btShoppinCart');
    imgShCart.src = 'images/addShoppingCart.png';
    imgn.id = 'bs_img';

    listProducts.appendChild(card);
    card.appendChild(imgn);
    card.appendChild(pr);
    card.appendChild(tit);
    card.appendChild(btShoppingCart);
    btShoppingCart.appendChild(imgShCart);
}
/*
addProduct('https://img.freepik.com/vector-premium/vector-icono-turbo-coche-diseno-grafico-logotipo-sitio-web-redes-sociales-aplicacion-movil-interfaz-usuario-ilustracion-vectorial_756957-1394.jpg', 'xjpksl skdsdjdkjdv' + idNumber, 520000);
addProduct('https://img.freepik.com/vector-premium/vector-icono-turbo-coche-diseno-grafico-logotipo-sitio-web-redes-sociales-aplicacion-movil-interfaz-usuario-ilustracion-vectorial_756957-1394.jpg', 'hsadfuejrv jdkvjdjvds' + idNumber, 700000);
addProduct('https://img.freepik.com/vector-premium/vector-icono-turbo-coche-diseno-grafico-logotipo-sitio-web-redes-sociales-aplicacion-movil-interfaz-usuario-ilustracion-vectorial_756957-1394.jpg', 'iwoi dsneopx pcs' + idNumber, 860000);
addProduct('https://img.freepik.com/vector-premium/vector-icono-turbo-coche-diseno-grafico-logotipo-sitio-web-redes-sociales-aplicacion-movil-interfaz-usuario-ilustracion-vectorial_756957-1394.jpg', 'q09 wodoksdce ockzxmc' + idNumber, 1000000);
*/
//CENTRANDO TEXTO EN IMAGEN
/*
const txElement = document.querySelector('.tx-section-repair');
const imgElement = document.querySelector('.img-section-repair');

let txHeight = txElement.clientHeight;
let imgHeight = imgElement.clientHeight;

let opCentrar = (txHeight/2) - (imgHeight/2);

imgElement.style.verticalAlign = `${opCentrar}px`;*/

//COPIAR NUMERO DE TELEFONO

const copyNumber = document.querySelectorAll('.copiar-numero');
copyNumber.forEach(link => {
    link.addEventListener('click', (e) => {
        const texto = e.target.textContent.trim();

        navigator.clipboard.writeText(texto)
            .then(() => {
                alert(`Gracias por tu interés en contactarnos! El número ${texto} se ha copiado correctamente`);
            })
            .catch(err => {
                alert("Error al copiar");
                console.error(err);
            });
    });
});

//SLECTOR MARCAS DE CARRO

const carBrandsList = document.querySelector('.car-brands-list');
let slides = Array.from(carBrandsList.children);

const prevBtn = document.querySelector(".arrow_up");
const nextBtn = document.querySelector(".arrow_down");

const visibleSlides = 4;
let slideHeight = slides[0].clientHeight;
slideHeight = slideHeight + 2;

for (let i = 0; i < visibleSlides; i++) {

  const cloneEnd = slides[i].cloneNode(true);
  carBrandsList.appendChild(cloneEnd);

  const cloneStart = slides[slides.length - 1 - i].cloneNode(true);
  carBrandsList.insertBefore(cloneStart, carBrandsList.firstChild);
}

slides = Array.from(carBrandsList.children);

let index = visibleSlides;
let gapSlides = 2;

carBrandsList.style.transform = `translateY(-${index * slideHeight - 2}px)`;

nextBtn.addEventListener("click", () => {
    index++;
    carBrandsList.style.transition = "transform 0.5s ease-in-out";
    gapSlides += 0.5;
    carBrandsList.style.transform = `translateY(-${(index * slideHeight) - gapSlides}px)`;
    if (index >= slides.length - visibleSlides) {
        setTimeout(() => {
        carBrandsList.style.transition = "none";
        index = visibleSlides;
        gapSlides = 2;
        carBrandsList.style.transform = `translateY(-${(index * slideHeight) - gapSlides}px)`;
    }, 500);
  }
});

prevBtn.addEventListener("click", () => {
    index--;
    carBrandsList.style.transition = "transform 0.5s ease-in-out";
    gapSlides -= 0.5;
    carBrandsList.style.transform = `translateY(-${(index * slideHeight) - gapSlides}px)`;
    if (index < visibleSlides) {
        setTimeout(() => {
        carBrandsList.style.transition = "none";
        index = slides.length - (visibleSlides + 1);
        gapSlides = 16;
        carBrandsList.style.transform = `translateY(-${(index * slideHeight) - gapSlides}px)`;
    }, 500);
  }
});




// SLIDER CATEGORIES

const btSliderCategories = document.querySelector('#ctBtton');
const sliderCategoriesBrands = document.querySelector('#sliderCategoriesBrands');

btSliderCategories.addEventListener('click', () => {
    sliderCategoriesBrands.classList.toggle('fp-categories-slide');
})

//BOTÓN VOLVER AL MENU

const btBackMenu = document.querySelector('.bt-arrow-top');
const header = document.querySelector('.header-page');

window.addEventListener('scroll', () => {
    let sy = window.scrollY;
    let headerHeight = header.clientHeight;
    if(sy >= headerHeight){
        btBackMenu.classList.add('bt-arrow-up-visible');
    } else {
       btBackMenu.classList.remove('bt-arrow-up-visible'); 
    }
})

btBackMenu.addEventListener('click', () => {
    window.scrollTo({
    top: 0,
    behaviour: "smooth",
    });
});
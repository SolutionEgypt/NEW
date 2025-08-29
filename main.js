// Slider functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(n) {
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

function changeSlide(n) {
    showSlide(currentSlide + n);
}

// Auto slide change every 5 seconds
setInterval(() => {
    changeSlide(1);
}, 5000);

// Products data
const products = [

    {
        name: "مفك كهربائي محترف",
        image: "Images/d1.png",
        price: "450 جنيه",
        oldPrice: "550 جنيه", 
        description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "شنيور هيلتي 650 وات",
        image: "Images/d2.png",
        price: "1200 جنيه",
        oldPrice: "1400 جنيه",
        description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "ماكينة لحام 250 أمبير",
        image: "Images/d3.png",
        price: "3200 جنيه",
        oldPrice: "7200 جنيه", 
        description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "طقم أدوات كهربائية 32 قطعة",
        image: "Images/d4.png",
        price: "750 جنيه",
        oldPrice: "3200 جنيه",
         description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "منشار دائري 1200 وات",
        image: "Images/d5.png",
        price: "1800 جنيه",
        oldPrice: "5600",
         description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "مسدس سيليكون حراري",
        image: "Images/d6.png",
        price: "350 جنيه",
        oldPrice: "400 جنيه", 
        description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    }
    // {
    //     name: "مفك كهربائي محترف",
    //     image: "Images/mofek.png",
    //     price: "450 جنيه",
    //     oldPrice: "550 جنيه", 
    //     description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // },
    // {
    //     name: "شنيور هيلتي 650 وات",
    //     image: "Images/shanyor.jpg",
    //     price: "1200 جنيه",
    //     oldPrice: "1400 جنيه",
    //     description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // },
    // {
    //     name: "ماكينة لحام 250 أمبير",
    //     image: "Images/makenalaham.jpg",
    //     price: "3200 جنيه",
    //     oldPrice: "7200 جنيه", 
    //     description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // },
    // {
    //     name: "طقم أدوات كهربائية 32 قطعة",
    //     image: "Images/takam.png",
    //     price: "750 جنيه",
    //     oldPrice: "3200 جنيه",
    //      description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // },
    // {
    //     name: "منشار دائري 1200 وات",
    //     image: "Images/menshardaray.jpg",
    //     price: "1800 جنيه",
    //     oldPrice: "5600",
    //      description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // },
    // {
    //     name: "مسدس سيليكون حراري",
    //     image: "Images/mosadasdaaray.jpg",
    //     price: "350 جنيه",
    //     oldPrice: "400 جنيه", 
    //     description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // },
    // {
    //     name: "ماكينة غسيل ضغط عالي",
    //     image: "Images/makenaghaseal.png",
    //     price: "2500 جنيه",
    //     oldPrice: "3000 جنيه", 
    //     description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // },
    // {
    //     name: "كمبروسر هواء 50 لتر",
    //     image: "Images/kmoboroser.jpg",
    //     price: "4200 جنيه",
    //     oldPrice: "4500 جنيه",
    //      description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // },
    // {
    //     name: "منشار دائري 1200 وات",
    //     image: "Images/monshardaray85.jpg",
    //     price: "1800 جنيه",
    //     oldPrice: "3500",
    //      description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // },
    // {
    //     name: "مسدس سيليكون حراري",
    //     image: "Images/mosadasselkon.jpg",
    //     price: "350 جنيه",
    //     oldPrice: "400 جنيه", 
    //     description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // },
    // {
    //     name: "ماكينة غسيل ضغط عالي",
    //     image: "Images/makenaghaseal.png",
    //     price: "2500 جنيه",
    //     oldPrice: "3000 جنيه", 
    //     description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // },
    // {
    //     name: "كمبروسر هواء 50 لتر",
    //     image: "Images/kmoboroser.jpg",
    //     price: "4200 جنيه",
    //     oldPrice: "4500 جنيه",
    //      description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // }

];

// Display products
// const productGrid = document.querySelector('.product-grid');

// products.forEach(product => {
//     const productCard = document.createElement('div');
//     productCard.className = 'product-card';
    
//     productCard.innerHTML = `
//         <img src="${product.image}" alt="${product.name}">
//         <div class="product-info">
//             <h3>${product.name}</h3>
//             <div class="price">
//                 ${product.oldPrice ? `<span class="old-price">${product.oldPrice}</span>` : ''}
//                 ${product.price}
//             </div>
//             <div class="product-actions">
//                 <button class="add-to-cart-btn">أضف إلى السلة</button>
//                 <a href="product-details.html?id=${products.indexOf(product)}" class="view-details-btn">عرض التفاصيل</a>
//             </div>
//         </div>
//     `;
    
//     productGrid.appendChild(productCard);
// });

// Cart functionality
let cartItemsCount = 0;
const cartCountElement = document.querySelector('.cart-count');

function addToCart(product) {
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    
    const existingItemIndex = cartItems.findIndex(item => 
        item.name === product.name && item.price === product.price
    );
    
    if (existingItemIndex >= 0) {
        cartItems[existingItemIndex].quantity = (cartItems[existingItemIndex].quantity || 1) + 1;
    } else {
        product.quantity = 1;
        cartItems.push(product);
    }
    
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    // updateCartCount();
    loadCartCount();
}


// Event listeners
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-to-cart-btn')) {
        const productCard = e.target.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const product = products.find(p => p.name === productName);
        
        if (product) {
            addToCart(product);
        } else {
            console.error('المنتج غير موجود في القائمة');
        }
    }
});



// Cart link
document.querySelector('.cart-link').addEventListener('click', function(e) {
    e.preventDefault();
    window.location.href = 'cart.html';
});





function loadCartCount() {
    try {
        const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        const itemsCount = cartItems.length;
        const cartCountElement = document.querySelector('.cart-count');
        if (cartCountElement) {
            cartCountElement.textContent = itemsCount;
        } else {
            console.error("Element with class 'cart-count' not found");
        }
    
    } catch (e) {
        console.error("Error parsing cart items:", e);
        alert("حدث خطأ أثناء تحميل السلة");
    }
}



window.addEventListener('DOMContentLoaded', loadCartCount);

const bestsellerGrid = document.getElementById("bestseller");
const discountGrid = document.getElementById("discount");


const bestsellerGridForMoreThan = document.getElementById("bestsellerForMoreThan");
const discountGridForMoreThan = document.getElementById("discountForMoreThan");

// ForMoreThan


// دالة لعرض المنتجات
// function renderProducts(container, list) {
//   container.innerHTML = "";
//   list.forEach(p => {
//     container.innerHTML += `
//       <div class="product-card">
//         <img src="${p.image}" alt="${p.name}">
//         <div class="product-info">
//           <h3>${p.name}</h3>
//           <div class="price">
//             ${p.oldPrice ? `<span class="old-price">${p.oldPrice}</span>` : ""}
//             ${p.price}
//           </div>
//           <div class="product-actions">
//             <button class="add-to-cart-btn">أضف إلى السلة</button>
//             <a href="product-details.html?id=${products.indexOf(p)}" class="view-details-btn">عرض التفاصيل</a>
//           </div>
//         </div>
//       </div>
//     `;
//   });
// }

// // دالة عشوائية
// function getRandom(arr, count = 6) {
//   return [...arr].sort(() => 0.5 - Math.random()).slice(0, count);
// }

// // تحميل أولي
// renderProducts(bestsellerGrid, getRandom(products));
// renderProducts(discountGrid, getRandom(products.filter(p => p.oldPrice)));



// renderProducts(bestsellerGridForMoreThan, getRandom(products));
// renderProducts(discountGridForMoreThan, getRandom(products.filter(p => p.oldPrice)));
// // renderProducts(newGrid, getRandom(products));


// دالة عرض المنتجات داخل Swiper



    function renderProducts(containerId, list) {
      const container = document.getElementById(containerId);
      container.innerHTML = "";
      list.forEach((p, index) => {
        container.innerHTML += `
          <div class="swiper-slide">
            <div class="product-card">
              <img src="${p.image}" alt="${p.name}">
              <div class="product-info">
                <h3>${p.name}</h3>
                <div class="price">
                  ${p.oldPrice ? `<span class="old-price">${p.oldPrice}</span>` : ""}
                  ${p.price}
                </div>
                <div class="product-actions">
                  <button class="add-to-cart-btn">أضف إلى السلة</button>
                  <a href="product-details.html?id=${index}" class="view-details-btn">عرض التفاصيل</a>
                </div>
              </div>
            </div>
          </div>
        `;
      });
    }





    // دالة عشوائية
    function getRandom(arr, count = 6) {
      return [...arr].sort(() => 0.5 - Math.random()).slice(0, count);
    }

    // تحميل المنتجات
    renderProducts("bestseller", getRandom(products));
    renderProducts("bestsellerForMoreThan", getRandom(products));



    

    // تفعيل Swiper





    var swiper1 = new Swiper(".mySwiper1", {
      slidesPerView: 5,
      spaceBetween: 10,
          pagination: { el: ".swiper-pagination", clickable: true },

      navigation: {
        nextEl: ".mySwiper1 .swiper-button-next",
        prevEl: ".mySwiper1 .swiper-button-prev",
      },
      grabCursor: true,
         breakpoints: {
      320: { slidesPerView: 1 },
      768: { slidesPerView: 3 },
      1024: { slidesPerView: 5 }
    }
    });

    var swiper2 = new Swiper(".mySwiper2", {
      slidesPerView: 5,
      spaceBetween: 10,
              pagination: { el: ".swiper-pagination", clickable: true },
      navigation: {
        nextEl: ".mySwiper2 .swiper-button-next",
        prevEl: ".mySwiper2 .swiper-button-prev",
      },
      grabCursor: true,
         breakpoints: {
      320: { slidesPerView: 1 },
      768: { slidesPerView: 3 },
      1024: { slidesPerView: 5 }
    }
    });







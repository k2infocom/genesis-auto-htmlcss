const toggle = document.querySelector('.Open_menu');
const Close_Menu = document.querySelector('.Close_Menu');
const side_menu = document.querySelector('.Sidebar_menu');
const dark_mode = document.querySelector('.dark_mode');

toggle.addEventListener('click',() =>{
    side_menu.classList.add('Show_Menu');
});
toggle.addEventListener('click',() =>{
    dark_mode.classList.add('Dark_Theme_Active');
});
Close_Menu.addEventListener('click',() =>{
    side_menu.classList.remove('Show_Menu');
});
Close_Menu.addEventListener('click',() =>{
    dark_mode.classList.remove('Dark_Theme_Active');
});

// SLIDERS 

var splide = new Splide('.Top_Makers_Splide', {
    type: 'loop',
    drag: 'free',
    focus: 'center',
    perPage: 5,
    gap: '2rem',
    autoplay: true,
    loop: true,
    perMove: 1,
    pagination: false,
    breakpoints:{
        1200:{
            perPage:4.5,
            gap:'1rem'
        },
        1100:{
            perPage:3.5,
        },
        768:{
            perPage:2.5,
        },
        500:{
            perPage:1,
        },
    },
});
splide.mount();

var splide = new Splide('.Vehicles_Splide',{
    type:'loop',
    perPage:3,
    perMove:1,
    gap:'2rem',
    pagination:false,
    breakpoints:{
        1200:{
            perPage:2.5,
            gap:'1rem'
        },
        1100:{
            perPage:2,
        },
        768:{
            perPage:1.5,
        },
        500:{
            perPage:1,
        },
    },
});
splide.mount();

var splide = new Splide('.Blog_Splide',{
    type:'loop',
    perPage:3.5,
    perMove:1,
    gap:'2rem',
    pagination:false,
    breakpoints:{
        1200:{
            perPage:3,
            gap:'1rem'
        },
        1000:{
            perPage:2.5,
        },
        768:{
            perPage:2,
        },
        500:{
            perPage:1,
        },
    },
});
splide.mount();

// SMALL SCREEN MENU 

const toggle2 = document.querySelector('.ri-menu-4-line');
const Menu2 = document.querySelector('.Menu');

toggle2.addEventListener('click', () =>{
    Menu2.classList.toggle('Active_Menu');
});
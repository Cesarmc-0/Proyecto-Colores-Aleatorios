const angular = document.getElementById('angular');
const react = document.getElementById('react');
const spring = document.getElementById('springBoot');
const laravel = document.getElementById('laravel');
const fondo = document.getElementById('fondo');

function cambiarAngular() {
    fondo.style.background = "url('photos/angular.png')";
}

function cambiarReact() {
    fondo.style.background = "url('photos/react.png' )";
}

function cambiarSpring() {
    fondo.style.background = "url('photos/spring boot.png' )";
}

function cambiarLaravel() {
    fondo.style.background = "url('photos/laravel.png' )";
}

angular.addEventListener('click', cambiarAngular);
react.addEventListener('click', cambiarReact);
spring.addEventListener('click', cambiarSpring);
laravel.addEventListener('click', cambiarLaravel);
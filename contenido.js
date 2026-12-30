
const materiales = [
    {
        titulo: 'Volver a Empezar',
        tipo: 'DEVOCIONAL GRATUITO · 7 DÍAS',
        descripcion: 'Una guía para comenzar el año con Dios, con lecturas bíblicas, reflexiones, preguntas y oración.',
        imagen: 'portada.png',
        url: 'volver-a-empezar.html'
    }
];

const episodios = [
    {
        titulo: 'Tengo un hogar más allá del sol',
        tipo: 'PRÓXIMAMENTE',
        descripcion: 'Una reflexión a partir de Juan 14:2.',
        url: ''
    }
];

const eventos = [
    {
        titulo: 'El arte de acompañar',
        tipo: '22 Y 29 DE ENERO DE 2027',
        descripcion: 'Taller presencial · 19:30 h · San Francisco 618, Santiago.',
        url: 'mailto:soyjesuscortez90@gmail.com?subject=El%20arte%20de%20acompa%C3%B1ar'
    },
    {
        titulo: 'Vidas Mentoreadas',
        tipo: 'FORMACIÓN',
        descripcion: 'Herramientas para acompañar el crecimiento de otras personas.',
        url: 'mailto:soyjesuscortez90@gmail.com?subject=Vidas%20Mentoreadas'
    }
];

const articulos = [

const articulos = [
    {
        titulo: 'Palabras para el camino',
        tipo: 'CUADERNO EDITORIAL',
        descripcion: 'Reflexiones sobre la fe, la identidad, el propósito y los procesos de la vida desde una perspectiva centrada en Jesucristo.',
        url: 'reflexiones.html'
    }
];


function render(id, items, label) {

    const root = document.getElementById(id);

    if (!root) return;

    items.forEach(x => {

        const a = document.createElement('article');

        a.className = 'item' + (x.imagen ? ' featured' : '');

        if (x.imagen) {

            const img = document.createElement('img');

            img.src = x.imagen;
            img.alt = 'Portada de ' + x.titulo;
            img.loading = 'lazy';

            a.append(img);
        }

        const body = document.createElement('div');

        for (const [tag, txt, cls] of [
            ['p', x.tipo, 'eyebrow'],
            ['h3', x.titulo, ''],
            ['p', x.descripcion, '']
        ]) {

            const el = document.createElement(tag);

            el.textContent = txt;
            el.className = cls;

            body.append(el);
        }

        if (x.url) {

            const link = document.createElement('a');

            link.href = x.url;

            link.className = 'btn' +
                (id === 'episodios' ? ' light' : '');

            link.textContent = label;

            body.append(link);
        }

        a.append(body);
        root.append(a);
    });
}

render('materiales', materiales, 'Conocer devocional');
render('episodios', episodios, 'Escuchar episodio');
render('eventos', eventos, 'Consultar');
render('articulos', articulos, 'Leer más');

const menu = document.getElementById('menu');
const nav = document.getElementById('nav');

if (menu && nav) {

    menu.addEventListener('click', () => {

        const open = nav.classList.toggle('open');

        menu.setAttribute('aria-expanded', String(open));
    });

    nav.addEventListener('click', e => {

        if (e.target.tagName === 'A') {

            nav.classList.remove('open');

            menu.setAttribute('aria-expanded', 'false');
        }
    });
}

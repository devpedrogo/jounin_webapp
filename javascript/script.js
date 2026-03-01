function mudarSecao(idSecao) {
    let secoes = document.querySelectorAll('section');

    secoes.forEach(secao => {
        secao.classList.remove('active');
    });

    let ativaSecao = document.getElementById(idSecao);
    ativaSecao.classList.add('active');
};

document.addEventListener('DOMContentLoaded', ()=> {

    let aSections = document.querySelectorAll('.a-sections');

    aSections.forEach(aSecao => {
        aSecao.addEventListener('click', () => {
            // Remove a classe 'back-active' de todos os links
            aSections.forEach(link => {
                link.classList.remove('back-active');
                link.classList.add('back-non-active');
                let icone = link.querySelector('.icones');
                icone.classList.remove('i-color');
                icone.classList.add('i-white-color');
            });

            // Adiciona a classe 'back-active' no link clicado
            aSecao.classList.add('back-active');
            aSecao.classList.remove('back-non-active');
            let icone = aSecao.querySelector('.icones');
            icone.classList.add('i-color');
            icone.classList.remove('i-white-color');
        });
    });

});

document.addEventListener("DOMContentLoaded", function() {
    // Seleciona todos os itens <li>
    const listaItems = document.querySelectorAll('.a-li');

    // Para cada item <li>, adicionamos um evento de clique
    listaItems.forEach(item => {
        item.addEventListener('click', function(event) {
            // Remove as classes 'border-nav-end' e 'i-color' de todos os links e ícones
            const todosLinks = document.querySelectorAll('a');
            const todosIcones = document.querySelectorAll('i');
            
            todosLinks.forEach(link => {
                link.classList.remove('border-nav-end');
            });
            todosIcones.forEach(i => {
                i.classList.remove('i-color');
            });
            
            // Encontra o link <a> e o ícone dentro do <li> clicado
            const linkSelecionado = item.querySelector('a');
            const iconeSelecionado = linkSelecionado.querySelector('i');
            
            // Adiciona as classes 'border-nav-end' e 'i-color' ao link e ao ícone do item clicado
            linkSelecionado.classList.add('border-nav-end');
            iconeSelecionado.classList.add('i-color');
        });
    });
});

let btnLogin = document.querySelector('.btn-login');
let btnAss = document.querySelector('.btn-ass')
let conteinerModal = document.querySelector('.conteiner-modal');
let conteinerModalAss = document.querySelector('.conteiner-modal-ass');

btnLogin.addEventListener('click', () => {
    conteinerModal.style.display = 'flex';
});

conteinerModal.addEventListener('click', () => {
    conteinerModal.style.display = 'none';
});

btnAss.addEventListener('click', () => {
    conteinerModalAss.style.display = 'flex';
});

conteinerModalAss.addEventListener('click', () => {
    conteinerModalAss.style.display = 'none';
});

let fechar = document.querySelectorAll('.sair');

fechar.forEach((x) => {
    x.addEventListener('click', () => {
        conteinerModal.style.display = 'none';
        conteinerModalAss.style.display = 'none';
    });
});

let fecharNav = document.querySelector('.fechar');

fecharNav.addEventListener('click', ()=> {
    navLateral.style.display = 'none';
})

document.querySelector('.modal').addEventListener('click', (event) => {
    event.stopPropagation();
});

document.querySelector('.modal-criar-conta').addEventListener('click', (event) => {
    event.stopPropagation();
});

document.querySelector('.modal-ass').addEventListener('click', (event) => {
    event.stopPropagation();
});

document.querySelector('.link-criar-conta').addEventListener('click', () => {
    document.querySelector('.modal').style.display = 'none';
    document.querySelector('.modal-criar-conta').style.display = 'block';
});

document.querySelector('.link-login').addEventListener('click', () => {
    document.querySelector('.modal-criar-conta').style.display = 'none';
    document.querySelector('.modal').style.display = 'block';
});

function togglePassword() {
    const passwordField = document.getElementById('senha');
    const eyeIcon = document.getElementById('eye-icon');

    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        eyeIcon.innerHTML = '<i class="fas fa-eye-slash"></i>';  // Ícone de olho com barra
    } else {
        passwordField.type = 'password';
        eyeIcon.innerHTML = '<i class="fas fa-eye"></i>';  // Ícone de olho sem barra
    }
}

function togglePasswordCreate() {
    const passwordField = document.querySelector('.senha');
    const eyeIcon = document.getElementById('eye-icon2');

    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        eyeIcon.innerHTML = '<i class="fas fa-eye-slash"></i>';  // Ícone de olho com barra
    } else {
        passwordField.type = 'password';
        eyeIcon.innerHTML = '<i class="fas fa-eye"></i>';  // Ícone de olho sem barra
    }
}

let planos = document.querySelectorAll('.planos')

planos.forEach((plano) => {
    plano.addEventListener('click', ()=> {
        planos.forEach((item) => item.classList.remove('escolhido'));
        plano.classList.add('escolhido')
    })
})

let btnToggle = document.querySelector('.btn-toggle')

btnToggle.addEventListener('click', ()=> {
    if(btnToggle.classList.contains('fa-toggle-off')){
        btnToggle.classList.remove('fa-toggle-off')
        btnToggle.classList.add('fa-toggle-on')
        btnToggle.style.color = 'rgb(158, 36, 36)'
        btnToggle.style.transition = 'all .5s ease'
    }
    else{
        btnToggle.classList.remove('fa-toggle-on')
        btnToggle.classList.add('fa-toggle-off')
        btnToggle.style.color = '#5a5a5a'
    }
})

let navLateral = document.querySelector('.nav-lateral');
document.addEventListener('DOMContentLoaded', ()=> {
    let menuBtn = document.querySelector('.btn-menu');

    menuBtn.addEventListener('click', ()=> {
        navLateral.style.display = 'block';
    });
});
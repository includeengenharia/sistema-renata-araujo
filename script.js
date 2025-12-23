// Inicialização de Ícones
lucide.createIcons();

let currentView = 'aluno';

// Estrutura de Menus Completa
const menuConfig = {
    aluno: [
        { id: 'aluno_dash', label: 'Dashboard Aluno', icon: 'layout-dashboard' },
        { id: 'aluno_videos', label: 'Aulas Gravadas', icon: 'play-circle' },
        { id: 'aluno_materiais', label: 'Materiais de Apoio', icon: 'folder-open' },
        { id: 'aluno_simulados', label: 'Simulados OAB', icon: 'file-text' },
        { id: 'aluno_pecas', label: 'Peças Práticas', icon: 'pen-tool' },
        { id: 'aluno_pagamento', label: 'Minha Assinatura', icon: 'credit-card' },
        { id: 'aluno_perfil', label: 'Meu Perfil', icon: 'user' }
    ],
    admin: [
        { id: 'admin_dash', label: 'Visão Geral', icon: 'bar-chart-3' },
        { id: 'admin_alunos', label: 'Gestão de Alunos', icon: 'users' },
        { id: 'admin_admins', label: 'Gestão de Professores', icon: 'shield-check' },
        { id: 'admin_videos', label: 'Publicar Aulas', icon: 'video' },
        { id: 'admin_materiais', label: 'Subir Materiais', icon: 'files' },
        { id: 'admin_simulados', label: 'Gerenciar Simulados', icon: 'clipboard-list' },
        { id: 'admin_pecas', label: 'Central de Correções', icon: 'gavel' },
        { id: 'admin_notif', label: 'Enviar Notificações', icon: 'send' }
    ]
};

// Conteúdo de Todas as Telas
const viewContent = {
    aluno_dash: `
        <div class="grid-stats">
            <div class="card"><h3>Progresso na Mentoria</h3><div class="val">74%</div></div>
            <div class="card"><h3>Simulados Realizados</h3><div class="val">15/20</div></div>
            <div class="card" style="border-color: var(--secondary)"><h3>Mensagem da Mentora</h3><p style="font-size:14px; color:#ccc">"O sucesso na OAB exige constância. Continue firme!"</p><small>- Dra. Renata Araújo</small></div>
        </div>
        <div class="card">
            <h3>Atividades Pendentes</h3>
            <div class="notif-item">🚩 Entrega da Peça: Resposta à Acusação (Vence amanhã)</div>
            <div class="notif-item">🚩 Assistir: Aula sobre Teoria do Crime III</div>
        </div>
    `,
    aluno_videos: `
        <div class="grid-stats">
            <div class="card video-card">
                <div class="video-thumb"><i data-lucide="play" size="40"></i></div>
                <h4>01. Boas-vindas e Cronograma</h4>
                <p><small>Mentoria Dra. Renata Araújo • <span class="st-ok">Assistido</span></small></p>
                <button class="btn btn-gold" style="width:100%; margin-top:10px">Ver Novamente</button>
            </div>
            <div class="card video-card">
                <div class="video-thumb"><i data-lucide="play" size="40"></i></div>
                <h4>02. Crimes Contra o Patrimônio</h4>
                <p><small>Aula em Vídeo • <span class="st-wait">Pendente</span></small></p>
                <button class="btn btn-gold" style="width:100%; margin-top:10px">Iniciar Aula</button>
            </div>
        </div>
    `,
    aluno_materiais: `
        <div class="card">
            <h3>Materiais Exclusivos Renata Araújo</h3>
            <table>
                <thead><tr><th>Nome do Material</th><th>Tipo</th><th>Acesso</th></tr></thead>
                <tbody>
                    <tr><td>Vade Mecum Penal 2024 - Esquematizado</td><td>PDF</td><td><button class="btn btn-outline">Download</button></td></tr>
                    <tr><td>Checklist de Peças OAB (2ª Fase)</td><td>PDF</td><td><button class="btn btn-outline">Download</button></td></tr>
                </tbody>
            </table>
        </div>
    `,
    aluno_simulados: `
        <div class="card">
            <h3>Simulados Práticos</h3>
            <table>
                <thead><tr><th>Título do Simulado</th><th>Status</th><th>Ação</th></tr></thead>
                <tbody>
                    <tr><td>Simulado Global 01 - Direito Penal</td><td><span class="st-wait">Disponível</span></td><td><button class="btn btn-gold">Iniciar Prova</button></td></tr>
                    <tr><td>Simulado de Ética Profissional</td><td><span class="st-ok">Concluído</span></td><td><button class="btn btn-outline">Ver Gabarito</button></td></tr>
                </tbody>
            </table>
        </div>
    `,
    aluno_pecas: `
        <div class="card">
            <h3>Envio para Correção Personalizada</h3>
            <p style="margin-bottom:20px; font-size:14px; color:#888">Sua peça será analisada diretamente pela equipe técnica da Dra. Renata Araújo.</p>
            <label>Selecione o Caso Clínico</label>
            <select><option>Habeas Corpus - Caso Prático 05</option><option>Apelação Criminal - Caso 02</option></select>
            <div style="border: 2px dashed #BB9147; padding: 40px; text-align: center; border-radius: 8px; background: #000; margin-top:10px">
                <i data-lucide="upload-cloud" color="#BB9147" style="margin-bottom:10px"></i>
                <p>Arraste seu arquivo PDF aqui para correção</p>
            </div>
            <button class="btn btn-gold" style="margin-top:20px; width:100%">Enviar Arquivo Agora</button>
        </div>
    `,
    aluno_pagamento: `
        <div class="grid-stats">
            <div class="card">
                <h3>Seu Plano: Mentoria VIP</h3>
                <div class="val">R$ 297,00<small>/mês</small></div>
                <p style="font-size:12px; margin-top:10px; color:#4caf50">● Assinatura Ativa</p>
            </div>
            <div class="card">
                <h3>Vantagens Ativas</h3>
                <ul style="font-size:12px; padding-left:15px; color:#888">
                    <li>Correção de 4 peças por mês</li>
                    <li>Grupo exclusivo no WhatsApp</li>
                    <li>Acesso a todas as lives</li>
                </ul>
            </div>
        </div>
    `,
    aluno_perfil: `
        <div class="card" style="max-width: 600px">
            <h3>Configurações de Perfil</h3>
            <label>Nome do Aluno</label><input type="text" value="Fernando Aluno Exemplo">
            <label>E-mail Cadastrado</label><input type="text" value="fernando@exemplo.com">
            <button class="btn btn-gold">Atualizar Cadastro</button>
        </div>
    `,
    admin_dash: `
        <div class="grid-stats">
            <div class="card"><h3>Alunos de Renata</h3><div class="val">312</div></div>
            <div class="card"><h3>Peças Pendentes</h3><div class="val">24</div></div>
            <div class="card"><h3>Média de Aprovação</h3><div class="val">92%</div></div>
        </div>
        <div class="card">
            <h3>Peças Urgentes</h3>
            <p style="font-size:13px; color:#ffa500">⚠️ João Silva: Prazo expira em 3h</p>
        </div>
    `,
    admin_alunos: `
        <div class="card">
            <h3>Base de Alunos Mentoria</h3>
            <table>
                <thead><tr><th>Nome</th><th>Plano</th><th>Ações</th></tr></thead>
                <tbody>
                    <tr><td>Carlos Magno</td><td>VIP</td><td><button class="btn btn-outline">Ver Perfil</button></td></tr>
                </tbody>
            </table>
        </div>
    `,
    admin_admins: `
        <div class="card">
            <h3>Gestão de Professores</h3>
            <table>
                <thead><tr><th>Nome</th><th>Acesso</th></tr></thead>
                <tbody>
                    <tr><td>Dra. Renata Araújo</td><td>Administradora Master</td></tr>
                </tbody>
            </table>
        </div>
    `,
    admin_videos: `
        <div class="card">
            <h3>Publicar Nova Aula</h3>
            <label>Título da Aula</label><input type="text">
            <label>Link (Vimeo/YouTube)</label><input type="text">
            <button class="btn btn-gold">Publicar</button>
        </div>
    `,
    admin_materiais: `
        <div class="card">
            <h3>Subir Material</h3>
            <label>Título do PDF</label><input type="text">
            <button class="btn btn-gold">Upload</button>
        </div>
    `,
    admin_simulados: `
        <div class="card">
            <h3>Novo Simulado</h3>
            <label>Título da Prova</label><input type="text">
            <button class="btn btn-gold">Agendar</button>
        </div>
    `,
    admin_pecas: `
        <div class="card">
            <h3>Central de Correções</h3>
            <table>
                <thead><tr><th>Aluno</th><th>Data</th><th>Ação</th></tr></thead>
                <tbody>
                    <tr><td>Lucas Almeida</td><td>Ontem</td><td><button class="btn btn-gold">Corrigir</button></td></tr>
                </tbody>
            </table>
        </div>
    `,
    admin_notif: `
        <div class="card">
            <h3>Enviar Notificação Geral</h3>
            <textarea rows="4" placeholder="Mensagem..."></textarea>
            <button class="btn btn-gold" style="margin-top:10px; width:100%">Disparar</button>
        </div>
    `
};

function renderMenu() {
    const navList = document.getElementById('nav-list');
    navList.innerHTML = menuConfig[currentView].map(item => `
        <li onclick="loadView('${item.id}')" id="nav-${item.id}">
            <i data-lucide="${item.icon}"></i> ${item.label}
        </li>
    `).join('');
    lucide.createIcons();
}

function loadView(viewId) {
    const contentArea = document.getElementById('content-area');
    const pageTitle = document.getElementById('current-page-title');
    contentArea.innerHTML = viewContent[viewId] || '<h2>Página não encontrada</h2>';
    const menuItems = [...menuConfig.aluno, ...menuConfig.admin];
    const item = menuItems.find(i => i.id === viewId);
    if(item) pageTitle.innerText = item.label;
    document.querySelectorAll('.menu li').forEach(li => li.classList.remove('active'));
    document.getElementById(`nav-${viewId}`).classList.add('active');
    lucide.createIcons();
}

function switchView(type) {
    currentView = type;
    document.getElementById('view-indicator').innerText = type === 'aluno' ? 'Visão Aluno' : 'Visão Admin';
    renderMenu();
    loadView(type === 'aluno' ? 'aluno_dash' : 'admin_dash');
    toggleProfileMenu();
}

function toggleProfileMenu() {
    const m = document.getElementById('profile-menu');
    m.style.display = m.style.display === 'block' ? 'none' : 'block';
}

function toggleNotif() {
    const p = document.getElementById('notif-panel');
    p.style.display = p.style.display === 'block' ? 'none' : 'block';
}

const renataNotifs = ["Dra. Renata: Nova aula de Recursos!", "Peça Corrigida: Caso 02 disponível.", "Simulado OAB inicia em 24h."];
document.getElementById('notif-items').innerHTML = renataNotifs.map(n => `<div class="notif-item">${n}</div>`).join('');

renderMenu();
loadView('aluno_dash');
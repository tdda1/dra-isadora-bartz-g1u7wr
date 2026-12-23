/* Página de links · DADOS PUBLICADOS (Isadora Bartz)
   Tudo o que aparece na página sai daqui. O painel edita uma cópia destes dados; publicar gera de novo o HTML.
   - Os blocos do meio aparecem na ordem da lista "blocos". Um bloco com visivel em false some da página, mas o
     texto dele continua neste arquivo: o que não pode ir ao ar sai daqui, não se esconde.
   - Títulos em letra reta, sem itálico e sem cor de destaque (asteriscos antigos são ignorados).
   - Imagens: caminho relativo à página, com largura e altura reais.
   - Blocos disponíveis: frentes, cursos, videos, escritorio, servicos, agenda e redes.
   - Só o que é público e conferido. */
window.LK_DADOS = {
  versao: 1,
  chaves: { modo: 'l01-modo', rascunho: 'l01-rascunho', entrou: 'l01-painel' },
  conselho: {"sigla":"CFO","simbolo":"i","aviso":"Publicidade odontológica (CFO): sem preço, sem promessa de resultado, sem fotos de antes/depois e sem superlativos.","rotuloRegistro":"Registro no CRO","dicaRegistro":"Obrigatório na publicidade do dentista (o CRO; na clínica, também a inscrição EPAO).","nomeCartao":"Cartão do consultório"},
  meta: { descricao: 'Dra. Isadora Bartz, cirurgiã-dentista em Goiânia (GO): harmonização orofacial, agendamento pelo WhatsApp, cursos do Instituto Kenedy e redes.' },
  perfil: {
    nome: 'Dra. Isadora Bartz',
    profissao: 'Cirurgiã-dentista',
    linha: 'Cirurgiã-dentista · Harmonização Orofacial',
    linha2: 'Goiânia (GO), no Instituto Kenedy',
    arroba: { endereco: '@isabartz', link: 'https://www.instagram.com/isabartz/' },
    local: 'Goiânia · GO',
    registro: 'CRO-GO 22136',
    retrato: { src: 'assets/retrato.webp', largura: 883, altura: 1212, enquadramento: 'meio-corpo', alt: 'Dra. Isadora Bartz sorrindo, de uniforme branco, com a mão no queixo.' }
  },
  principal: {
    visivel: true,
    texto: 'Agendar consulta pelo WhatsApp',
    numero: '5564992503029',
    mensagem: 'Olá, Dra. Isadora! Vim pela sua página e gostaria de agendar uma consulta.'
  },
  blocos: [
    {
      id: 'atuacao', tipo: 'frentes', visivel: true,
      etiqueta: 'Atuação', titulo: 'Onde eu atuo.',
      itens: ['Harmonização orofacial', 'Toxina botulínica', 'Bioestimulador de colágeno', 'Reabilitação oral']
    },
    {
      // frases dela, publicadas no Instagram (22/07/2025, 30/11/2026 e 24/08/2026), só com a grafia acertada;
      // eventos e onde atende como fato. Sem formação (não há fonte pública) e sem procedimento cirúrgico
      id: 'sobre', tipo: 'sobre', visivel: true,
      etiqueta: 'Sobre mim', titulo: 'Amo o que faço.',
      foto: { src: 'assets/sobre-consultorio.webp', largura: 704, altura: 880, alt: 'Dra. Isadora Bartz no consultório, de uniforme branco, com os braços cruzados.' },
      abertura: 'Amo estudar, me atualizar, crescer e me desafiar.',
      paragrafos: ['Cada rosto apresenta características únicas. Por isso, a escolha deve ser estratégica e individualizada, respeitando a anatomia e as necessidades de cada paciente.'],
      destaque: 'Quando escolhemos cuidar de pessoas, estudar e evoluir se tornam prioridade.',
      fatos: { rotulo: 'Presença em eventos', itens: ['Congressos Full Face e Contox (2026)', 'Convidada do evento da Marie Claire com o Hospital Israelita Albert Einstein sobre saúde da mulher (2026)'] },
      // onde atende já está na abertura: o Sobre não repete o Instituto Kenedy
      atendimento: ''
    },
    {
      id: 'cursos', tipo: 'escritorio', visivel: true,
      etiqueta: 'Cursos', titulo: 'Cursos', nome: 'Instituto Kenedy', complemento: 'de Odontologia · IKO',
      foto: { src: 'assets/iko-evento.webp', largura: 960, altura: 960, alt: 'Dra. Isadora Bartz sorrindo, com a placa do Instituto Kenedy nas mãos, num evento.' },
      texto: 'Sou gestora comercial do instituto, escola de pós-graduação em Goiânia há 18 anos.',
      lista: ['Especialização em Harmonização Orofacial', 'Capacitação em toxina e preenchedores', 'Especialização em prótese e dentística'],
      botao: 'Cursos IKO', link: 'https://wa.me/5562992480955?text=Ol%C3%A1!%20Vim%20pela%20p%C3%A1gina%20da%20Dra.%20Isadora%20e%20quero%20saber%20dos%20cursos.', indice: 'Cursos'
    },
    {
      id: 'redes', tipo: 'redes', visivel: true,
      etiqueta: 'Redes', titulo: 'Acompanhe o dia a dia.',
      itens: [
        { rede: 'Instagram', endereco: '@isabartz', seguidores: '18 mil', link: 'https://www.instagram.com/isabartz/' }
      ]
    }
  ],
  // o fecho, no formato das artes dela: quadro branco com a foto, o nome, o @ e a frase
  chamada: {
    visivel: true,
    foto: { src: 'assets/sobre.webp', largura: 900, altura: 1434 },
    titulo: 'Cada rosto é único. Vamos conversar sobre o seu?',
    botao: 'Agendar pelo WhatsApp',
    mensagem: 'Olá, Dra. Isadora! Vi a sua página até o fim e quero conversar sobre o meu rosto.'
  },
  rodape: { nota: 'Página de apresentação. Só vira oficial com a aprovação da Dra. Isadora.' }
};

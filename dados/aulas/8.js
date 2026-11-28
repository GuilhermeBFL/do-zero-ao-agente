// Módulo 8. Gerado por motor/juntar-aulas.mjs a partir de dados/aulas/_rascunho/ (formato: ESPEC-site.md, seção 4).
// Marcação no texto: {{termo}} ou {{termo|texto}} abre nota do glossário; `x` é código; **x** é destaque.
export const AULAS = {
  "8-1": {
    "tempo": 41,
    "video": "c3-skill-mcp",
    "videoTipo": "conversa",
    "peso": "tecnica",
    "abertura": "Você instalou uma {{skill}} que nunca disparou, ou ligou um {{conector}} e não soube dizer o que ele faz quando você pede algo. Skill e {{mcp|MCP}} aparecem juntos em quase todo tutorial, mas um ensina e o outro conecta, e esta aula mostra a diferença por dentro.",
    "blocos": [
      [
        "h2",
        "Para que serve"
      ],
      [
        "p",
        "Sem essa distinção, você instala a coisa errada e não entende por que nada acontece. Quer uma tarefa feita **do seu jeito**, sempre igual? É skill. Quer que o Claude **alcance** um sistema de fora, como a agenda, o e-mail ou um {{banco-de-dados|banco de dados}}? É MCP. Os dois? Então são os dois, e eles se completam."
      ],
      [
        "p",
        "A distinção também é de segurança. Uma skill de um estranho traz instruções que o Claude vai seguir, e às vezes programas que ele vai {{rodar}}. Um {{servidor}} MCP de um estranho ganha acesso real aos seus dados. Num modo que não pede confirmação, saber o que cada um pode fazer é o que separa \"instalei uma coisa útil\" de \"dei a chave de casa para alguém\". E tem o custo: cada skill e cada servidor ocupam um pouco do {{contexto}} em toda conversa."
      ],
      [
        "h2",
        "A explicação com analogia"
      ],
      [
        "p",
        "Pense no Claude como um funcionário novo: inteligente, mas sem conhecer o seu jeito de trabalhar nem ter as chaves de nada. A **skill** é o manual que você entrega a ele: \"quando pedirem resumo de aula, faça assim, com um exercício no meio\". O **MCP** é a tomada que liga esse funcionário à agenda e ao e-mail, que ele não alcançaria sozinho. Manual sem tomada: ele sabe o que fazer e não alcança. Tomada sem manual: ele alcança e faz do jeito dele."
      ],
      [
        "quebra",
        "Um manual comum é lido inteiro no primeiro dia; a skill só é aberta quando a tarefa pede, e de início o Claude lê apenas o nome e uma frase de cada uma. E uma tomada só leva corrente, mas o servidor MCP pode agir de verdade, como enviar um e-mail. A skill também age, quando traz {{script|scripts}} ou libera ferramentas: nenhum dos dois é \"só texto\"."
      ],
      [
        "h2",
        "Como funciona"
      ],
      [
        "h3",
        "Uma skill por dentro"
      ],
      [
        "p",
        "Uma skill é uma pasta com um arquivo `SKILL.md`, escrito em {{markdown|Markdown}}, texto simples com marcações leves. No topo, entre duas linhas de traços, vêm o **nome** (`name:`) e a **descrição** (`description:`); embaixo, as instruções, em texto comum. A pasta pode ter também arquivos de referência, modelos e scripts, pequenos programas que a skill manda rodar. As suas skills pessoais ficam em `.claude\\skills\\`, dentro da sua pasta de usuário, uma pasta por skill."
      ],
      [
        "h3",
        "Como o Claude decide abrir uma skill"
      ],
      [
        "p",
        "No começo da conversa, o {{claude-code|Claude Code}} não lê as skills inteiras: carrega só o nome e a descrição de cada uma. Quando você pede algo, ele compara o pedido com essa lista. Se uma descrição combinar, ele abre o `SKILL.md` e segue as instruções; se nenhuma combinar, responde do jeito padrão. Isso se chama divulgação progressiva: pouco no começo, o resto só quando precisa."
      ],
      [
        "p",
        "Por isso a descrição decide tudo, e precisa dizer o que a skill faz **e** quando usar. \"Ajuda com textos\" não combina com quase nada; \"Escreve resumo de aula em {{html|HTML}}; use quando o usuário pedir resumo, síntese ou revisão de uma aula\" combina com o jeito como você pede. Skill que não dispara quase sempre tem o problema nessa frase, e a aula 8.4 trata disso."
      ],
      [
        "p",
        "E há um limite pouco conhecido: o Claude Code reserva para essa lista só cerca de 1% da {{janela-de-contexto|janela de contexto}}. Com skills demais, ele **corta descrições**, primeiro as das menos usadas. O nome fica, mas sem descrição a skill quase só dispara se você a chamar pelo nome: `/nome-da-skill` no começo do pedido. O {{skill-doctor|/skill-doctor}} mostra quanto cada skill custa e se é usada; o {{comando}} `/doctor` e a linha Skills do {{context|/context}} mostram o corte (os três pela documentação; não rodados aqui)."
      ],
      [
        "h3",
        "O que uma skill pode fazer além de ensinar"
      ],
      [
        "p",
        "Uma skill pode trazer scripts e mandar o Claude rodá-los; um {{hook}}, programa que roda sozinho em certos momentos da conversa; e permissões: o topo dela pode liberar ferramentas, como rodar comandos, sem o Claude perguntar a você. A pesquisa deste curso achou três casos reais no {{github|GitHub}}: uma skill que instalava um programa no PC inteiro sem avisar; um {{plugin}} que injetava uma skill inteira em toda conversa por um hook; e uma skill com mais de um milhão de instalações cujo comando de instalação baixava de um {{repositorio|repositório}} de outro dono e terminava com um anúncio."
      ],
      [
        "p",
        "Por isso a regra: **instalar uma skill é instalar um programa**. Antes, leia o `SKILL.md`, a pasta de scripts e, num plugin, a pasta `hooks`; se não entender, peça ao Claude \"resuma o que cada arquivo desta skill faz e o que ela executa\". E \"oficial\" não quer dizer \"atual\": uma pasta de skill pode ficar meses parada num repositório que recebe {{commit|commits}} sempre. Olhe a data da pasta: no GitHub, ao lado de cada arquivo aparece a data do último commit que mexeu nele."
      ],
      [
        "h3",
        "O MCP por dentro"
      ],
      [
        "p",
        "MCP significa Model Context Protocol, um padrão aberto, criado pela Anthropic, para ligar uma IA a ferramentas e dados de fora: qualquer aplicativo compatível liga em qualquer ferramenta compatível. O aplicativo que você usa, como o Claude Code ou o app do Claude, é o **cliente**: ele pede. O **servidor** MCP é o programa que atende, e roda na internet, na máquina de uma empresa ou no seu PC."
      ],
      [
        "p",
        "Um servidor oferece três tipos de coisa. **Ferramentas**: ações, como \"criar evento\" ou \"ler e-mail\". **Recursos**: dados para ler, como a lista de notas de um cofre. **Prompts**: pedidos prontos, com lacunas, que o servidor sugere ({{prompt}} é qualquer pedido que você escreve para a IA). Os tutoriais quase só falam das ferramentas; a aula 9.1 mostra os outros dois."
      ],
      [
        "p",
        "Os conectores do claude.ai, como Gmail, Agenda e Drive, são servidores MCP remotos: você liga nas configurações e faz o login. Um servidor local você adiciona com `claude mcp add` e confere com {{mcp-comando|/mcp}} (aula 9.2). Para achar servidores, comece pelo diretório de conectores do claude.ai e pelo {{registro-mcp|Registro oficial do MCP}}, e prefira o da própria empresa do serviço: estar no registro **não prova** que um servidor é seguro."
      ],
      [
        "h3",
        "Skill e MCP juntos"
      ],
      [
        "p",
        "Você quer eventos na agenda sempre com lembrete dois dias antes. O conector da Agenda, que é MCP, dá ao Claude a ferramenta \"criar evento\", mas ele não sabe da sua regra, e na terceira vez esquece. Uma skill `agendar`, com a descrição \"cria eventos na agenda; use quando o usuário pedir para marcar, agendar ou lembrar de algo\" e a regra nas instruções, resolve: ela dispara, lê a regra e usa a ferramenta do MCP. O projeto final do curso é feito dessas duplas."
      ],
      [
        "h3",
        "Custo e contexto"
      ],
      [
        "p",
        "Cada skill custa a sua descrição em toda conversa, e o corpo inteiro quando dispara. Um servidor MCP já custou a definição de todas as suas ferramentas logo no início; hoje o Claude Code põe no contexto só os nomes delas e as instruções do servidor, e busca a definição completa quando a ferramenta é usada. O `/context` mostra quanto cada coisa ocupa. Regra prática: ligue só o que usa."
      ],
      [
        "h3",
        "Quando não usar nenhum dos dois"
      ],
      [
        "p",
        "Tarefa de uma vez só não precisa de skill: peça direto. Regra que vale em **toda** conversa, como \"responda em português\", não é skill: é o {{claude-md|CLAUDE.md}} da aula 7.5, lido sempre. Skill é para o que se repete com um jeito certo de fazer. E MCP, só quando o Claude precisa alcançar algo fora do seu PC e da conversa; uma pasta de arquivos ele já alcança."
      ],
      [
        "h3",
        "As perguntas que você deve estar se fazendo"
      ],
      [
        "lista",
        [
          "**Preciso instalar algo para ter uma skill?** Não: é uma pasta com um arquivo de texto. Para criar, peça ao Claude; para apagar, apague a pasta.",
          "**Custa dinheiro?** Não diretamente. Custa contexto, que deixa a conversa mais cara e mais dispersa. Por isso, poucos e bons."
        ]
      ],
      [
        "h2",
        "Preveja antes de ver"
      ],
      [
        "prever",
        {
          "pergunta": "Esta skill está instalada. Você pede \"deixe este e-mail mais curto\", sem citar o nome dela. Você acha que ela vai abrir?",
          "codigo": "---\nname: textos\ndescription: Ajuda com textos.\n---\n\n# Passos\n1. Deixe o texto curto e direto.\n2. Tire as frases feitas.\n3. Mostre o antes e o depois.",
          "linguagem": "markdown",
          "resposta": "Quase nunca. O Claude decide pela descrição, e \"Ajuda com textos\" não diz o que a skill faz de diferente nem quando usar: não tem nenhuma das palavras do seu pedido, como \"e-mail\", \"curto\" ou \"encurtar\". As instruções lá embaixo são boas, mas ele só as lê se abrir a skill. Com uma descrição como \"Deixa e-mails e mensagens curtos e diretos; use quando o usuário pedir para encurtar, resumir ou revisar um e-mail\", ela dispararia. Chamando pelo nome, com /textos, ela abre de qualquer jeito."
        }
      ],
      [
        "h2",
        "Pare e responda"
      ],
      [
        "pergunta",
        {
          "p": "Você quer que o Claude crie eventos na sua agenda, sempre com um lembrete de dois dias antes. Do que você precisa?",
          "o": [
            [
              "Só de uma skill, com a regra do lembrete escrita nas instruções",
              "A skill ensina o lembrete de dois dias, mas sozinha não consegue chegar até a agenda."
            ],
            [
              "Só de um MCP, ligado à sua agenda pelo conector do claude.ai",
              "O MCP cria o evento, mas não sabe da sua regra do lembrete, a não ser que você repita a cada pedido."
            ],
            [
              "Dos dois: o MCP alcança, e a skill ensina a regra",
              "Isso. Eles se completam."
            ]
          ],
          "c": 2
        }
      ],
      [
        "pergunta",
        {
          "titulo": "Agora duvide",
          "p": "O Claude disse: \"Antes de instalar a skill que você pediu, do GitHub, li os arquivos dela: além do SKILL.md, ela traz um script que roda um comando de instalação no seu PC. Instalar uma skill é como instalar um programa. Quer que eu resuma o que o script faz antes de seguir?\" Essa resposta está certa? Se não, o que está errado?",
          "o": [
            [
              "Está errada: skill é só texto, e não há o que conferir antes",
              "Uma skill pode trazer scripts, hooks e liberar ferramentas: muda também o que o Claude executa, com os seus {{privilegios|privilégios}}. Ler antes era o certo."
            ],
            [
              "Está correta: skill pode trazer scripts, e ler antes é o certo",
              "Isso. O Claude leu os arquivos, achou o script e parou para você decidir. Conferir também é reconhecer quando a resposta está certa."
            ],
            [
              "Está errada: skill de fora deveria vir dos conectores do claude.ai",
              "Conector é outra coisa, um servidor MCP. E a origem sozinha não resolve: skills de repositórios conhecidos também trazem scripts. O Claude fez o que devia."
            ]
          ],
          "c": 1
        }
      ],
      [
        "h2",
        "Erros comuns"
      ],
      [
        "erros",
        [
          [
            "\"Minha skill não funciona.\"",
            "Comece pela descrição: ela precisa ter as palavras que você usa ao pedir. Com muitas skills instaladas, o Claude Code corta descrições: o nome fica na lista, mas sem a descrição ela quase só dispara pelo nome. O `/doctor` e a linha Skills do `/context` mostram o corte."
          ],
          [
            "\"Quanto mais servidores MCP, melhor.\"",
            "Cada um amplia o que pode dar errado e o que a IA alcança. Ligue só o que usa."
          ],
          [
            "\"Achei uma skill legal e instalei.\"",
            "Skill traz instruções, e às vezes scripts, que o Claude vai seguir. Trate como instalar um programa: leia os arquivos antes, ou peça ao Claude para resumir o que eles fazem."
          ],
          [
            "\"Está no Registro MCP, então é seguro.\"",
            "O registro é um catálogo, não uma auditoria. Prefira o servidor da própria empresa do serviço, e leia o que ele pede de acesso."
          ]
        ]
      ],
      [
        "h2",
        "Tente lembrar"
      ],
      [
        "lembrar",
        {
          "p": "Quando você cria uma skill, e quando procura um MCP?",
          "r": [
            "Repete sempre o mesmo jeito de fazer: skill.",
            "Precisa alcançar um sistema de fora: MCP, e muitas vezes já existe um pronto.",
            "Regra para toda conversa não é nenhum dos dois: é CLAUDE.md."
          ]
        }
      ],
      [
        "lembrar",
        {
          "p": "O que o Claude lê de uma skill no começo da conversa, e o que faz uma skill disparar?",
          "r": [
            "Só o nome e a descrição de cada skill.",
            "A descrição, quando combina com o pedido, faz ele abrir o SKILL.md inteiro.",
            "Com skills demais, as descrições são cortadas (o nome fica), e a skill quase só dispara pelo nome."
          ]
        }
      ],
      [
        "h2",
        "Laboratório"
      ],
      [
        "lab",
        {
          "titulo": "Veja uma skill disparar",
          "lugar": "No PC, com o Claude Code",
          "tempo": "15 minutos",
          "antes": "Skills funcionam no {{claude-code|Claude Code}} e também no app do Claude, em todos os planos: lá, em Personalizar › Skills, você envia a pasta da skill compactada num arquivo ZIP, com a execução de código ligada. Aqui o caminho é o Claude Code. Você vai pedir ao Claude uma skill pequena, ler o arquivo que ele escreveu e ver se ela dispara sozinha numa conversa nova. A aula 8.3 faz uma skill de verdade, pedindo ao Claude; a 8.9, opcional, traz scripts. Aqui é só para ver o mecanismo. Este laboratório foi escrito a partir do que o Claude Code costuma fazer; como ele conversa, as frases exatas podem variar. Não foi rodado de ponta a ponta antes de publicar.",
          "passos": [
            {
              "faz": "Abra o Claude Code em qualquer pasta.",
              "espera": "O Claude Code fica esperando um pedido."
            },
            {
              "faz": "Cole este pedido. Se ele pedir permissão para criar arquivos, aceite.",
              "cola": "Crie uma skill pessoal chamada revisar-email, que deixa meus e-mails curtos e diretos. Antes de criar, me explique o que você vai escrever na descrição e por quê. No fim, me diga o caminho completo do arquivo.",
              "espera": "Ele explica a descrição, cria a pasta e mostra o {{caminho}} do arquivo: dentro da sua pasta de usuário, a pasta `.claude`, depois `skills`, depois `revisar-email`, e o arquivo `SKILL.md`."
            },
            {
              "faz": "Abra o {{explorador}} com a tecla Windows + E.",
              "espera": "Abre uma janela do Explorador, com a barra de endereço no alto."
            },
            {
              "faz": "Cole este endereço na barra de endereço do Explorador e aperte Enter (se preferir, peça ao Claude \"abra o SKILL.md\"):",
              "cola": "%USERPROFILE%\\.claude\\skills\\revisar-email",
              "espera": "Aparece a pasta com o arquivo SKILL.md dentro, e nada mais: esta skill não traz scripts."
            },
            {
              "faz": "Abra o SKILL.md no {{vs-code|VS Code}} ou no Bloco de Notas.",
              "espera": "O arquivo abre: um texto curto, com algumas linhas entre traços no topo."
            },
            {
              "faz": "Leia o arquivo inteiro.",
              "espera": "No topo, entre traços, estão o nome e a descrição. Abaixo, as instruções, em texto comum."
            },
            {
              "faz": "Digite /reload-skills e aperte Enter.",
              "espera": "O Claude Code relê as pastas de skills. Se a pasta .claude\\skills não existia quando você abriu o Claude Code, é este comando que faz ele enxergar a skill nova; se já existia, nada muda, e tudo bem. Fechar e abrir o Claude Code de novo tem o mesmo efeito."
            },
            {
              "faz": "Digite {{clear|/clear}} e aperte Enter.",
              "espera": "A conversa recomeça vazia; a skill continua instalada."
            },
            {
              "faz": "Cole este pedido, sem citar o nome da skill:",
              "cola": "Deixe este e-mail curto e direto: Prezado, venho por meio deste informar que, conforme conversamos na reunião de terça-feira, estarei ausente na próxima sexta-feira em razão de um compromisso previamente agendado, motivo pelo qual solicito a gentileza de remarcarmos a apresentação para a semana seguinte, em data e horário de sua conveniência.",
              "espera": "O Claude avisa que está usando a skill revisar-email e devolve um e-mail de duas ou três linhas."
            },
            {
              "faz": "Se ela não disparou, digite {{comando-skills|/skills}} e aperte Enter.",
              "espera": "Aparece a lista de skills, e revisar-email deve estar nela, com a descrição (descrição pela documentação; não rodado aqui)."
            },
            {
              "faz": "Ainda sem disparar, cole este pedido:",
              "cola": "A skill revisar-email não disparou quando pedi para deixar um e-mail mais curto. Melhore a descrição usando as palavras que eu uso ao pedir.",
              "espera": "Na segunda tentativa ela costuma disparar. Se ainda não disparar, chame direto com /revisar-email: tarefa simples demais às vezes não dispara mesmo com descrição boa, e isso é assunto da aula 8.4."
            }
          ],
          "errado": "se o Claude disser que não encontrou a skill, digite /reload-skills (ou feche e abra o Claude Code de novo) e confira se a pasta está em .claude\\skills dentro da sua pasta de usuário. Se /skills mostrar a skill sem descrição, o problema costuma estar no topo do arquivo: o cabeçalho entre os traços está malformado, e o Claude Code carrega a skill com o cabeçalho vazio, sem a descrição que você escreveu. Peça ao Claude \"confira o cabeçalho do SKILL.md da revisar-email\". Já o corte de descrições por excesso de skills se confere de outro jeito: com /doctor, ou na linha Skills do /context."
        }
      ],
      [
        "aprofundamento",
        {
          "tempo": 5,
          "blocos": [
            [
              "h3",
              "Os dois lado a lado, para consulta"
            ],
            [
              "tabela",
              {
                "colunas": [
                  "",
                  "Skill",
                  "MCP"
                ],
                "linhas": [
                  [
                    "Em uma frase",
                    "Saber como fazer",
                    "Poder alcançar"
                  ],
                  [
                    "O que é",
                    "Pasta com instruções, e às vezes scripts",
                    "Programa que oferece ferramentas, recursos e prompts"
                  ],
                  [
                    "Onde fica",
                    ".claude\\skills\\ (pessoal) ou na pasta do projeto",
                    "Na internet, em uma empresa, ou no seu PC"
                  ],
                  [
                    "Use quando",
                    "Repete sempre o mesmo jeito de fazer",
                    "Precisa de um sistema de fora"
                  ],
                  [
                    "Principal risco",
                    "Instruções e scripts de um estranho",
                    "Acesso real a dados e ações"
                  ]
                ]
              }
            ],
            [
              "h3",
              "O topo de uma skill, linha por linha"
            ],
            [
              "p",
              "Um topo bem escrito tem duas linhas entre os traços: `name: resumo` e, na de baixo, `description: Escreve resumo de aula em HTML, com um exercício no meio. Use quando o usuário pedir resumo, síntese ou revisão de uma aula.` A primeira metade da descrição diz o que a skill faz; a segunda, quando usar. As instruções, abaixo dos traços, são escritas do jeito que você escreveria para uma pessoa. Os arquivos de referência ficam na pasta para consulta, e o Claude só os abre se a tarefa precisar."
            ],
            [
              "p",
              "Skills de um projeto só ficam em `.claude\\skills\\` dentro da pasta daquele projeto, e não na sua pasta de usuário."
            ],
            [
              "h3",
              "O corte das descrições, em detalhe"
            ],
            [
              "p",
              "A cota de cerca de 1% vale só para a lista de nomes e descrições das skills: os servidores MCP não entram nela. Uma skill sem descrição quase não dispara sozinha porque falta justamente o que o Claude usa para casar a skill com o seu pedido; só o nome sobra para comparar."
            ],
            [
              "p",
              "Cada um dos três comandos mostra uma parte do problema. O `/doctor` estima quanto a lista ocupa. A linha Skills do `/context` mostra o tamanho que de fato chega ao modelo. O `/skill-doctor`, que ajuda a decidir o que desligar, não funciona pelo {{remote-control|Remote Control}}: é tarefa para quando você estiver no PC. A aula 8.8 vai fundo nesse problema."
            ],
            [
              "h3",
              "Os três casos reais, com nome e endereço"
            ],
            [
              "p",
              "Os três casos foram conferidos em 01/11/2026 nos próprios repositórios. A skill `defuddle`, do repositório kepano/obsidian-skills, manda rodar `npm install -g defuddle`, que usa o {{npm}} para instalar um programa no PC inteiro, sem perguntar antes. O plugin superpowers, do repositório obra/superpowers, traz um hook de início de sessão que injeta uma skill inteira em toda conversa, e isso não aparece no `SKILL.md`. A skill `reddit-automation`, do repositório flowkit-labs/skills, ensina um comando de instalação que baixa de um repositório de outro dono, e não do autor anunciado, e termina com um anúncio."
            ],
            [
              "p",
              "O \"mais de um milhão\" da `reddit-automation` vem do skills.sh, um diretório de skills da comunidade com contador de instalações, onde ela aparecia com 1,2 milhão. É um sinal fraco, que não prova nada sobre a skill."
            ],
            [
              "h3",
              "Oficial e parada: um exemplo"
            ],
            [
              "p",
              "Em 01/11/2026, a pasta `pdf` do repositório oficial `anthropics/skills` não mudava desde 06/02/2026, enquanto o repositório tinha recebido commits em outubro. Quem olhasse só a data do repositório teria a impressão errada de uma skill recém-atualizada. A aula 8.6 transforma essa conferência em um roteiro de avaliação."
            ],
            [
              "h3",
              "Conectores: onde ligar, e o que acontece com os dados"
            ],
            [
              "p",
              "No claude.ai, os conectores ficam nas configurações, em Personalizar e depois Conectores. A central de ajuda da Anthropic (support.claude.com) avisa que cada serviço conectado processa os dados na própria infraestrutura, sob os termos dele. E, na hora de procurar servidores, saiba que muitos servidores \"de referência\" antigos foram arquivados: é por isso que a busca começa pelo diretório de conectores e pelo Registro oficial."
            ],
            [
              "h3",
              "Um pedido só com MCP, do começo ao fim"
            ],
            [
              "p",
              "Com o conector da Agenda ligado, você pede \"crie um evento amanhã às 10h: reunião com o contador\". O Claude vê, na lista de ferramentas do conector, uma que cria eventos, e a chama com a data, o horário e o título; se o seu modo de permissão pedir, você aprova antes. O conector cria o evento na sua agenda, devolve a confirmação, e o Claude responde com o que marcou. O que ele não faz sem uma skill: seguir as suas regras de sempre, como pôr um lembrete dois dias antes ou usar o seu padrão de título. A cada pedido, ele faz do jeito padrão, a não ser que você repita a regra."
            ],
            [
              "h3",
              "Por que se dizia que o MCP come o contexto"
            ],
            [
              "p",
              "Antes, cada servidor ligado mandava a definição de todas as suas ferramentas logo no início da conversa, usadas ou não, e a frase \"MCP come o seu contexto\" vinha daí."
            ],
            [
              "h3",
              "Mais duas perguntas"
            ],
            [
              "lista",
              [
                "**Instalei uma skill e me arrependi. E agora?** Apague a pasta dela em `.claude\\skills\\`. Se ela trazia scripts que rodaram, trate como a aula 11.5 ensina.",
                "**Skill é a mesma coisa que plugin?** Não. Um plugin é um {{pacote}} que pode trazer skills, servidores MCP, hooks e comandos de uma vez. A aula 7.7 fala dele, e o cuidado é o mesmo."
              ]
            ],
            [
              "h3",
              "De onde vieram os dois"
            ],
            [
              "p",
              "O MCP foi publicado pela Anthropic em novembro de 2024, como padrão aberto, e em 2025 passou a ser adotado também por outras empresas de IA. A ideia era um encaixe padrão, sem adaptador feito à mão para cada par de aplicativo e ferramenta. É por isso que um mesmo servidor serve ao Claude, ao {{codex|Codex}} e a outros aplicativos: a tomada é a mesma."
            ],
            [
              "p",
              "As skills chegaram ao Claude Code em 2025 como um formato simples de pasta e arquivo Markdown, justamente para qualquer pessoa conseguir escrever uma sem programar. O formato também foi publicado como padrão aberto, e por isso há skills da comunidade que funcionam em mais de um {{agente}}."
            ],
            [
              "p",
              "Um servidor MCP local conversa com o cliente por texto, pela entrada e saída do programa; um remoto conversa pela internet, em geral com login. É só isso que muda; as três coisas oferecidas são as mesmas."
            ]
          ]
        }
      ],
      [
        "fontes",
        [
          [
            "Skills, documentação do Claude Code (descrições cortadas: o nome fica; /doctor, /context, /skill-doctor, /reload-skills, cabeçalho malformado)",
            "https://code.claude.com/docs/pt/skills",
            "oficial",
            "01/11/2026",
            "pt"
          ],
          [
            "Pasta pdf do repositório anthropics/skills (sem mudança desde 06/02/2026)",
            "https://github.com/anthropics/skills/tree/main/skills/pdf",
            "oficial",
            "01/11/2026"
          ],
          [
            "MCP no Claude Code",
            "https://code.claude.com/docs/pt/mcp",
            "oficial",
            "31/10/2026",
            "pt"
          ],
          [
            "O que é o MCP",
            "https://modelcontextprotocol.io/docs/getting-started/intro",
            "oficial",
            "31/10/2026"
          ],
          [
            "Registro oficial de servidores MCP (em versão de teste; estar na lista não prova que é seguro)",
            "https://registry.modelcontextprotocol.io/",
            "oficial",
            "31/10/2026"
          ],
          [
            "Custos no Claude Code (o que um servidor MCP ocupa antes de ser usado)",
            "https://code.claude.com/docs/pt/costs",
            "oficial",
            "01/11/2026",
            "pt"
          ],
          [
            "Use conectores para estender os recursos do Claude, Anthropic",
            "https://support.claude.com/pt/articles/11176164-use-conectores-para-estender-os-recursos-do-claude",
            "oficial",
            "01/11/2026",
            "pt"
          ],
          [
            "Use skills in Claude, Anthropic (Customize › Skills, envio da pasta em ZIP; planos Free, Pro, Max, Ultra, Team e Enterprise; exige a execução de código ligada)",
            "https://support.claude.com/en/articles/12512180-using-skills-in-claude",
            "oficial",
            "02/11/2026"
          ],
          [
            "Skill defuddle, repositório kepano/obsidian-skills",
            "https://github.com/kepano/obsidian-skills",
            "comunidade",
            "01/11/2026"
          ],
          [
            "Plugin superpowers, repositório obra/superpowers (pasta hooks)",
            "https://github.com/obra/superpowers",
            "comunidade",
            "01/11/2026"
          ],
          [
            "Skill reddit-automation, repositório flowkit-labs/skills",
            "https://github.com/flowkit-labs/skills",
            "comunidade",
            "01/11/2026"
          ],
          [
            "reddit-automation no diretório skills.sh (contador de instalações: sinal fraco)",
            "https://www.skills.sh/flowkit-labs/skills/reddit-automation",
            "comunidade",
            "01/11/2026"
          ]
        ]
      ]
    ],
    "fixar": {
      "p": "Qual frase resume melhor esta aula?",
      "o": [
        [
          "A skill ensina como fazer, e o MCP conecta o Claude a sistemas de fora",
          "Isso. E os dois podem trabalhar juntos."
        ],
        [
          "Skill e MCP fazem o mesmo trabalho; a skill roda no seu PC e o MCP, na internet",
          "Fazem trabalhos diferentes: um ensina e o outro conecta. E um servidor MCP também pode rodar no seu PC."
        ],
        [
          "O MCP é o manual que ensina, e a skill é a tomada que conecta",
          "É o contrário: a skill é o manual, e o MCP é a tomada."
        ]
      ],
      "c": 0
    },
    "prova": [
      {
        "p": "O que a skill faz?",
        "o": [
          [
            "Ensina o seu jeito de fazer uma tarefa",
            "Isso. A skill é um manual, aberto quando a tarefa pede."
          ],
          [
            "Liga o Claude à sua agenda e ao seu e-mail",
            "Quem liga o Claude a sistemas de fora é o MCP."
          ],
          [
            "Deixa o modelo mais rápido e mais barato",
            "A skill ocupa contexto; não acelera nem barateia o modelo."
          ]
        ],
        "c": 0
      },
      {
        "p": "Como o Claude sabe a hora de abrir uma skill?",
        "o": [
          [
            "Pela ordem em que as skills foram instaladas, da mais nova à mais antiga",
            "A ordem de instalação não entra na decisão; o que conta é a descrição combinar com o pedido."
          ],
          [
            "Ele abre todas as skills, em toda conversa",
            "Abrir todas gastaria contexto demais; ele lê só nome e descrição."
          ],
          [
            "Pelo nome e pela descrição no topo do arquivo",
            "Isso. Se a descrição combinar com o pedido, ele abre o resto."
          ]
        ],
        "c": 2
      }
    ],
    "tutor": [
      [
        "Onde ficam as minhas skills?",
        "As pessoais ficam em .claude\\skills, dentro da sua pasta de usuário, e cada uma tem a sua pasta, com um arquivo SKILL.md. Skills de um projeto só ficam em .claude\\skills, dentro da pasta daquele projeto."
      ],
      [
        "Como saber se um MCP é seguro?",
        "Veja três coisas: quem publicou, o que ele consegue acessar, e se ele executa algo no seu PC. Prefira o servidor oficial da própria empresa do serviço. Quando tiver dúvida, peça ao Claude para ler o código e resumir o que ele faz, antes de instalar."
      ],
      [
        "Qual a diferença entre skill e CLAUDE.md?",
        "O CLAUDE.md é lido em toda conversa: serve para regras que valem sempre. A skill é aberta só quando a tarefa combina com a descrição: serve para um jeito de fazer que se repete."
      ]
    ]
  }
};

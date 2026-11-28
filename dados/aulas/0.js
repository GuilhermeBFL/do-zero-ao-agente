// Módulo 0. Gerado por motor/juntar-aulas.mjs a partir de dados/aulas/_rascunho/ (formato: ESPEC-site.md, seção 4).
// Marcação no texto: {{termo}} ou {{termo|texto}} abre nota do glossário; `x` é código; **x** é destaque.
export const AULAS = {
  "0-0": {
    "tempo": 37,
    "peso": "tecnica",
    "video": "a0-0",
    "videoTipo": "curto",
    "opcional": false,
    "abertura": "Você já pediu algo ao {{claude-code}}, ele respondeu \"pronto\", e você ficou sem saber onde foi parar o {{arquivo}} ou o que exatamente ele fez. Esta aula mostra o que ele é, como abrir, o que ele pode fazer sem pedir {{permissao|permissão}}, quanto gasta do seu plano e como seguir os laboratórios deste curso.",
    "blocos": [
      [
        "h2",
        "Para que serve"
      ],
      [
        "p",
        "O Claude Code é o {{programa}} que vai fazer quase todos os laboratórios deste curso com você, sempre do mesmo jeito: abrir numa {{pasta}}, colar um pedido, conferir o resultado e fechar. Esta aula ensina esse mínimo uma vez."
      ],
      [
        "p",
        "Ele é diferente do chat do Claude no {{site}} ou no {{aplicativo|app}}. No chat, o Claude escreve e você copia. No Claude Code, ele age no seu computador: cria e muda arquivos, {{rodar|roda}} {{comando|comandos}}, {{instalar|instala}} programas. Isso o torna útil, e é isso que pede cuidado."
      ],
      [
        "h2",
        "A explicação com analogia"
      ],
      [
        "p",
        "Pense num estagiário muito rápido, que trabalha numa sala do seu escritório. Você escolhe a sala em que ele vai trabalhar (a pasta), dá a tarefa em português (o pedido) e combina antes quando ele precisa bater na sua porta para perguntar (o modo de permissão). Num combinado, ele pergunta antes de mexer em qualquer papel. Em outro, ele mexe à vontade nos papéis da sala, e um supervisor confere o resto do que ele vai fazer e barra o que parece arriscado. No combinado mais solto, ele não pergunta nada: faz e depois conta."
      ],
      [
        "quebra",
        "Um estagiário de verdade estranha quando algo parece errado; o Claude Code só sabe o que está na conversa e nos arquivos que leu, e pode errar com toda a confiança. A sala também não tem paredes: conforme o modo, ele mexe fora da pasta. E o supervisor do modo automático é outra IA: diminui o risco, mas não garante segurança."
      ],
      [
        "h2",
        "Como funciona"
      ],
      [
        "h3",
        "O que é o Claude Code"
      ],
      [
        "p",
        "O Claude Code é um {{agente}}: um programa em que a IA recebe um objetivo e decide os passos até terminar. Para um pedido como \"crie ola.txt com uma frase\", ele escolhe uma {{ferramenta}}, a de criar arquivo, usa e conta o que fez. O programa roda no seu PC e mexe nos arquivos; o {{modelo}}, a IA que decide, roda nos {{servidor|servidores}} da Anthropic. Por isso ele precisa de {{internet}}, e o conteúdo dos arquivos que ele lê viaja até lá: pense nisso antes de abrir dados de outras pessoas."
      ],
      [
        "p",
        "O resultado é real: peça um resumo, e ele cria `resumo.md` na pasta e diz o caminho. O arquivo fica no seu {{disco}}, e você o acha no {{explorador}} mesmo depois de fechar o Claude Code; só a conversa termina."
      ],
      [
        "h3",
        "Como abrir: terminal, app desktop e celular"
      ],
      [
        "p",
        "O jeito dos laboratórios é o {{terminal}}, a janela em que você conversa com o computador por texto. Aperte as teclas Windows e X juntas e escolha Terminal: abre o {{powershell|PowerShell}}, com uma linha como `PS C:\\Users\\SeuNome>`, que mostra a pasta em que o terminal está. Entre na pasta do projeto com `cd` e digite `claude`; na primeira vez, ele pede login pelo {{navegador}}. Esc interrompe o que ele está fazendo; `/exit` fecha."
      ],
      [
        "p",
        "A pasta importa: é ali que ele cria arquivos quando você não diz outro lugar. Se você esquecer o `cd`, ele começa na sua {{pasta-pessoal|pasta pessoal}}, `C:\\Users\\SeuNome`, no meio de tudo o que você tem."
      ],
      [
        "p",
        "Sem terminal, há o {{app-desktop|app desktop}} do Claude, na aba Code: escolha o ambiente Local, clique em Open folder e escolha a pasta. No celular, a aba Code faz duas coisas diferentes. As {{sessao|sessões}} na {{nuvem}} rodam num computador da Anthropic e não enxergam o seu PC. Já o {{remote-control|Remote Control}} continua, pelo celular, uma sessão aberta no PC, que precisa estar ligado com o Claude Code aberto."
      ],
      [
        "h3",
        "Quando ele pede permissão, e os modos"
      ],
      [
        "p",
        "Antes de certas ações, ele pode parar e mostrar uma caixa com o que quer fazer. Leia o arquivo ou o comando: se bate com o seu pedido, aceite; se aparece algo que você não pediu, como apagar uma pasta, recuse e pergunte por quê."
      ],
      [
        "p",
        "Quanto ele pergunta depende do modo de permissão, que a linha de baixo do terminal mostra, como `⏸ manual mode on`, `⏵⏵ auto mode on` ou `⏵⏵ bypass permissions on`. Os três que mais importam:"
      ],
      [
        "tabela",
        {
          "colunas": [
            "Nome na tela",
            "O que ele faz sem perguntar"
          ],
          "linhas": [
            [
              "Manual",
              "Só lê arquivos; para editar ou rodar comandos, pergunta"
            ],
            [
              "Auto",
              "Lê e edita na pasta direto; no resto, outro modelo confere e bloqueia o arriscado"
            ],
            [
              "Bypass permissions",
              "Quase tudo, sem revisor nenhum"
            ]
          ]
        }
      ],
      [
        "p",
        "Quem instala hoje começa no {{modo-automatico|Auto}}. O revisor dele é outro modelo de IA: o que parece seguro segue, e o arriscado é bloqueado, com um aviso na tela. A documentação deixa claro que esse modo reduz as perguntas, mas não garante segurança."
      ],
      [
        "h3",
        "Se o seu Claude Code está em bypass"
      ],
      [
        "p",
        "Muita gente configura o Claude Code para começar sempre em {{bypass|Bypass permissions}}, para não ser interrompida. A documentação oficial recomenda esse modo só em {{ambiente-isolado-seguranca|ambientes isolados}}, um computador à parte em que um erro não alcança os seus arquivos; a pasta do projeto não é um. Mesmo em bypass, três coisas continuam parando:"
      ],
      [
        "lista",
        [
          "**Regras que você mesmo escreveu**, como \"nunca faça isto\", no arquivo de configurações.",
          "**As perguntas do próprio Claude**, quando ele precisa que você escolha entre opções.",
          "**Apagar um caminho crítico.** A raiz do disco (`C:\\`) e a sua pasta pessoal ficam sempre protegidas, seja qual for o comando de apagar. A pasta de trabalho depende do comando: pelo `Remove-Item` do PowerShell, o normal no Windows, ela é apagada sem pergunta; pelo `rm` do {{bash|Bash}}, outro terminal que ele usa em alguns PCs, ele para."
        ]
      ],
      [
        "p",
        "Repare no que a lista não cobre: apagar um arquivo comum ou uma subpasta do projeto, instalar um programa da internet. Tudo isso acontece sem pergunta. Em bypass, o cuidado vem antes: pedido claro e pasta de teste."
      ],
      [
        "h3",
        "Como você mesmo muda o modo"
      ],
      [
        "p",
        "Quem decide o modo é você. **Só nesta sessão:** no terminal, Shift e Tab juntos giram entre os modos, até você fechar o Claude Code; no app desktop, o seletor fica abaixo da caixa de texto. **Para as próximas sessões:** o modo inicial fica num arquivo de configurações do seu usuário, o {{settings-json|settings.json}}, numa linha chamada `defaultMode`; mudar essa linha muda o começo das próximas sessões, não o da que está aberta."
      ],
      [
        "h3",
        "Quanto custa no plano Max"
      ],
      [
        "p",
        "No plano Max, que custa US$ 100 por mês na página de preços da Anthropic conferida em 02/11/2026, o Claude Code está incluído, sem cobrança por pedido. O que existe são dois {{limite-de-uso|limites de uso}}, divididos com o chat e o app desktop: a janela de 5 horas, que começa na primeira mensagem e se renova cinco horas depois, e o limite semanal, que se renova num horário fixo ligado à sua conta."
      ],
      [
        "p",
        "Um laboratório deste curso gasta uma fatia pequena da janela; o que esgota é uma sessão de horas com muitos arquivos grandes. Para ver quanto já usou, digite {{usage|/usage}} no Claude Code, ou abra Configurações e depois Uso no site do Claude. Quando um limite acaba, a mensagem diz a hora em que ele volta."
      ],
      [
        "h3",
        "Como seguir um laboratório e aprender com ele"
      ],
      [
        "p",
        "Nos laboratórios, cada passo tem uma ação só. O texto com botão Copiar é o que você cola, e \"O que deve acontecer\" é o resultado esperado: compare o sentido, não as palavras, porque as frases do Claude vão variar. Use uma pasta só para o laboratório, fora do OneDrive, como `C:\\Projetos\\estudo`."
      ],
      [
        "p",
        "O Claude Code faz o laboratório inteiro se você deixar, e aí você não aprende nada. Depois de cada um, peça: \"explique em três frases o que você fez e por quê, e depois me faça uma pergunta de múltipla escolha para ver se entendi\". Dizer \"entendi\" é fácil; acertar a pergunta é que mostra se ficou."
      ],
      [
        "h3",
        "As perguntas que você deve estar se fazendo"
      ],
      [
        "lista",
        [
          "**Qual plano eu preciso?** Um pago: Pro, Max ou Ultra. O gratuito não inclui o Claude Code."
        ]
      ],
      [
        "h2",
        "Preveja antes de ver"
      ],
      [
        "prever",
        {
          "pergunta": "O que você acha que acontece quando você cola estes três comandos no terminal, um de cada vez?",
          "codigo": "New-Item -ItemType Directory -Force C:\\Projetos\\estudo\ncd C:\\Projetos\\estudo\nclaude",
          "linguagem": "powershell",
          "resposta": "O primeiro cria a pasta `estudo` dentro de `C:\\Projetos`; o `-Force` faz o comando não reclamar se ela já existir, sem apagar nada. O segundo entra na pasta: o começo da linha muda para `PS C:\\Projetos\\estudo>`. O terceiro abre o Claude Code ali dentro, e tudo o que você pedir sem dizer outro lugar vai para essa pasta. Se você pular o `cd`, o Claude Code abre na sua pasta pessoal, `C:\\Users\\SeuNome`, e os arquivos vão parar lá."
        }
      ],
      [
        "h2",
        "Pare e responda"
      ],
      [
        "pergunta",
        {
          "p": "Você terminou um laboratório e o arquivo ficou pronto. Qual destes pedidos te faz aprender?",
          "o": [
            [
              "\"Faça também o próximo laboratório, do mesmo jeito.\"",
              "Esse pedido ganha tempo, mas você só recebe mais um arquivo pronto. Aprender vem de explicar e ser testado."
            ],
            [
              "\"Explique o que fez e me faça uma pergunta para conferir.\"",
              "Isso. A explicação mostra o porquê, e a pergunta confere se ficou, em vez de um \"entendi\" que não prova nada."
            ],
            [
              "\"Confirme se deu certo; eu digo entendi e sigo.\"",
              "Dizer \"entendi\" não mostra se você entendeu. Peça uma pergunta de múltipla escolha e responda sem olhar."
            ]
          ],
          "c": 1
        }
      ],
      [
        "pergunta",
        {
          "titulo": "Agora duvide",
          "p": "Você perguntou: \"Apertei Shift e Tab até aparecer manual mode on. Isso vale para sempre?\" O Claude respondeu: \"Boa pergunta. O Shift e Tab grava o modo escolhido no seu arquivo de configurações, o settings.json, na linha do modo inicial. Então, a partir de agora, todas as próximas sessões vão começar no Manual, até você apertar Shift e Tab de novo.\" Essa resposta está certa? Se não, o que está errado?",
          "o": [
            [
              "Está correta: o Shift e Tab grava o modo escolhido para as próximas sessões",
              "O Shift e Tab muda só a sessão aberta. Ao fechar e abrir de novo, volta o modo inicial guardado no settings.json."
            ],
            [
              "O erro é outro: o Shift e Tab não existe no terminal, só no app desktop",
              "É o contrário: o Shift e Tab é do terminal. No app desktop, o modo se escolhe no seletor abaixo da caixa de texto."
            ],
            [
              "Só vale nesta sessão; as próximas seguem o defaultMode do settings.json",
              "Isso. O Shift e Tab troca o modo da sessão aberta; o começo das próximas sessões vem do settings.json do usuário."
            ]
          ],
          "c": 2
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
            "\"O plano é fixo, então posso usar à vontade.\"",
            "Não há cobrança por pedido, mas há a janela de 5 horas e o limite semanal, divididos entre o chat, o Claude Code e o app desktop. Veja o uso com /usage."
          ],
          [
            "\"No Auto, ele nunca faz nada arriscado.\"",
            "O revisor do Auto é outro modelo de IA: reduz o risco, mas a documentação avisa que não garante segurança. Pedido claro e pasta de teste continuam valendo."
          ],
          [
            "\"Em bypass, ele ainda pergunta antes de apagar meus arquivos.\"",
            "Só a raiz do disco e a pasta pessoal ficam sempre protegidas. Pelo PowerShell, o normal no Windows, até a pasta de trabalho inteira é apagada sem pergunta; um arquivo comum ou uma subpasta do projeto, sempre."
          ],
          [
            "\"Abri o terminal, digitei claude e ele vai salvar onde eu quiser.\"",
            "Ele salva na pasta em que foi aberto, a não ser que você diga outro lugar. Entre na pasta com cd antes de digitar claude."
          ],
          [
            "\"Pela aba Code do celular, ele mexe nas pastas do meu PC.\"",
            "As sessões na nuvem rodam num computador da Anthropic e não enxergam o seu PC. Só o Remote Control, com o PC ligado e o Claude Code aberto, trabalha nos arquivos do PC."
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
          "p": "O que ainda para, ou é negado, quando o Claude Code está em bypass?",
          "r": [
            "As regras que você mesmo escreveu.",
            "As perguntas que o próprio Claude faz a você.",
            "Apagar a raiz do disco ou a pasta pessoal; a pasta de trabalho só para com o rm do Bash, não com o Remove-Item do PowerShell."
          ]
        }
      ],
      [
        "lembrar",
        {
          "p": "Quais são os dois limites do plano, e onde você vê quanto já usou?",
          "r": [
            "A janela de 5 horas, que começa na primeira mensagem.",
            "O limite semanal, que se renova num horário fixo da sua conta.",
            "No Claude Code, com /usage; no site do Claude, em Configurações e depois Uso."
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
          "titulo": "Seu primeiro arquivo com o Claude Code",
          "lugar": "No PC, com o Claude Code",
          "tempo": "15 minutos, mais 5 se precisar instalar o Claude Code",
          "antes": "Você vai conferir se o Claude Code está instalado (e instalar, se não estiver), criar uma pasta de estudo, abrir o Claude Code dentro dela, pedir um arquivo de texto e achar esse arquivo no Explorador de Arquivos. Precisa de um plano pago do Claude (Pro, Max ou Ultra): o gratuito não inclui o Claude Code. Os passos que começam com \"Só\" são para quem ainda não instalou ou nunca abriu o Claude Code neste PC; quem já usa pula esses passos. Pelo app: no app desktop do Claude, crie antes a pasta `C:\\Projetos\\estudo` pelo Explorador; depois, na aba Code, escolha o ambiente Local, clique em Open folder, escolha essa pasta e faça o pedido do passo 12; do passo 13 ao 16, é igual. Pelo celular, este laboratório não dá: a sessão na nuvem não enxerga as pastas do seu PC. Os comandos dos passos 2, 6 e 7 foram rodados no PowerShell 5.1 para escrever esta aula; a instalação, a conversa com o Claude Code e os cliques no Explorador não foram testados de ponta a ponta, e as frases do Claude no seu PC vão variar.",
          "passos": [
            {
              "faz": "Abra o terminal: aperte as teclas Windows e X juntas e escolha Terminal. Em alguns PCs, a opção se chama Windows PowerShell.",
              "espera": "Abre uma janela com uma linha parecida com PS C:\\Users\\SeuNome> e um cursor piscando. O PS no começo diz que é o PowerShell."
            },
            {
              "faz": "Confira se o Claude Code já está instalado: cole este comando e aperte Enter.",
              "cola": "claude --version",
              "saida": "2.1.314 (Claude Code)",
              "espera": "Se aparecer um número de versão seguido de (Claude Code), ele está instalado: o seu número pode ser outro, e você pula para o passo 6. Se aparecer uma mensagem em vermelho dizendo que o termo 'claude' não é reconhecido, ele não está instalado: siga os passos 3 a 5."
            },
            {
              "faz": "Só se o passo 2 não mostrou a versão: cole o comando oficial de instalação e aperte Enter. Ele baixa o instalador do endereço da Anthropic, claude.ai, e o roda; não precisa abrir o terminal como administrador.",
              "cola": "irm https://claude.ai/install.ps1 | iex",
              "espera": "Durante o download, nada aparece por um tempo: espere. Quando a instalação termina, a linha que começa com PS volta. Se, antes dela, aparecer `Setup notes:` com uma frase terminada em `is not in your PATH`, a pasta do Claude Code ainda não está no {{path|PATH}}, a lista de pastas onde o Windows procura programas, e o instalador não a acrescenta sozinho: o conserto está em \"Se der errado\", no fim. Este passo não foi testado para esta aula, porque o PC do teste já tinha o Claude Code."
            },
            {
              "faz": "Só se instalou no passo 3: feche o terminal e abra outro, como no passo 1.",
              "espera": "Uma janela nova, com PS C:\\Users\\SeuNome>. Cada terminal lê o PATH ao abrir; por isso, só uma janela aberta depois da instalação enxerga o que mudou."
            },
            {
              "faz": "Só se instalou: confira de novo, colando o mesmo comando do passo 2.",
              "cola": "claude --version",
              "espera": "Agora aparece o número da versão, seguido de (Claude Code). Se ainda disser que não reconhece o termo, veja \"Se der errado\", no fim."
            },
            {
              "faz": "Cole este comando e aperte Enter. Ele cria a pasta C:\\Projetos\\estudo; se ela já existir, não apaga nada.",
              "cola": "New-Item -ItemType Directory -Force C:\\Projetos\\estudo",
              "saida": "    Directory: C:\\Projetos\n\n\nMode                 LastWriteTime         Length Name\n----                 -------------         ------ ----\nd-----         02-Nov-26   4:44 AM                estudo",
              "espera": "Uma tabelinha com a letra d (de diretório, outro nome para pasta) e o nome estudo. A data e a hora serão as suas, no formato do seu Windows."
            },
            {
              "faz": "Cole este comando e aperte Enter:",
              "cola": "cd C:\\Projetos\\estudo",
              "espera": "Nada é impresso, mas o começo da linha muda para PS C:\\Projetos\\estudo>: agora o terminal está dentro da pasta."
            },
            {
              "faz": "Digite claude e aperte Enter.",
              "cola": "claude",
              "espera": "O Claude Code abre dentro do terminal. Se é a primeira vez dele neste PC, aparece uma tela para escolher o tema de cores: siga os passos 9 e 10. Se ele já foi usado neste PC, vá direto ao passo 11."
            },
            {
              "faz": "Só na primeira vez no PC: escolha um tema de cores com as setas e aperte Enter.",
              "espera": "Qualquer tema serve. Em seguida, aparece a tela que pergunta a forma de entrar."
            },
            {
              "faz": "Só na primeira vez no PC: escolha a conta do Claude com assinatura (Pro, Max ou Ultra), e não a conta do Console, que cobra por uso, e aperte Enter.",
              "espera": "O navegador abre na página de login. Depois que você entra com a sua conta, o terminal volta sozinho para o Claude Code."
            },
            {
              "faz": "Se aparecer a pergunta de confiança da pasta, confirme com Enter.",
              "espera": "A pergunta só aparece na primeira vez em cada pasta, e esta pasta é sua e está vazia, então pode confiar. Depois, acima da caixa de texto, aparecem a versão, o modelo e a pasta C:\\Projetos\\estudo, e o Claude Code espera o seu pedido."
            },
            {
              "faz": "Cole este pedido e aperte Enter. Se ele pedir permissão para criar o arquivo, aceite.",
              "cola": "Crie nesta pasta um arquivo chamado ola.txt com a frase: Meu primeiro arquivo feito pelo Claude Code. No fim, me diga o caminho completo do arquivo.",
              "espera": "Ele cria o arquivo e responde com o caminho C:\\Projetos\\estudo\\ola.txt. Olhe a linha de baixo da tela: ela diz em que modo ele está, como auto mode on ou bypass permissions on."
            },
            {
              "faz": "Sem fechar o terminal, abra o Explorador de Arquivos com as teclas Windows e E.",
              "espera": "Abre a janela de pastas do Windows."
            },
            {
              "faz": "Clique num espaço vazio da barra de endereço, no alto da janela, cole o caminho abaixo e aperte Enter.",
              "cola": "C:\\Projetos\\estudo",
              "espera": "Aparece a pasta estudo com um arquivo só, chamado ola. Se aparecer ola.txt, as {{extensao|extensões}} já estão ligadas no seu Windows; se não, a aula 0.1 mostra como ligar."
            },
            {
              "faz": "Dê dois cliques no arquivo ola.",
              "espera": "O Bloco de Notas abre com a frase que você pediu."
            },
            {
              "faz": "Feche o Bloco de Notas.",
              "espera": "A janela do Bloco de Notas some, e o terminal com o Claude Code continua aberto."
            },
            {
              "faz": "No terminal, cole o comando abaixo e aperte Enter.",
              "cola": "/exit",
              "espera": "O Claude Code fecha e a linha PS C:\\Projetos\\estudo> volta. Para continuar outro dia: abra o terminal, entre na pasta com cd e digite claude de novo."
            }
          ],
          "errado": "se aparecer `The term 'claude' is not recognized as the name of a cmdlet` mesmo depois dos passos 3 a 5, a pasta em que o Claude Code ficou, `C:\\Users\\SeuNome\\.local\\bin`, não está no PATH, e reiniciar o PC não resolve. O conserto da documentação oficial é colar no PowerShell estas duas linhas, uma de cada vez, apertando Enter depois de cada uma: `$currentPath = [Environment]::GetEnvironmentVariable('PATH', 'User')` e `[Environment]::SetEnvironmentVariable('PATH', \"$currentPath;$env:USERPROFILE\\.local\\bin\", 'User')`. A primeira lê a lista de pastas do seu usuário; a segunda grava a mesma lista com essa pasta no fim, sem tirar nada. Depois, feche o terminal, abra outro e repita o passo 2. Enquanto isso, o caminho pelo app desktop, descrito no começo, funciona sem terminal. Se o passo 3 mostrar um erro em vermelho, confira se você está no PowerShell (a linha começa com PS) e se o PC está na internet. Se o pedido do passo 12 criar o arquivo em outro lugar, confira a pasta mostrada no alto da tela do Claude Code; se não for C:\\Projetos\\estudo, saia com /exit e repita os passos 7 e 8. Se o Claude disser que um limite acabou, a mensagem diz a hora em que ele volta. Se você apertou Esc sem querer, ele só parou o que fazia: peça de novo.",
          "naoTestado": "A instalação (passos 3 a 5) não foi rodada: o PC do teste já tinha o Claude Code, e instalar de novo mexeria na instalação dele. O conserto do PATH de \"Se der errado\" não foi aplicado, porque mudaria o PATH do PC do teste: só foi conferido a seco, gravando o resultado numa variável que some ao fechar o terminal, que terminou em C:\\Users\\SeuNome\\.local\\bin. Ele é o da página oficial de solução de problemas de instalação, citada nas Fontes. A conversa com o Claude Code (passos 8 a 12 e 17) e os cliques no Explorador e no Bloco de Notas (passos 13 a 16) também não foram rodados antes de publicar: exigem o Claude Code interativo, com login, e a tela do Windows. Os comandos dos passos 2, 6 e 7 foram rodados de verdade no PowerShell 5.1 (o passo 2 em 08/11/2026, com a versão 2.1.314), e a mensagem de \"Se der errado\" foi reproduzida com o Claude Code fora do caminho do Windows."
        }
      ],
      [
        "aprofundamento",
        {
          "tempo": 11,
          "blocos": [
            [
              "h3",
              "O agente por dentro"
            ],
            [
              "p",
              "Uma tarefa maior vira vários passos do mesmo tipo: ler arquivos, criar outros, rodar um comando, ler o resultado, corrigir. A cada passo, o programa no seu PC executa a ferramenta e manda o resultado ao modelo, que decide o próximo. É por isso que o texto da conversa e o conteúdo de tudo o que ele lê viajam até a Anthropic, e por isso ele não funciona sem internet."
            ],
            [
              "p",
              "Quando não usar: para uma pergunta que não envolve arquivo nenhum, como \"o que é amortização?\", o chat do Claude resolve igual e é mais simples. E, para pastas com documentos sensíveis de terceiros, pense antes: o que ele lê sai do seu PC."
            ],
            [
              "h3",
              "O terminal e o app, em detalhe"
            ],
            [
              "p",
              "Na linha `PS C:\\Users\\SeuNome>`, o PS diz que é o PowerShell, e o resto é a pasta. Depois do login, o Claude Code mostra acima da caixa de texto a {{versao|versão}}, o modelo e a pasta. A pergunta de confiança aparece na primeira vez em cada pasta, para você confirmar que conhece os arquivos dela; na pasta pessoal, essa confirmação não fica gravada e volta toda vez."
            ],
            [
              "p",
              "As sessões na nuvem, pelo celular, trabalham num projeto guardado no {{github|GitHub}}, e não nas pastas do PC. O app desktop já traz o Claude Code dentro. Os laboratórios deste curso são escritos para o terminal, e quase todos dizem também o caminho \"Pelo app\" quando ele existe. O Remote Control começa com `/remote-control`, digitado dentro do Claude Code no PC. Quando não usar cada um: o terminal pede que você saiba em que pasta está, e o app evita isso; o celular serve para acompanhar e dar ordens curtas, não para os laboratórios com Explorador e Excel."
            ],
            [
              "h3",
              "A caixa de permissão e os outros modos"
            ],
            [
              "p",
              "Na caixa de permissão, você escolhe com as setas e Enter. Se escolher não, pode dizer o que prefere, e ele muda o plano. Fora do curso, a leitura vem antes do Enter."
            ],
            [
              "p",
              "Além do Manual, do Auto e do Bypass, o Shift e Tab passa por mais dois modos. O **Accept edits** (editar automaticamente) lê, edita arquivos e roda comandos simples de pasta, como criar, mover e apagar dentro da pasta, sem perguntar. O **Plan** lê e monta um plano, sem editar nada. E há um sexto, o **Don't ask** (`dontAsk`), que só faz o que você já liberou com regras e nega todo o resto, sem perguntar. Ele não aparece no Shift e Tab; só abre com `claude --permission-mode dontAsk`, e serve para tarefas automáticas, em que ninguém está olhando a tela."
            ],
            [
              "h3",
              "O arquivo de configurações"
            ],
            [
              "p",
              "O modo inicial fica em `C:\\Users\\SeuNome\\.claude\\settings.json`, numa linha como `\"defaultMode\": \"bypassPermissions\"`, dentro de `\"permissions\"`. Os valores de cada modo são: `default` (Manual), `acceptEdits` (Accept edits), `plan`, `auto` e `bypassPermissions`. O Auto e o Bypass só valem nesse arquivo do usuário: colocados no arquivo de configurações de um projeto, não entram em vigor no terminal. Para mudar só a próxima abertura, sem mexer no arquivo, digite `claude --permission-mode auto` (ou `default`) em vez de `claude`."
            ],
            [
              "p",
              "Dois detalhes do Shift e Tab: o Bypass só aparece no giro se a sessão começou com ele liberado, e, do app do celular, não dá para escolher o Bypass. As regras de negação e de perguntar que continuam valendo em bypass também ficam no arquivo de configurações: a de negação bloqueia a ação em todos os modos, e a de perguntar continua perguntando."
            ],
            [
              "h3",
              "O que o Auto faz quando bloqueia"
            ],
            [
              "p",
              "O Claude recebe o motivo do bloqueio e tenta outro caminho, e a ação bloqueada fica listada em `/permissions`, na aba Recently blocked (bloqueadas há pouco), onde você pode aprová-la para ele tentar de novo. Se o revisor bloquear 3 vezes seguidas, ou 20 na sessão, o Auto pausa e o Claude Code volta a perguntar; aprovar o que ele pediu retoma o Auto. E não é só o revisor: no Auto, a primeira leitura de um arquivo fora da pasta de trabalho também pede a sua confirmação."
            ],
            [
              "h3",
              "Por que o bypass pede um ambiente isolado"
            ],
            [
              "p",
              "Em bypass, o Claude Code cria, muda e apaga arquivos comuns, instala {{biblioteca|bibliotecas}} e roda {{script|scripts}} sem parar. Um ambiente isolado é um computador à parte, como uma máquina virtual (um computador simulado, que roda como um programa dentro do seu) ou um contêiner (uma caixa fechada em que um programa roda separado do resto do sistema), de preferência sem acesso à internet. A documentação também avisa que o bypass não protege contra {{prompt-injection|ordens escondidas}} em páginas ou arquivos que o Claude lê."
            ],
            [
              "p",
              "Há ainda os **caminhos protegidos**, pastas e arquivos que controlam o próprio ambiente, como `.git`, `.vscode`, `.claude`, `.gitconfig` e `.mcp.json`. Nos modos Manual e Accept edits, gravar neles sempre pergunta; no Auto, passa pelo revisor; no Bypass, é permitido. É mais uma razão de a documentação reservar o Bypass para ambientes isolados. A aula 7.3 aprofunda os modos, e a 11.9 trata de permissões com segurança."
            ],
            [
              "h3",
              "Apagar em detalhe: o Remove-Item e o rm"
            ],
            [
              "p",
              "No Windows, o normal é o Claude Code rodar comandos pelo PowerShell, e lá o `rm` digitado é só outro nome do `Remove-Item` (o `rm` vem de *remove*, remover). O `Remove-Item` tem regras próprias: além da raiz de um disco e da pasta pessoal, ele é negado em qualquer modo, sem nem perguntar, com um curinga que esvazia uma pasta inteira (um `*` sozinho, ou um caminho terminado em `\\*`). Um curinga que só pega parte dos arquivos, como `*.tmp`, não entra nessa regra. Apagar a pasta de trabalho inteira, com a opção `-Recurse` (que apaga também tudo o que está dentro), pergunta nos modos que perguntam, passa pelo revisor no Auto e é negado no Don't ask; o bypass pula essa verificação."
            ],
            [
              "p",
              "Já o `rm` do Bash para nos três caminhos críticos (a raiz, a pasta pessoal e a pasta de trabalho): no terminal, aparece uma pergunta com dois minutos para responder, e, se ninguém responder, ele nega; no app desktop, ele nega na hora. A lista de caminhos críticos inclui também as pastas acima da pasta de trabalho. Existe uma {{variavel|variável de ambiente}} que tira até essa pergunta no bypass; o próprio nome dela diz \"ainda mais perigosamente\", e este curso não a usa. E um cuidado a mais: no terminal, com o bypass disponível, o modo Plan não trava edições; vira só uma instrução para planejar, e uma edição tentada no meio do plano acontece sem perguntar."
            ],
            [
              "h3",
              "Versões e nomes que mudaram"
            ],
            [
              "p",
              "O Auto é o modo inicial no terminal e no {{vs-code|VS Code}} desde a versão 2.1.283, segundo a página de modos de permissão. As duas fontes oficiais não batem aqui: no changelog, a 2.1.283 só muda o começo para quem usa outro provedor ou desligou a telemetria, e a mudança para todos os planos e provedores aparece na 2.1.284. A recusa imediata do `rm` em caminho crítico vale no app desktop e no painel do VS Code desde a 2.1.309, de 22/10/2026. E a mensagem \"5-hour limit\" substituiu \"session limit\" na 2.1.312, de 27/10/2026; algumas páginas ainda usam o nome antigo."
            ],
            [
              "h3",
              "Quando o limite acaba"
            ],
            [
              "p",
              "A mensagem de limite traz a hora em que ele volta, e as saídas são três: esperar, mudar de plano ou ligar os {{uso-extra|créditos de uso}}, que são cobrados à parte. Ligar ou não é decisão sua; o curso nunca liga."
            ],
            [
              "h3",
              "Limites: o que pesa e o que não paga"
            ],
            [
              "p",
              "O que pesa no uso é o tamanho e a complexidade da conversa, o modelo escolhido, o nível de esforço e as ferramentas usadas. Vários agentes trabalhando ao mesmo tempo também esgotam a janela depressa. No Max, a página de preços promete 5 vezes o uso do plano Pro a cada janela de 5 horas, e o Fable, o modelo mais caro, pode usar no máximo metade do limite semanal. Um artigo da central de ajuda cita o comando `/status` para ver o uso, enquanto a documentação do Claude Code cita o `/usage`, que é o que este curso usa."
            ],
            [
              "p",
              "E atenção: os US$ 100 mensais em créditos de {{api|API}} que vêm com o Max não pagam o Claude Code; servem para programas que você mesmo constrói, como no módulo 10."
            ],
            [
              "h3",
              "O estilo Learning"
            ],
            [
              "p",
              "Existe um jeito de deixar o hábito de aprender ligado. O Claude Code tem {{estilo-de-saida|estilos de saída}}, que mudam o jeito de ele responder durante a sessão inteira, e um deles se chama Learning (aprendizado). Nele, o Claude explica as escolhas em blocos curtos marcados como Insight e, quando chega a uma parte com uma decisão de verdade, deixa um pedaço pequeno para você fazer e espera. Para ligar, digite `/output-style learning`; para voltar, `/output-style default`. A escolha fica guardada para aquela pasta. Esse estilo foi pensado para quem escreve {{codigo|código}}; nos primeiros módulos, o pedido de explicar e perguntar basta. A aula 6.7 trata do assunto a fundo."
            ],
            [
              "h3",
              "Mais sobre os laboratórios"
            ],
            [
              "p",
              "Todo laboratório tem o mesmo formato: no alto, o título, onde fazer (no PC com o Claude Code, no navegador ou no celular) e quanto tempo leva; depois, um parágrafo diz o que vai acontecer, o que você precisa ter e se há um caminho pelo app; então vêm os passos, cada um com uma caixinha para marcar, que o site guarda no aparelho. Os passos dizem \"se ele pedir permissão, aceite\" porque o pedido foi pensado para isso e roda numa pasta de teste."
            ],
            [
              "p",
              "Dentro de um passo, o bloco \"O que aparece\" é uma saída real, copiada de um teste feito para a aula, e não tem botão de copiar de propósito: é para comparar, não para colar. No fim, \"Se der errado\" traz as falhas mais comuns e o que fazer em cada uma. As saídas de comandos, como as do PowerShell, saem quase iguais no seu PC; as do Claude, não. Pasta {{sincronizar|sincronizada}} com a nuvem e pasta com arquivos importantes não são lugar de teste. Quando algo não pôde ser testado antes de publicar, porque exigia login, uma conta ou a conversa ao vivo com o Claude Code, o laboratório diz \"não testado\" e explica o motivo. E há os {{quebrado|laboratórios quebrados}}, que já vêm com um erro: a ideia é você achar a causa, com a dica, antes de tocar em \"Ver a causa\"."
            ],
            [
              "h3",
              "Como o site funciona"
            ],
            [
              "p",
              "Cada aula tem vídeo e texto. O vídeo ajuda a pegar a ideia; o texto tem a matéria, e quem só lê aprende tudo. Nas aulas com vídeo curto ou conversa, o vídeo fica no topo; nas aulas de texto, um vídeo de um minuto, \"Relembre em 1 minuto\", aparece no fim. Os termos técnicos têm uma nota: na margem, no PC, e ao toque, no celular. Todos estão também no Glossário: no PC, ele fica na barra de cima; no celular, ache o termo pelo botão Buscar, na barra de baixo."
            ],
            [
              "p",
              "Os exercícios são só de tocar: assinalar, ordenar ou revelar a resposta. As perguntas de \"Pare e responda\" e de \"Tente lembrar\" voltam depois, na Revisão de hoje, em intervalos que crescem conforme você acerta: 1, 3, 7, 14 e 30 dias. Lembrar sem olhar fixa mais do que reler. Se você já sabe o assunto de uma aula, o botão \"Já sei, pular\" faz duas perguntas, com uma tentativa só em cada; acertando as duas, a aula conta como concluída."
            ],
            [
              "p",
              "O mapa não tranca nada: qualquer fase e qualquer aula abrem quando você quiser, e as opcionais ficam em ilhas à parte. O Tutor, no painel lateral, responde com base na aula aberta; sem código de convite, ele usa respostas prontas. O progresso fica salvo em cada aparelho, separadamente: o que você marca no celular não aparece no PC."
            ],
            [
              "h3",
              "Mais perguntas de quem está começando"
            ],
            [
              "lista",
              [
                "**Preciso instalar?** Uma vez, e o laboratório desta aula faz isso, só se o seu PC ainda não tiver o Claude Code. O comando oficial, `irm https://claude.ai/install.ps1 | iex`, tem duas partes: o `irm` baixa o instalador do endereço oficial da Anthropic, e o `iex` roda o que foi baixado. Rodar um comando assim só é seguro porque o endereço é o oficial; a aula 0.2 mostra por que desconfiar de programa que chega por um site qualquer. Quem prefere não usar terminal instala o app desktop e usa a aba Code.",
                "**E as contas de empresa e do Console?** Também incluem o Claude Code; o Console cobra por uso, e por isso o laboratório pede a conta com assinatura no login.",
                "**Custa a mais?** Não, dentro do plano. Só há cobrança extra se você ligar os créditos de uso.",
                "**E se eu errar o pedido?** Aperte Esc para interromper e explique de novo. O Claude Code guarda {{checkpoint|checkpoints}} dos arquivos que ele mesmo edita, e o {{rewind|/rewind}} volta a um deles; isso não substitui uma cópia de verdade, e a aula 3.1 mostra o {{git|Git}}.",
                "**Ele pode apagar meus arquivos?** Pode, se o pedido levar a isso, principalmente em bypass. Por isso os laboratórios usam uma pasta de teste.",
                "**Posso usar só o celular?** Para acompanhar e conversar, sim; para os laboratórios com arquivos do PC, só com o Remote Control e o PC ligado."
              ]
            ]
          ]
        }
      ],
      [
        "fontes",
        [
          [
            "Modos de permissão (o que o Auto bloqueia, o que nenhum modo aprova sozinho, o rm em caminho crítico, o Remove-Item e o Shift+Tab), Claude Code",
            "https://code.claude.com/docs/pt/permission-modes",
            "oficial",
            "08/11/2026",
            "pt"
          ],
          [
            "Referência de ferramentas (a ferramenta PowerShell vem ligada no Windows e é tratada como o shell principal), Claude Code",
            "https://code.claude.com/docs/pt/tools-reference",
            "oficial",
            "08/11/2026",
            "pt"
          ],
          [
            "Solucionar problemas de instalação (Verifique seu PATH: o instalador avisa em Setup notes e não altera o PATH), Claude Code",
            "https://code.claude.com/docs/pt/troubleshoot-install",
            "oficial",
            "08/11/2026",
            "pt"
          ],
          [
            "Guia de terminal para novos usuários, Claude Code",
            "https://code.claude.com/docs/pt/terminal-guide",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Início rápido (comandos essenciais e Shift+Tab), Claude Code",
            "https://code.claude.com/docs/pt/quickstart",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Comece com o aplicativo de desktop, Claude Code",
            "https://code.claude.com/docs/pt/desktop-quickstart",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Claude Code no celular (nuvem, Remote Control e modos no app), Claude Code",
            "https://code.claude.com/docs/pt/mobile",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Segurança (verificação de confiança da pasta), Claude Code",
            "https://code.claude.com/docs/pt/security",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Gerencie custos (o comando /usage), Claude Code",
            "https://code.claude.com/docs/pt/costs",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Como funcionam os limites de uso e comprimento?, central de ajuda do Claude",
            "https://support.claude.com/pt/articles/11647753-como-funcionam-os-limites-de-uso-e-comprimento",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Use Claude Code com seus planos Pro, Max ou Ultra, central de ajuda do Claude",
            "https://support.claude.com/pt/articles/11145838-use-claude-code-com-seus-planos-pro-max-ou-ultra",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Planos e preços do Claude (Max: US$ 100 por mês, 5 vezes o uso do Pro)",
            "https://claude.com/pricing",
            "oficial",
            "02/11/2026"
          ],
          [
            "Estilos de saída (o estilo Learning e o comando /output-style), Claude Code",
            "https://code.claude.com/docs/pt/output-styles",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Configuração avançada (instalação no Windows, claude --version e planos que incluem o Claude Code), Claude Code",
            "https://code.claude.com/docs/pt/setup",
            "oficial",
            "08/11/2026",
            "pt"
          ],
          [
            "Changelog do Claude Code (versões 2.1.283, 2.1.284, 2.1.309 e 2.1.312; sem versão em português: o endereço /docs/pt/changelog leva ao GitHub, em inglês)",
            "https://code.claude.com/docs/en/changelog",
            "oficial",
            "08/11/2026"
          ]
        ]
      ]
    ],
    "fixar": {
      "p": "Qual frase resume melhor esta aula?",
      "o": [
        [
          "O Claude Code é o chat do Claude dentro do terminal: ele escreve e você copia",
          "O Claude Code age no seu PC: cria e muda arquivos e roda comandos na pasta em que foi aberto. Quem só escreve texto é o chat."
        ],
        [
          "Ele age na pasta em que abre, e o modo diz o que ele faz sem perguntar",
          "Isso. Pasta certa, modo conhecido e laboratório lido do começo ao fim: é o mínimo para todas as aulas."
        ],
        [
          "No plano Max não há limite, e o bypass sempre pergunta antes de apagar algo",
          "Há a janela de 5 horas e o limite semanal. E o bypass só barra apagar alguns caminhos críticos, como a raiz do disco e a pasta pessoal."
        ]
      ],
      "c": 1
    },
    "prova": [
      {
        "p": "Você abriu o terminal, não usou cd e digitou claude. Onde ele cria um arquivo, se você não disser o lugar?",
        "o": [
          [
            "Na sua pasta pessoal, C:\\Users\\SeuNome",
            "Isso. O terminal abre na pasta pessoal, e o Claude Code trabalha a partir da pasta em que foi aberto."
          ],
          [
            "Na pasta Downloads, onde fica tudo novo",
            "Downloads é para o que vem do navegador. O Claude Code usa a pasta em que foi aberto, e sem cd é a pasta pessoal."
          ],
          [
            "Na pasta onde o Claude Code foi instalado",
            "A pasta de instalação guarda o programa, não o seu trabalho. Ele cria na pasta em que foi aberto."
          ]
        ],
        "c": 0
      },
      {
        "p": "A linha de baixo do terminal mostra auto mode on. O que isso quer dizer?",
        "o": [
          [
            "Ele pergunta antes de criar ou mudar cada arquivo",
            "Quem pergunta antes de cada edição é o Manual. No Auto, as edições na pasta entram direto, e um revisor barra o que parece arriscado."
          ],
          [
            "Ele faz tudo sem perguntar, igual ao bypass",
            "No bypass, não há revisor nenhum. No Auto, outro modelo confere as ações e bloqueia as arriscadas, com um aviso para você."
          ],
          [
            "Um revisor confere as ações e barra o arriscado",
            "Isso. É o modo inicial de quem instala hoje: menos perguntas, mas a documentação avisa que não garante segurança."
          ]
        ],
        "c": 2
      }
    ],
    "tutor": [
      [
        "Como sei em que modo estou?",
        "Olhe a linha de baixo do terminal: ela mostra o modo, como auto mode on ou bypass permissions on. No app desktop, o modo aparece no seletor abaixo da caixa de texto. Para mudar só nesta sessão, use Shift e Tab no terminal."
      ],
      [
        "O bypass é perigoso?",
        "É o modo com menos freios: ele faz quase tudo sem perguntar, inclusive apagar arquivos comuns e instalar programas. A documentação recomenda usá-lo só em ambientes isolados. Ainda param as regras que você escreveu, as perguntas do próprio Claude e apagar a raiz do disco ou a pasta pessoal. A pasta de trabalho só é protegida contra o rm do Bash: pelo PowerShell, o normal no Windows, ela pode ser apagada sem pergunta. Quem decide se continua nele é você."
      ],
      [
        "Bati o limite. E agora?",
        "A mensagem diz a hora em que o limite volta. Você pode esperar, mudar de plano ou ligar os créditos de uso, que são cobrados à parte; essa decisão é sua."
      ]
    ]
  },
  "0-1": {
    "tempo": 32,
    "peso": "simples",
    "video": "a0-1",
    "videoTipo": "curto",
    "opcional": false,
    "abertura": "Você já perguntou \"onde foi parar o {{arquivo}}?\" depois de baixar algo ou de pedir ao {{claude-code}}, e acabou abrindo {{pasta}} por pasta até achar. Esta aula ensina a ler um {{caminho}}, o endereço completo de um arquivo, como `C:\\Users\\SeuNome\\Downloads`, para nunca mais procurar no escuro.",
    "blocos": [
      [
        "h2",
        "Para que serve"
      ],
      [
        "p",
        "Quase toda resposta do Claude Code que mexe em arquivo termina com um caminho: \"criei C:\\Projetos\\estudo\\resumo.md\". As {{mensagem-de-erro|mensagens de erro}} também mostram o caminho em que um {{programa}} procurou um arquivo. Quem lê caminhos acha qualquer arquivo em segundos e percebe na hora quando o Claude salvou no lugar errado."
      ],
      [
        "p",
        "E o nome, a última parte do caminho, decide se o arquivo funciona num {{site}}. De quebra, esta aula liga uma opção que o Windows deixa desligada: mostrar a {{extensao}} dos arquivos."
      ],
      [
        "h2",
        "A explicação com analogia"
      ],
      [
        "p",
        "Um caminho é um endereço de correspondência escrito do maior para o menor: país, cidade, bairro, rua, número. `C:\\Users\\SeuNome\\Downloads\\fatura.pdf` se lê assim: no {{disco}} C, na pasta Users, na pasta SeuNome, na pasta Downloads, o arquivo fatura.pdf. A barra invertida, `\\`, faz o papel da vírgula que separa uma parte do endereço da outra."
      ],
      [
        "quebra",
        "Uma casa costuma ter um endereço só e ficar no mesmo lugar. No computador, o mesmo nome de arquivo pode existir em mil pastas, e só o caminho inteiro diz qual é qual. E arrastar uma pasta muda, num segundo, o endereço de tudo o que está nela: quem guardou o antigo, como um atalho ou um programa, deixa de achar o arquivo."
      ],
      [
        "h2",
        "Como funciona"
      ],
      [
        "h3",
        "Arquivo e pasta"
      ],
      [
        "p",
        "Um arquivo é um conteúdo guardado no disco com um nome, como `lista.txt`: o nome `lista` e, depois do último ponto, a extensão `txt`, que diz o tipo de conteúdo e é o assunto da aula 0.2. Uma pasta guarda arquivos e outras pastas, que guardam outras: olhando de cima, é uma árvore de cabeça para baixo, com a raiz do disco, `C:\\`, no alto. A sua fica em `C:\\Users\\SeuNome`, a {{pasta-pessoal|pasta pessoal}}; `C:\\Windows` e `C:\\Program Files` são do sistema e dos programas, e não se mexe nelas."
      ],
      [
        "p",
        "Um detalhe que engana: no {{explorador}} em português, `Users` aparece como Usuários, e `Documents` como Documentos. É só o nome mostrado na tela; no caminho, vale o inglês. E, em muitos PCs com Windows 11, o OneDrive faz cópia da Área de Trabalho e dos Documentos: aí o caminho real ganha OneDrive no meio, como `C:\\Users\\SeuNome\\OneDrive\\Desktop`, a pasta fica {{sincronizar|sincronizada}}, e tudo o que você salva ali sobe para a {{nuvem}} sozinho. Por isso os laboratórios usam uma pasta fora do OneDrive."
      ],
      [
        "h3",
        "Caminho: o endereço completo"
      ],
      [
        "p",
        "Um caminho completo começa pela letra do disco (`C:`) e desce, pasta por pasta, até o arquivo. Para o essencial, leia da direita para a esquerda: `C:\\Projetos\\estudo\\relatorio.html` é o arquivo `relatorio.html`, na pasta `estudo`, dentro de `Projetos`, no disco C."
      ],
      [
        "p",
        "Há também o caminho relativo, que parte da pasta em que você está. Se o {{terminal}} está em `C:\\Projetos\\estudo`, escrever só `lista.txt` quer dizer `C:\\Projetos\\estudo\\lista.txt`. É por isso que o Claude Code cria os arquivos na pasta em que foi aberto: sem caminho completo no pedido, o ponto de partida é essa pasta."
      ],
      [
        "p",
        "Duas regras do Windows evitam sustos: ele não diferencia maiúsculas de minúsculas (`LISTA.TXT` e `lista.txt` são o mesmo arquivo), e a barra dele é a invertida; a normal, `/`, é a dos endereços da {{internet}}. O {{powershell|PowerShell}} aceita as duas, mas nem todo programa aceita."
      ],
      [
        "p",
        "E o espaço no nome? No PC funciona, mas no terminal o espaço separa uma informação da outra. Sem aspas, `cd C:\\Meus Projetos` falha: o PowerShell entende `C:\\Meus` como a pasta e reclama que não achou onde encaixar a informação `Projetos`. Saída real:"
      ],
      [
        "saida",
        "Set-Location : A positional parameter cannot be found that accepts argument 'Projetos'.\nAt line:1 char:1\n+ cd C:\\Meus Projetos\n+ ~~~~~~~~~~~~~~~~~~~\n    + CategoryInfo          : InvalidArgument: (:) [Set-Location], ParameterBindingException\n    + FullyQualifiedErrorId : PositionalParameterNotFound,Microsoft.PowerShell.Commands.SetLocationCommand"
      ],
      [
        "p",
        "Com aspas, `cd \"C:\\Meus Projetos\"`, funciona."
      ],
      [
        "h3",
        "O Explorador de Arquivos"
      ],
      [
        "p",
        "O Explorador abre com as teclas Windows e E. Clique num espaço vazio da barra de endereço, no alto, e ela mostra o caminho completo; cole ali o caminho de uma pasta, aperte Enter, e ele vai direto para ela. Para levar o caminho de um arquivo ao Claude, clique nele com o botão direito e escolha Copiar como caminho: o Claude recebe o endereço exato, em vez de \"aquele PDF que baixei ontem\"."
      ],
      [
        "p",
        "De fábrica, o Windows esconde a extensão: `lista.txt` aparece só como `lista`. Para ligar, clique em Exibir, depois em Mostrar, e marque Extensões de nome de arquivo (em inglês, View, Show, File name extensions)."
      ],
      [
        "h3",
        "Nomes que dão problema num site"
      ],
      [
        "p",
        "Num site, cada arquivo vira parte de um {{url|endereço}}, e endereços não aceitam espaço nem acento direto: `Relatório Final.pdf` vira `Relat%C3%B3rio%20Final.pdf`, em que `%20` é o espaço e `%C3%B3` é o ó. E muitos {{servidor|servidores}} diferenciam `Foto.JPG` de `foto.jpg`: no seu PC a página abre, porque o Windows não diferencia; publicada, a imagem some. A regra para tudo o que pode ir para a internet: minúsculas, sem acento, com hífen no lugar do espaço, como `foto-reuniao.jpg`."
      ],
      [
        "h3",
        "As perguntas que você deve estar se fazendo"
      ],
      [
        "lista",
        [
          "**E se eu mover ou renomear uma pasta?** Os arquivos vão junto, mas o caminho muda, e atalhos e programas que guardavam o antigo param de achar."
        ]
      ],
      [
        "h2",
        "Preveja antes de ver"
      ],
      [
        "prever",
        {
          "pergunta": "O que você acha que este caminho diz? Qual é o arquivo, em que pasta ele está, e há alguma armadilha nele?",
          "codigo": "C:\\Users\\SeuNome\\Downloads\\Faculdade\\Prova 1\\resumo.pdf",
          "linguagem": "texto",
          "resposta": "O arquivo é `resumo.pdf`. Ele está na pasta `Prova 1`, que está dentro de `Faculdade`, dentro de `Downloads`, dentro da pasta pessoal `SeuNome`, dentro de `Users`, no disco C. A armadilha é o espaço em `Prova 1`: no terminal, esse caminho precisa ir entre aspas, e num site o espaço viraria `%20`."
        }
      ],
      [
        "h2",
        "Pare e responda"
      ],
      [
        "pergunta",
        {
          "p": "Você vai publicar uma página e precisa dar nome à foto que aparece nela. Qual nome dá menos problema num site?",
          "o": [
            [
              "Foto Reunião.JPG",
              "Tem espaço, acento e maiúsculas: no endereço vira `Foto%20Reuni%C3%A3o.JPG`, e um servidor que diferencia maiúsculas pode não achar `foto reunião.jpg`."
            ],
            [
              "foto_reunião 2.jpg",
              "O acento vira código no endereço, e o espaço também. O sublinhado não quebra, mas o hífen é o separador recomendado."
            ],
            [
              "foto-da-reuniao.jpg",
              "Isso. Minúsculas, sem acento e com hífen no lugar do espaço: funciona no PC e em qualquer servidor."
            ]
          ],
          "c": 2
        }
      ],
      [
        "pergunta",
        {
          "titulo": "Agora duvide",
          "p": "O Claude respondeu: \"Salvei em `C:\\Users\\SeuNome\\OneDrive\\Documents\\relatorio.html`, então ele também vai para a nuvem.\" Essa resposta está certa? Se não, o que está errado?",
          "o": [
            [
              "Está errada: Documents fica em C:\\Users, nunca dentro do OneDrive",
              "Em muitos PCs com Windows 11, o OneDrive faz cópia dos Documentos, e o caminho real passa a ter OneDrive no meio. O Claude não errou aí."
            ],
            [
              "Está correta: com OneDrive no caminho, a pasta é sincronizada",
              "Isso. O caminho entrega onde o arquivo está, e OneDrive no meio quer dizer pasta sincronizada. Conferir também é reconhecer quando a resposta está certa."
            ],
            [
              "Está errada: só sobe o que você arrasta para o OneDrive",
              "Não precisa arrastar nada: tudo o que é salvo numa pasta com OneDrive no caminho sobe para a nuvem sozinho."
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
            "\"Users e Usuários são pastas diferentes.\"",
            "São a mesma. O nome real é Users; o Explorador em português só mostra Usuários."
          ],
          [
            "\"Vou colar o caminho com espaço no terminal, sem aspas.\"",
            "O espaço separa as informações do comando, e o PowerShell reclama. Ponha o caminho entre aspas."
          ],
          [
            "\"Renomeei a pasta, mas o atalho continua funcionando.\"",
            "O atalho guarda o caminho antigo. Mudou o nome ou o lugar, ele para de achar."
          ],
          [
            "\"Barra normal ou invertida, tanto faz.\"",
            "No Windows, use a invertida nos caminhos; a normal é das páginas da internet. O PowerShell aceita as duas, mas nem todo programa aceita."
          ],
          [
            "\"No meu PC a foto aparece, então no site também vai aparecer.\"",
            "O Windows não diferencia maiúsculas; muitos servidores diferenciam. Use nomes em minúsculas, sem acento e sem espaço."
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
          "p": "Como se lê o caminho `C:\\Users\\SeuNome\\Downloads\\fatura.pdf`?",
          "r": [
            "Do maior para o menor: disco C, pasta Users, pasta SeuNome, pasta Downloads.",
            "A última parte é o arquivo: fatura.pdf.",
            "A barra invertida separa uma parte da outra."
          ]
        }
      ],
      [
        "lembrar",
        {
          "p": "Que nome de arquivo evita problema num site, e por quê?",
          "r": [
            "Minúsculas, sem acento e com hífen no lugar do espaço.",
            "No endereço da página, o espaço vira %20 e o acento vira um código como %C3%B3.",
            "Muitos servidores diferenciam maiúsculas de minúsculas."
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
          "titulo": "Ache um arquivo pelo caminho e ligue as extensões",
          "lugar": "No PC, com o Claude Code e o Explorador de Arquivos",
          "tempo": "15 minutos",
          "antes": "Você vai pedir ao Claude Code uma pasta com dois arquivos, receber o caminho de cada um, achar os dois no Explorador de Arquivos colando o caminho, ligar as extensões, que o Windows esconde de fábrica, e devolver ao Claude o caminho exato do arquivo que tem espaço no nome. Precisa do Claude Code e da pasta `C:\\Projetos\\estudo`, como a aula 0.0 ensina. Pelo app: no {{app-desktop|app desktop}} do Claude, aba Code, ambiente Local, Open folder em `C:\\Projetos\\estudo`, faça os mesmos pedidos; o resto é no Explorador, igual. O menu Exibir, Mostrar, Extensões de nome de arquivo foi conferido num Windows 11 em inglês, onde se chama View, Show, File name extensions; os nomes em português vêm da página da Microsoft. A conversa com o Claude Code não foi {{rodar|rodada}} de ponta a ponta (não testado), e as frases dele vão variar.",
          "passos": [
            {
              "faz": "Abra o terminal: aperte as teclas Windows e X juntas e escolha Terminal (em alguns PCs, Windows PowerShell).",
              "espera": "Abre uma janela com uma linha parecida com PS C:\\Users\\SeuNome>."
            },
            {
              "faz": "Cole este comando e aperte Enter.",
              "cola": "cd C:\\Projetos\\estudo",
              "espera": "O começo da linha muda para PS C:\\Projetos\\estudo>."
            },
            {
              "faz": "Digite claude e aperte Enter.",
              "cola": "claude",
              "espera": "O Claude Code abre nessa pasta e mostra C:\\Projetos\\estudo no alto."
            },
            {
              "faz": "Cole este pedido e aperte Enter. Se ele pedir {{permissao|permissão}}, aceite.",
              "cola": "Crie uma subpasta chamada caminhos e, dentro dela, dois arquivos: compras.txt com a palavra pão e Notas da Prova.txt com a palavra resumo. Depois me diga o caminho completo de cada arquivo, um por linha.",
              "espera": "Ele responde com dois caminhos: `C:\\Projetos\\estudo\\caminhos\\compras.txt` e `C:\\Projetos\\estudo\\caminhos\\Notas da Prova.txt`. Se ele escrever com barras normais (/), é o mesmo caminho."
            },
            {
              "faz": "Leia o primeiro caminho da direita para a esquerda, em voz baixa mesmo.",
              "espera": "Arquivo compras.txt, na pasta caminhos, dentro de estudo, dentro de Projetos, no disco C. Se você conseguiu dizer isso, já sabe ler um caminho."
            },
            {
              "faz": "Sem fechar o terminal, abra o Explorador com as teclas Windows e E.",
              "espera": "Abre a janela de pastas do Windows."
            },
            {
              "faz": "Clique num espaço vazio da barra de endereço, no alto do Explorador, cole o caminho abaixo e aperte Enter.",
              "cola": "C:\\Projetos\\estudo\\caminhos",
              "espera": "Aparecem os dois arquivos. Com as extensões escondidas, que é o padrão, os nomes aparecem como compras e Notas da Prova, sem o .txt."
            },
            {
              "faz": "No alto do Explorador, clique em Exibir (em inglês, View) e aponte para Mostrar (Show).",
              "espera": "Abre uma lista de opções, entre elas Extensões de nome de arquivo (File name extensions)."
            },
            {
              "faz": "Clique em Extensões de nome de arquivo para marcar a opção.",
              "espera": "Os nomes passam a aparecer inteiros: compras.txt e Notas da Prova.txt. A opção vale para todas as pastas daqui em diante."
            },
            {
              "faz": "Volte ao Claude Code, cole este pedido e não aperte Enter ainda.",
              "cola": "Leia este arquivo e me diga o que está escrito nele:",
              "espera": "O pedido fica na caixa de texto, esperando."
            },
            {
              "faz": "No Explorador, clique com o botão direito em Notas da Prova.txt e escolha Copiar como caminho (em inglês, Copy as path).",
              "espera": "Nada aparece na tela, mas o caminho completo do arquivo, entre aspas, foi copiado."
            },
            {
              "faz": "Volte ao Claude Code, aperte espaço no fim do pedido e cole com Ctrl e V, sem apertar Enter.",
              "espera": "O caminho aparece depois do pedido, entre aspas: `\"C:\\Projetos\\estudo\\caminhos\\Notas da Prova.txt\"`. As aspas vieram junto de propósito: o nome tem espaços, e elas mantêm o caminho inteiro numa peça só, como você viu na seção sobre o espaço no nome."
            },
            {
              "faz": "Aperte Enter.",
              "espera": "Ele responde que o arquivo tem a palavra resumo. Você deu ao Claude um endereço exato, em vez de descrever onde o arquivo está."
            }
          ],
          "errado": "se o Explorador disser que não acha o endereço, confira se colou o caminho da pasta (C:\\Projetos\\estudo\\caminhos), e não o de um arquivo, e se o Claude criou a subpasta onde você pediu: pergunte a ele \"qual é o caminho completo da pasta caminhos?\". Se Exibir não aparecer no alto do Explorador, a janela está estreita: alargue-a, ou procure o botão de mais opções no fim da barra. Se Copiar como caminho não aparecer no menu do botão direito, clique em Mostrar mais opções (Show more options) e procure ali. Se o terminal responder com o erro do cd, confira se o caminho foi colado inteiro.",
          "naoTestado": "A conversa com o Claude Code (passos 3, 4, 10, 12 e 13) e o clique em Copiar como caminho não foram rodados antes de publicar: exigem o Claude Code interativo e a tela do Windows. O menu View, Show, File name extensions e o item Copy as path foram conferidos por automação num Windows 11 em inglês, sem alterar nada; os nomes em português vêm da página da Microsoft."
        }
      ],
      [
        "aprofundamento",
        {
          "tempo": 6,
          "blocos": [
            [
              "h3",
              "Por dentro de um arquivo: bytes e uma ficha"
            ],
            [
              "p",
              "Para o computador, o conteúdo de qualquer arquivo, seja texto, foto, planilha ou programa, é uma sequência de {{byte|bytes}}, os números com que ele guarda tudo. Um exemplo: um arquivo `lista.txt` com a frase \"Comprar pão\", numa pasta de teste. O PowerShell lista o que há na pasta com `Get-ChildItem | Format-Table Mode, Name, Extension, Length`, que pede só essas quatro colunas. Saída real:"
            ],
            [
              "saida",
              "Mode   Name      Extension Length\n----   ----      --------- ------\n-a---- lista.txt .txt          17"
            ],
            [
              "p",
              "Name é o nome inteiro, Extension é a extensão e Length é o tamanho em bytes: 17. É mais do que os 11 caracteres de \"Comprar pão\". Dez deles (as letras sem acento e o espaço) ocupam um byte cada, e o \"ã\" ocupa dois; a quebra de linha no fim ocupa mais dois; e o arquivo começa com três bytes invisíveis, uma marca chamada {{bom|BOM}}. A conta fecha: 10 + 2 + 2 + 3 = 17. A aula 0.4b explica por que o \"ã\" ocupa dois bytes e para que serve essa marca."
            ],
            [
              "p",
              "Por baixo, o disco guarda os bytes, e o Windows guarda, à parte, uma ficha com o nome do arquivo, a pasta em que ele está e onde os bytes ficam. Por isso renomear ou mover um arquivo dentro do mesmo disco é instantâneo: muda a ficha, não os bytes. E por isso, enquanto você não salva, o que está na tela de um programa ainda não está no arquivo: está só na memória, e some se o programa fechar."
            ],
            [
              "h3",
              "A árvore de pastas, desenhada pelo terminal"
            ],
            [
              "p",
              "O {{comando}} `tree` do Windows desenha a árvore de pastas. Sozinho, ele só mostra as pastas; com `/F`, mostra também os arquivos, e com `/A` desenha os galhos com sinais simples. Esta é a saída real de `tree C:\\Projetos /F /A` numa pasta de teste com a subpasta `estudo` e, dentro dela, o arquivo `lista.txt`:"
            ],
            [
              "saida",
              "Folder PATH listing for volume OS\nVolume serial number is D690-526F\nC:\\PROJETOS\n\\---estudo\n        lista.txt"
            ],
            [
              "p",
              "As duas primeiras linhas falam do disco e mudam de PC para PC. Depois vem a pasta de cima, `C:\\PROJETOS` (o `tree` escreve a pasta de partida em maiúsculas; as de dentro saem com o nome como é), o galho `\\---estudo`, que é a subpasta, e, mais para a direita, o arquivo que está dentro dela. Sem o `/F`, a linha do `lista.txt` não apareceria."
            ],
            [
              "h3",
              "As pastas do sistema, uma a uma"
            ],
            [
              "lista",
              [
                "`C:\\Users`: uma pasta para cada pessoa que usa o computador. A sua é `C:\\Users\\SeuNome`.",
                "`C:\\Users\\SeuNome\\Downloads`, `Documents` e `Desktop`: os downloads, os documentos e a Área de Trabalho.",
                "`C:\\Program Files`: os programas instalados. Não mexa.",
                "`C:\\Windows`: o próprio sistema. Não mexa de jeito nenhum."
              ]
            ],
            [
              "p",
              "O nome em português tem uma exceção: com o backup do OneDrive ligado, a pasta passa a morar dentro de `C:\\Users\\SeuNome\\OneDrive`, e ali o nome pode estar em português, como `OneDrive\\Documentos`. Na dúvida, clique na barra de endereço do Explorador: ela mostra o caminho de verdade. E pendrives e discos externos ganham outras letras, como `D:` ou `E:`."
            ],
            [
              "p",
              "O motivo de deixar os laboratórios fora do OneDrive é prático: dois programas mexendo nos mesmos arquivos ao mesmo tempo, como a sincronização e o Claude Code, podem se atrapalhar, e cada teste sobe para a nuvem sem necessidade."
            ],
            [
              "h3",
              "Atalhos do caminho relativo, e os testes das regras"
            ],
            [
              "p",
              "Dois pontos seguidos, `..`, querem dizer \"a pasta de cima\": de `C:\\Projetos\\estudo`, o caminho `..\\outro` leva a `C:\\Projetos\\outro`. E a sua pasta pessoal tem atalho: no PowerShell, `~` quer dizer `C:\\Users\\SeuNome`."
            ],
            [
              "p",
              "As duas regras do Windows foram conferidas num teste real. Perguntar ao PowerShell se existia `Estudo\\LISTA.TXT`, quando o arquivo era `estudo\\lista.txt`, deu `True`; o mesmo teste escrito com barras normais também deu `True`. A barra normal é a do Mac, do Linux e dos endereços da internet, e programas antigos do Windows podem não aceitá-la. A aula 2.2 volta ao tropeço do espaço sem aspas, que é dos mais comuns."
            ],
            [
              "h3",
              "Mais do Explorador"
            ],
            [
              "p",
              "No mesmo menu das extensões, Itens ocultos (Hidden items) mostra pastas e arquivos que o Windows esconde, como a pasta `AppData`. A barra de endereço, sem clicar, mostra o caminho em pedaços clicáveis (Este Computador, o disco, cada pasta); o clique num espaço vazio é que a transforma em texto. O Copiar como caminho põe o caminho entre aspas, justamente para o caso de haver espaço no nome."
            ],
            [
              "p",
              "Quando não usar o Explorador: para centenas de arquivos de uma vez, como renomear todos os PDFs de uma pasta, o Claude Code faz em segundos o que levaria uma tarde de cliques."
            ],
            [
              "h3",
              "Os caracteres que o Windows recusa"
            ],
            [
              "p",
              "O Windows não aceita alguns caracteres em nomes, porque eles têm outro papel nos caminhos: `\\ / : * ? \" < > |`. Se você tentar, ele recusa e explica. Espaço e acento ele aceita, e no seu PC funcionam: o problema só aparece quando o arquivo sai do PC, no terminal sem aspas ou num site. No exemplo do endereço, `relatorio-final.pdf` passou pela conversão sem mudar nada, e um link escrito à mão com o nome original pode não achar o arquivo, enquanto uma imagem com o endereço montado errado some da página."
            ],
            [
              "h3",
              "Caminhos longos e outros formatos"
            ],
            [
              "p",
              "Programas antigos do Windows não aceitam caminhos com mais de 260 caracteres. Pastas dentro de pastas com nomes longos chegam lá mais rápido do que parece, e o erro costuma dizer que o arquivo não existe, quando ele existe. Nomes curtos e poucas pastas evitam isso."
            ],
            [
              "p",
              "Há outros jeitos de escrever um caminho que você vai encontrar: `\\\\servidor\\pasta` é uma pasta compartilhada numa rede; `file:///C:/Projetos/estudo/` é o mesmo caminho escrito como endereço de {{navegador}}, com barras normais e espaços trocados por `%20`. É o que aparece na barra do navegador quando você abre uma página que está no seu PC."
            ],
            [
              "h3",
              "Mais perguntas de quem está começando"
            ],
            [
              "lista",
              [
                "**Por que Users, e não Usuários?** O nome real das pastas do sistema é em inglês; o Explorador em português só mostra a tradução.",
                "**O que é o C:?** A letra do disco principal, sempre seguida de dois-pontos no caminho. Outros discos e pendrives ganham D:, E: e assim por diante.",
                "**Ligar as extensões muda algum arquivo?** Não. Só muda o que o Explorador mostra, e a opção vale para todas as pastas até você desligar.",
                "**Preciso decorar caminhos?** Não. Precisa saber ler; para copiar, use a barra de endereço ou Copiar como caminho.",
                "**Custa ou preciso instalar algo?** Nada. O Explorador e o PowerShell já vêm no Windows."
              ]
            ]
          ]
        }
      ],
      [
        "fontes",
        [
          [
            "Extensões de nome de arquivo comuns no Windows (como mostrar as extensões no Windows 11), Microsoft",
            "https://support.microsoft.com/pt-br/windows/experience/storage-filemanagement/common-file-name-extensions-in-windows",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Nomear arquivos, caminhos e namespaces (caracteres proibidos e limite de caminho), Microsoft Learn",
            "https://learn.microsoft.com/pt-br/windows/win32/fileio/naming-a-file",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Lidando com arquivos (nomes sem espaço, em minúsculas e com hífen), MDN",
            "https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files",
            "comunidade",
            "02/11/2026",
            "pt"
          ],
          [
            "Guia de terminal para novos usuários (abrir o PowerShell no Windows), Claude Code",
            "https://code.claude.com/docs/pt/terminal-guide",
            "oficial",
            "02/11/2026",
            "pt"
          ]
        ]
      ]
    ],
    "fixar": {
      "p": "Qual frase resume melhor esta aula?",
      "o": [
        [
          "O caminho é o endereço do arquivo, do disco até o nome, separado por barras",
          "Isso. Quem lê o caminho acha o arquivo e percebe quando ele foi salvo no lugar errado."
        ],
        [
          "Basta saber o nome do arquivo; o Windows sempre acha a pasta em que ele está",
          "O mesmo nome pode existir em mil pastas. Só o caminho completo diz qual é o arquivo."
        ],
        [
          "Espaço e acento no nome dão erro no Windows, por isso o PC recusa esses nomes",
          "O Windows aceita espaço e acento. O problema aparece no terminal, sem aspas, e nos sites."
        ]
      ],
      "c": 0
    },
    "prova": [
      {
        "p": "O terminal está em C:\\Projetos\\estudo e você abre o arquivo lista.txt sem dizer o caminho. Qual arquivo ele procura?",
        "o": [
          [
            "C:\\lista.txt, na raiz do disco",
            "Sem caminho completo, o ponto de partida é a pasta em que o terminal está, não a raiz."
          ],
          [
            "C:\\Projetos\\estudo\\lista.txt",
            "Isso. O caminho relativo parte da pasta em que você está."
          ],
          [
            "C:\\Users\\SeuNome\\estudo\\lista.txt",
            "A pasta pessoal é onde o terminal abre, mas aqui ele já entrou em C:\\Projetos\\estudo, e ela não entra no caminho."
          ]
        ],
        "c": 1
      },
      {
        "p": "Por que `cd C:\\Meus Projetos`, sem aspas, dá erro no PowerShell?",
        "o": [
          [
            "Porque a pasta Meus Projetos ainda não foi criada",
            "Mesmo com a pasta criada, o erro aparece: ele vem antes de procurar a pasta."
          ],
          [
            "Porque o PowerShell não aceita letra maiúscula",
            "O Windows não diferencia maiúsculas nos caminhos."
          ],
          [
            "Porque o espaço separa o caminho em duas informações",
            "Isso. Ele entende Projetos como uma informação a mais; com aspas, funciona."
          ]
        ],
        "c": 2
      }
    ],
    "tutor": [
      [
        "Como acho a pasta que o Claude citou?",
        "Copie o caminho da pasta, abra o Explorador com Windows e E, clique num espaço vazio da barra de endereço, cole e aperte Enter. Se ele citou o caminho de um arquivo, cole só a parte até a última barra."
      ],
      [
        "Por que o Windows esconde as extensões?",
        "É uma escolha de fábrica, para a lista parecer mais limpa. Mas ela esconde informação útil e até perigosa, como um arquivo fatura.pdf.exe. Ligue em Exibir, Mostrar, Extensões de nome de arquivo."
      ],
      [
        "O que é caminho relativo?",
        "É o caminho que parte da pasta em que você está. No terminal em C:\\Projetos\\estudo, lista.txt quer dizer C:\\Projetos\\estudo\\lista.txt, e ..\\outro quer dizer C:\\Projetos\\outro."
      ]
    ]
  },
  "0-2": {
    "tempo": 21,
    "peso": "simples",
    "video": "a0-2",
    "videoTipo": "relembrar",
    "opcional": false,
    "abertura": "Você já trocou o final do nome de um {{arquivo}} para .pdf achando que ia convertê-lo, ou recebeu um anexo chamado fatura.pdf que, na verdade, era um {{programa}}. As duas coisas vêm do mesmo detalhe: a {{extensao}}, o sobrenome do arquivo, só diz ao Windows qual programa chamar.",
    "blocos": [
      [
        "h2",
        "Para que serve"
      ],
      [
        "p",
        "Todo arquivo que o {{claude-code}} cria tem uma extensão: `resumo.md`, `clientes.csv`, `guia.html`. Quando você pede \"salve como PDF\" ou \"me dê um {{csv|CSV}}\", está escolhendo a extensão, e com ela o programa que vai abrir o arquivo. Saber ler esse final de nome evita três sustos: o arquivo que abre no programa errado, o arquivo \"convertido\" que não abre em lugar nenhum e o anexo disfarçado de documento que, na verdade, é um programa."
      ],
      [
        "p",
        "O terceiro é o mais sério: golpes usam nomes como `boleto.pdf.exe`, contando com o Windows esconder o final. Por isso a aula anterior mandou ligar as extensões no {{explorador}}."
      ],
      [
        "h2",
        "A explicação com analogia"
      ],
      [
        "p",
        "Pense na extensão como o sobrenome do arquivo. Numa recepção, a atendente lê o sobrenome no crachá e chama a família certa: os Silva vão para uma sala, os Souza para outra. O Windows faz o mesmo: lê o final do nome e chama o programa daquela família. `.pdf` chama o leitor de PDF, `.xlsx` chama o Excel, `.jpg` chama o visualizador de fotos."
      ],
      [
        "quebra",
        "Sobrenome de gente vem de família de verdade; o do arquivo é só uma etiqueta, que qualquer um troca em um segundo, sem mudar nada do que está dentro. E a recepção não confere documento: o Windows confia na etiqueta, mesmo que o conteúdo seja de outra família. É daí que vêm tanto o arquivo que não abre quanto o golpe da extensão dupla."
      ],
      [
        "h2",
        "Como funciona"
      ],
      [
        "h3",
        "Onde fica e como se lê"
      ],
      [
        "p",
        "A extensão é o que vem depois do último ponto do nome. Em `FOTO.JPG`, é `JPG`; em `fatura.pdf.exe`, é `exe`, porque só o último ponto conta, e o `.pdf` do meio é parte do nome; em `notas`, não há extensão. No Windows, maiúscula e minúscula não fazem diferença. O {{powershell|PowerShell}} mostra a extensão numa coluna própria; saída real numa {{pasta}} de teste:"
      ],
      [
        "saida",
        "Name               Extension Length\n----               --------- ------\ndados.csv          .csv          23\nfatura.pdf.exe     .exe           0\nFOTO.JPG           .JPG         653\nnotas                            21"
      ],
      [
        "p",
        "Para o Windows, `fatura.pdf.exe` é um programa, por mais que o nome tenha \"pdf\". E `notas` existe, com 21 {{byte|bytes}} de texto, mas não tem sobrenome."
      ],
      [
        "h3",
        "O Windows escolhe o programa pela extensão"
      ],
      [
        "p",
        "Quando você dá dois cliques num arquivo, o Windows não olha o conteúdo: lê a extensão, procura numa tabela interna qual programa cuida dela e manda esse programa abrir. O Claude cria `dados.csv`, você dá dois cliques, o Windows lê `.csv`, acha o Excel na tabela e abre o Excel. Num PC sem Excel, o mesmo arquivo abriria em outro programa: o arquivo é igual, a tabela de cada PC é que muda. Para abrir com outro programa só uma vez, use o botão direito e Abrir com, como para ver um `.csv` em {{texto-puro|texto puro}} no Bloco de Notas."
      ],
      [
        "h3",
        "Renomear não converte"
      ],
      [
        "p",
        "Os primeiros bytes de um arquivo costumam dizer o tipo real, como uma {{assinatura-arquivo|assinatura}}: toda foto JPEG começa com `FF D8 FF`, e todo PDF começa com as letras `%PDF`. Renomear troca a etiqueta e não toca nesses bytes: uma foto renomeada para `foto.pdf` continua começando com `FF D8 FF`. Ao abrir, o Windows chama o leitor de PDF, por causa da etiqueta; o leitor procura o `%PDF`, não acha, e diz que o arquivo está danificado. A foto continua inteira lá dentro: voltar o nome para `.jpg` resolve."
      ],
      [
        "p",
        "Converter de verdade exige um programa que leia num formato e grave em outro: Salvar como, no programa que abre o arquivo, ou um pedido ao Claude, como \"converta FOTO.JPG para PDF\". E cuidado com as extensões escondidas: renomear `FOTO` para `FOTO.pdf` no Explorador cria `FOTO.pdf.JPG`, porque o `.JPG` continua ali, só que escondido."
      ],
      [
        "h3",
        "Extensões que executam: o perigo"
      ],
      [
        "p",
        "A maioria das extensões chama um programa para mostrar o conteúdo. Algumas, não: o arquivo é o próprio programa, e abrir é {{rodar}} o que ele faz. São os {{executavel|executáveis}} e os {{script|scripts}}: `.exe`, `.msi`, `.bat`, `.cmd`, `.scr`, `.vbs` e `.js`. Documentos com {{macro}}, como `.xlsm` e `.docm`, também podem rodar {{codigo|código}}, se você ativar as macros."
      ],
      [
        "p",
        "Agora junte as peças. Com as extensões escondidas, `fatura.pdf.exe` aparece como `fatura.pdf`, e um executável pode carregar qualquer ícone, inclusive o de um PDF. Dois cliques rodam um programa com as suas permissões, que pode copiar senhas ou criptografar arquivos. As defesas: deixe as extensões à mostra, leia o nome até o último ponto e, no modo Detalhes do Explorador, olhe a coluna Tipo, onde um executável aparece como Aplicativo. E não abra executável que chegou por e-mail ou mensagem."
      ],
      [
        "h3",
        "Arquivo sem extensão"
      ],
      [
        "p",
        "Um arquivo como `notas` não está estragado: o Windows só não sabe quem chamar e pergunta com qual aplicativo abrir. Vários arquivos de texto importantes são assim, como o {{readme|README}}, e abrem bem no Bloco de Notas."
      ],
      [
        "h3",
        "As perguntas que você deve estar se fazendo"
      ],
      [
        "lista",
        [
          "**O Claude escolhe a extensão certa?** Quase sempre, se você disser o formato. Confira o nome na resposta dele antes de abrir."
        ]
      ],
      [
        "h2",
        "Preveja antes de ver"
      ],
      [
        "prever",
        {
          "pergunta": "Estes quatro arquivos chegaram numa pasta. O que você acha: que programa o Windows chama para cada um, e qual deles é perigoso?",
          "codigo": "FOTO.JPG\ndados.csv\nfatura.pdf.exe\nnotas",
          "linguagem": "texto",
          "resposta": "`FOTO.JPG` abre no visualizador de fotos: a extensão é `.JPG`, e maiúscula não importa. `dados.csv` abre no Excel, se ele estiver instalado; é texto puro, então o Bloco de Notas também abre. `fatura.pdf.exe` é o perigoso: a extensão é `.exe`, e dois cliques rodam um programa; com as extensões escondidas, ele aparece como `fatura.pdf`. `notas` não tem extensão, e o Windows pergunta com qual aplicativo abrir."
        }
      ],
      [
        "prever",
        {
          "pergunta": "Este comando do PowerShell renomeia a foto. O que você acha que ele faz com o conteúdo, e o que acontece se você abrir FOTO.pdf depois?",
          "codigo": "Rename-Item .\\FOTO.JPG .\\FOTO.pdf",
          "linguagem": "powershell",
          "resposta": "Ele só troca o nome. O conteúdo continua sendo uma foto: os primeiros bytes seguem `FF D8 FF`, a assinatura do JPEG, e não `%PDF`. Ao abrir, o Windows chama o leitor de PDF por causa da etiqueta, e o leitor não reconhece o conteúdo. Para ter um PDF de verdade, é preciso converter, com \"Salvar como\" ou pedindo ao Claude."
        }
      ],
      [
        "h2",
        "Pare e responda"
      ],
      [
        "pergunta",
        {
          "p": "Com as extensões escondidas, um anexo aparecia como Boleto.pdf, com ícone de PDF. Depois de ligar as extensões, o nome virou Boleto.pdf.exe. O que esse arquivo é?",
          "o": [
            [
              "Um PDF com uma proteção extra do Windows",
              "Não existe PDF com proteção em .exe. A extensão que vale é a última, e .exe é programa."
            ],
            [
              "Um programa, e abri-lo é rodar o que ele faz",
              "Isso. Só o último ponto conta, e o ícone de PDF é disfarce: um executável pode carregar qualquer ícone."
            ],
            [
              "Um PDF compactado, que precisa ser extraído",
              "Arquivo compactado termina em .zip ou parecido. Este termina em .exe: é um programa."
            ]
          ],
          "c": 1
        }
      ],
      [
        "pergunta",
        {
          "titulo": "Agora duvide",
          "p": "O Claude respondeu: \"Pronto: renomeei planilha.xlsx para planilha.csv. Agora ela está em CSV, e você já pode abrir no Bloco de Notas para ver os dados em texto.\" Essa resposta está certa? Se não, o que está errado?",
          "o": [
            [
              "Renomear não converte: por dentro, ela continua sendo um .xlsx",
              "Isso. O conteúdo continua sendo o pacote do Excel, e o Bloco de Notas vai mostrar símbolos sem sentido. Para virar CSV, é preciso salvar como CSV."
            ],
            [
              "Está correta: com a extensão .csv, o conteúdo passa a ser texto puro",
              "A extensão é só a etiqueta. Os bytes de dentro não mudam com o nome."
            ],
            [
              "O erro é outro: o Bloco de Notas não abre arquivo .csv, só .txt",
              "O Bloco de Notas abre qualquer arquivo de texto, inclusive CSV. O erro está em achar que renomear converteu."
            ]
          ],
          "c": 0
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
            "\"Mudei para .pdf, virou PDF.\"",
            "Mudou só a etiqueta. Os bytes continuam os mesmos, e o leitor de PDF não reconhece. Para converter, use Salvar como ou peça ao Claude."
          ],
          [
            "\"O ícone é de PDF, então é PDF.\"",
            "Um executável pode ter qualquer ícone. Leia o nome até o último ponto e olhe a coluna Tipo."
          ],
          [
            "\"Arquivo sem extensão está estragado.\"",
            "Só não tem sobrenome. Muitos arquivos de texto, como README, são assim; abra com o Bloco de Notas."
          ],
          [
            "\"Renomeei FOTO para FOTO.pdf e virou PDF.\"",
            "Com as extensões escondidas, o Windows guarda o .JPG e cria FOTO.pdf.JPG. Ligue as extensões antes de renomear."
          ],
          [
            "\"CSV é arquivo do Excel.\"",
            "CSV é texto puro. O Excel é só um dos programas que abrem, porque a tabela do Windows mandou."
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
          "p": "O que a extensão faz, e o que ela não faz?",
          "r": [
            "Diz ao Windows que programa chamar quando você abre o arquivo.",
            "Não muda o conteúdo: renomear não converte.",
            "Para converter, use Salvar como no programa ou peça ao Claude."
          ]
        }
      ],
      [
        "lembrar",
        {
          "p": "Por que mostrar as extensões é uma questão de segurança?",
          "r": [
            "Com elas escondidas, fatura.pdf.exe aparece como fatura.pdf.",
            "Só a última extensão vale: o arquivo é um programa e roda ao ser aberto.",
            "O ícone pode imitar um PDF; o nome inteiro e a coluna Tipo mostram a verdade."
          ]
        }
      ],
      [
        "aprofundamento",
        {
          "tempo": 6,
          "blocos": [
            [
              "h3",
              "A tabela do Windows, vista pelo assoc"
            ],
            [
              "p",
              "A tabela que liga cada extensão a um programa pode ser consultada. O {{comando}} `assoc` mostra uma linha dela. Ele é do Prompt de Comando, o terminal antigo do Windows, e não do PowerShell: digitado sozinho no PowerShell, dá um erro dizendo que o termo 'assoc' não é reconhecido. No PowerShell, ponha `cmd /c` na frente, que manda o Prompt de Comando rodar o resto da linha. Num PC com Excel, a saída real de `cmd /c assoc .jpg`, `cmd /c assoc .csv` e `cmd /c assoc .exe` foi esta:"
            ],
            [
              "saida",
              ".jpg=jpegfile\n.csv=Excel.CSV\n.exe=exefile"
            ],
            [
              "p",
              "Lê-se assim: `.jpg` é do tipo \"arquivo JPEG\", `.csv` é do tipo \"CSV do Excel\", e `.exe` é do tipo \"arquivo executável\", que o Windows roda direto. No mesmo PC, `cmd /c assoc .js` respondeu `.js=JSFile`. E o `ftype`, primo do `assoc` que mostra o programa de cada tipo, revela que a tabela manda `.js` direto para o programa que roda scripts. Saída real de `cmd /c ftype JSFile`:"
            ],
            [
              "saida",
              "JSFile=C:\\Windows\\System32\\WScript.exe \"%1\" %*"
            ],
            [
              "p",
              "Em português: \"dois cliques num .js? Rode-o com o WScript\". Uma regra de bom senso: não mude o programa padrão de uma extensão sem motivo. Trocar o leitor de PDF de todos os arquivos para resolver um caso só costuma criar outros problemas; para um caso só, existe o Abrir com."
            ],
            [
              "h3",
              "Lendo os bytes de um arquivo"
            ],
            [
              "p",
              "O comando `Format-Hex` do PowerShell mostra os bytes do começo de um arquivo. Saída real da primeira linha de uma foto e de um PDF de teste:"
            ],
            [
              "saida",
              "FOTO.JPG\n00000000   FF D8 FF E0 00 10 4A 46 49 46 00 01 01 01 00 60  .Ø.à..JFIF.....`\n\nfatura.pdf\n00000000   25 50 44 46 2D 31 2E 37 0D 0A 25 B5 B5 B5 B5 0D  %PDF-1.7..%µµµµ."
            ],
            [
              "p",
              "O primeiro número, `00000000`, é só a posição no arquivo (o começo). Depois dele, cada par de letras e números é um byte, escrito em hexadecimal, um jeito compacto de escrever números. A coluna da direita mostra os mesmos bytes como letras, e um ponto onde o byte não é letra. Na linha do PDF, ela começa com `%PDF-1.7`. Na da foto, é quase toda de pontos e símbolos soltos, mas no meio aparece `JFIF`, o nome do formato em que as fotos JPEG costumam ser gravadas: também faz parte da assinatura. A primeira linha da cópia renomeada para `.pdf` saiu idêntica à da `FOTO.JPG`, byte por byte."
            ],
            [
              "p",
              "A própria Microsoft avisa que mudar a extensão não muda o tipo do arquivo. É por isso que o Windows pergunta, ao renomear, se você tem certeza, porque o arquivo pode ficar inutilizável. Quando o Claude converte, ele usa uma {{biblioteca}} que lê um formato e grava o outro; o Excel salva um CSV como `.xlsx`, e o Word salva um `.docx` como PDF."
            ],
            [
              "h3",
              "Macros e o resto do golpe"
            ],
            [
              "p",
              "Uma macro é uma sequência de comandos gravada dentro da planilha ou do documento, que o Excel ou o Word executam quando você permite. Serve para automatizar tarefas, e serve também para esconder um programa malicioso. Por isso o Office desliga as macros de arquivos vindos da internet e pede que você ative."
            ],
            [
              "p",
              "No golpe da extensão dupla, o nome parece de documento, o ícone parece de documento, e o programa roda com as suas permissões: pode copiar senhas, criptografar arquivos ou instalar outros programas. Se o arquivo veio de alguém conhecido, pergunte por outro canal antes de abrir. O mesmo vale para um `.exe` que um {{site}} oferece para \"abrir\" um documento: documento de verdade não precisa de programa novo."
            ],
            [
              "h3",
              "Arquivos que começam com ponto"
            ],
            [
              "p",
              "O contrário do arquivo sem extensão também existe: arquivos cujo nome começa com ponto, como `.gitignore` e `.env`, que você vai ver nos módulos 3 e 11. Para o Windows, o nome inteiro conta como extensão (o PowerShell responde que a extensão de `.gitignore` é `.gitignore`). Na prática, o que importa é o nome exato: um `.env` salvo pelo Bloco de Notas pode acabar como `.env.txt`, e, com as extensões escondidas, você nem percebe. Já os arquivos sem extensão, como o `README` e o `LICENSE`, abrem também no {{vs-code|VS Code}}."
            ],
            [
              "h3",
              "As extensões que você vai ver neste curso"
            ],
            [
              "tabela",
              {
                "colunas": [
                  "Extensão",
                  "O que é",
                  "Quem abre",
                  "Executa?"
                ],
                "linhas": [
                  [
                    ".txt, .md",
                    "Texto puro; Markdown",
                    "Bloco de Notas, Obsidian, VS Code",
                    "Não"
                  ],
                  [
                    ".csv",
                    "Tabela em texto",
                    "Excel, Bloco de Notas",
                    "Não"
                  ],
                  [
                    ".xlsx, .docx",
                    "Planilha e documento do Office",
                    "Excel, Word",
                    "Não; .xlsm e .docm podem ter macro"
                  ],
                  [
                    ".pdf",
                    "Página pronta",
                    "{{navegador|Navegador}}, leitor de PDF",
                    "Não"
                  ],
                  [
                    ".html",
                    "Página da internet",
                    "Navegador",
                    "Só dentro do navegador"
                  ],
                  [
                    ".py, .js, .json",
                    "Código Python, JavaScript e dados",
                    "VS Code; .js roda com dois cliques no Windows",
                    ".py e .js sim, se você rodar"
                  ],
                  [
                    ".zip",
                    "Pacote de arquivos comprimidos",
                    "Explorador",
                    "Não, mas pode trazer executáveis dentro"
                  ],
                  [
                    ".exe, .msi, .bat",
                    "Programa, instalador, lista de comandos",
                    "O próprio Windows",
                    "Sim: abrir é rodar"
                  ]
                ]
              }
            ],
            [
              "h3",
              "Na internet, quem decide é o tipo MIME"
            ],
            [
              "p",
              "Quando um site manda um arquivo para o navegador, ele envia junto uma etiqueta chamada tipo MIME, como `text/html` ou `application/pdf`. O navegador decide o que fazer por essa etiqueta, e não pela extensão do endereço. É por isso que um link terminado em `.pdf` às vezes abre como página, e um link sem extensão nenhuma pode baixar uma planilha."
            ],
            [
              "h3",
              "Por dentro do .xlsx e do .docx"
            ],
            [
              "p",
              "Os `.xlsx` e `.docx` começam com os bytes `50 4B`, as letras PK: a assinatura do formato {{zip|ZIP}}. Por dentro, eles são pacotes de arquivos de texto, como a aula 0.3 mostra. É por isso que alguns antivírus e programas de e-mail abrem esses arquivos para olhar dentro antes de deixar passar, e é também por isso que um `.xlsx` renomeado para `.csv` mostra símbolos sem sentido no Bloco de Notas."
            ],
            [
              "h3",
              "Mais perguntas de quem está começando"
            ],
            [
              "lista",
              [
                "**Maiúscula importa?** No Windows, não: `.JPG` e `.jpg` são iguais. Num site publicado, pode importar no nome inteiro, como a aula 0.1 mostrou.",
                "**Posso ter vários pontos no nome?** Pode. Só o último ponto separa a extensão; o resto é nome.",
                "**Por que o Windows esconde as extensões?** É uma escolha de fábrica, para a lista parecer mais limpa. O preço é esconder justamente a parte que diz o que o arquivo é.",
                "**E no celular?** O celular também escolhe o app pelo tipo do arquivo e esconde ainda mais coisa. A regra é a mesma: desconfie de arquivo que diz ser documento e pede para instalar algo."
              ]
            ]
          ]
        }
      ],
      [
        "fontes",
        [
          [
            "Extensões de nome de arquivo comuns no Windows (renomear não muda o tipo), Microsoft",
            "https://support.microsoft.com/pt-br/windows/experience/storage-filemanagement/common-file-name-extensions-in-windows",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Nomear arquivos, caminhos e namespaces, Microsoft Learn",
            "https://learn.microsoft.com/pt-br/windows/win32/fileio/naming-a-file",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Tipos MIME, MDN",
            "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/MIME_types",
            "comunidade",
            "02/11/2026",
            "pt"
          ],
          [
            "CS50P, File Extensions (a ideia do exercício de prever pela extensão), Harvard",
            "https://cs50.harvard.edu/python/psets/1/extensions/",
            "acadêmico",
            "02/11/2026"
          ]
        ]
      ]
    ],
    "fixar": {
      "p": "Qual frase resume melhor esta aula?",
      "o": [
        [
          "A extensão define o conteúdo: trocá-la converte o arquivo para o novo formato",
          "É o contrário: a extensão é só a etiqueta. Trocar o nome não toca nos bytes."
        ],
        [
          "A extensão define a pasta em que o arquivo pode ficar guardado no Windows",
          "Qualquer arquivo pode ficar em qualquer pasta. A extensão diz quem abre, não onde mora."
        ],
        [
          "A extensão só diz quem abre; renomear não converte, e algumas rodam código",
          "Isso. Ela é uma etiqueta: trocar o nome não converte nada, e as que rodam código, como .exe, .js ou .xlsm com macro, pedem cuidado."
        ]
      ],
      "c": 2
    },
    "prova": [
      {
        "p": "Qual é a extensão de relatorio.final.pdf.exe?",
        "o": [
          [
            ".pdf, porque é o tipo do documento final",
            "O .pdf é parte do nome. Só o último ponto separa a extensão."
          ],
          [
            ".exe, porque só o último ponto conta",
            "Isso. Para o Windows, é um executável."
          ],
          [
            ".final, porque vem depois do nome",
            "Só o último ponto conta. Tudo antes dele é nome."
          ]
        ],
        "c": 1
      },
      {
        "p": "Você renomeou foto.jpg para foto.png. O que aconteceu com a imagem?",
        "o": [
          [
            "Continua sendo JPEG por dentro, com outra etiqueta",
            "Isso. Os bytes não mudam. Alguns visualizadores abrem mesmo assim, olhando o conteúdo; outros recusam."
          ],
          [
            "Virou PNG, porque o Windows converte ao renomear",
            "O Windows só troca o nome. Converter exige um programa que leia e grave no outro formato."
          ],
          [
            "Perdeu a imagem, porque o Windows apagou o conteúdo",
            "Nada foi apagado. Voltar o nome para .jpg deixa tudo como antes."
          ]
        ],
        "c": 0
      }
    ],
    "tutor": [
      [
        "Como converto um arquivo de verdade?",
        "Abra no programa que entende o formato e use Salvar como, escolhendo o novo tipo, ou peça ao Claude: \"converta foto.jpg para PDF\". Renomear só troca a etiqueta."
      ],
      [
        "Como sei se um anexo é perigoso?",
        "Ligue as extensões e leia o nome até o último ponto. Se terminar em .exe, .msi, .bat, .cmd, .scr, .vbs ou .js, é programa ou script: não abra. Na dúvida, pergunte a quem mandou por outro canal."
      ],
      [
        "Por que o arquivo sem extensão não abre?",
        "Abre, mas o Windows não sabe com quê. Clique com o botão direito, escolha Abrir com e use o Bloco de Notas, se for texto."
      ]
    ]
  },
  "0-3": {
    "tempo": 25,
    "peso": "simples",
    "video": "s1-html-word-pdf",
    "videoTipo": "curto",
    "abertura": "Você já recebeu um arquivo que não conseguiu alterar, ou abriu um Word no computador de um colega e a página desandou. Não é defeito: cada {{formato}} foi feito para um trabalho, e esta aula mostra qual pedir em cada situação.",
    "blocos": [
      [
        "h2",
        "Para que serve"
      ],
      [
        "p",
        "Daqui para a frente, quase tudo o que você pedir ao Claude vira um arquivo, e toda vez você precisa dizer o formato: se não disser, ele escolhe por você, e nem sempre escolhe o que você precisava."
      ],
      [
        "p",
        "Escolher errado custa caro: uma proposta em Word pode ser alterada pelo cliente sem ninguém perceber, um guia em PDF é ruim de ler no celular, e uma página para abrir por link precisa ser {{html|HTML}}. Saber a diferença também serve para conferir o Claude quando ele disser que um arquivo \"vai abrir igual em qualquer lugar\"."
      ],
      [
        "h2",
        "A explicação com analogia"
      ],
      [
        "p",
        "Pense em três versões do mesmo texto. O **Word** é um caderno a lápis: você apaga, reescreve, muda a ordem, e quem pega o caderno depois pode fazer o mesmo. O **PDF** é uma foto da página pronta: todo mundo vê exatamente a mesma coisa, no mesmo lugar, mas ninguém escreve por cima sem que fique estranho. O **HTML** é um cartaz digital que se rearruma sozinho conforme o tamanho da parede: na parede grande do PC, o texto se espalha; na parede estreita do celular, ele se empilha."
      ],
      [
        "quebra",
        "O PDF não é uma foto de verdade: o texto dentro dele pode ser selecionado e copiado, e pode ter links que funcionam. A comparação vale para a aparência, que fica congelada. E o caderno do Word não é só seu: qualquer pessoa com o arquivo escreve nele também."
      ],
      [
        "h2",
        "Como funciona"
      ],
      [
        "h3",
        "Word: o programa monta a página na hora de abrir"
      ],
      [
        "p",
        "Um arquivo `.docx` não guarda a página pronta: guarda o texto e instruções de aparência (este trecho é título, a {{fonte-tipografica|fonte}} é tal). Quem monta a página é o programa que abre o arquivo, na hora de abrir. Por isso o mesmo arquivo muda de um computador para outro: se falta a fonte, ou se a versão do programa é outra, as letras ficam mais largas e a tabela quebra no meio."
      ],
      [
        "p",
        "Exemplo: você manda uma proposta.docx que estava perfeita no seu Word; o cliente abre no celular, e a tabela aparece cortada. Pior: ele pode trocar um valor e devolver, e você não vê o que mudou. Use Word enquanto o texto está sendo escrito e revisado, principalmente em grupo; evite na entrega final."
      ],
      [
        "h3",
        "PDF: a página congelada"
      ],
      [
        "p",
        "O `.pdf` guarda a posição exata de cada letra e figura, e costuma levar as fontes junto. Não há montagem na hora de abrir, então ele abre igual no seu PC, no celular do cliente e na impressora, inclusive direto no {{navegador}}. O preço é a página de tamanho fixo, em geral A4: no celular, ela encolhe inteira, e você dá zoom e arrasta para ler."
      ],
      [
        "p",
        "Editar um PDF é difícil, mas possível. O que protege uma proposta é a {{assinatura-digital}}: um registro preso ao arquivo que diz quem assinou e acusa qualquer mudança feita depois. Ela não impede a edição; denuncia. Use PDF para contrato, proposta fechada e impressão; evite para leitura longa no celular."
      ],
      [
        "h3",
        "HTML: o navegador desenha a página"
      ],
      [
        "p",
        "O `.html` é texto comum com marcações: uma diz \"isto é o título\", outra \"isto é um parágrafo\", outra \"isto é um botão\". Esse texto é o {{codigo}} da página, e quem lê as marcações e desenha a tela é o navegador. Como o navegador sabe o tamanho da tela, uma página bem feita se reorganiza: três colunas no PC viram uma no celular, com a letra do mesmo tamanho, e você rola em vez de dar zoom. E ainda ganha botão, busca e simulador: este curso é HTML."
      ],
      [
        "p",
        "Duas coisas confundem todo mundo. Um arquivo HTML **não precisa de internet**: com dois cliques, o navegador abre a página do seu disco; só o que ela busca de fora, como o {{javascript|JavaScript}}, deixa de carregar, e por isso vale pedir um HTML **autocontido**. Já para **outras pessoas** abrirem por um link, é preciso publicar num {{servidor}}, como mostra a aula 0.8. E evite HTML para documento formal por e-mail: alguns serviços bloqueiam anexos `.html`."
      ],
      [
        "h3",
        "E o Excel e o Markdown?"
      ],
      [
        "p",
        "Dois outros formatos aparecem o tempo todo, e a próxima aula trata dos dois: o Excel (`.xlsx`) e o {{markdown|Markdown}} (`.md`). A tabela resume os cinco."
      ],
      [
        "tabela",
        {
          "colunas": [
            "Formato",
            "Feito para",
            "Evite para"
          ],
          "linhas": [
            [
              "Word (.docx)",
              "Escrever, revisar, comentar em grupo",
              "Entrega final que não pode mudar"
            ],
            [
              "PDF (.pdf)",
              "Contrato, proposta fechada, impressão",
              "Leitura longa em tela pequena"
            ],
            [
              "HTML (.html)",
              "Site, guia interativo, simulador",
              "Documento formal por e-mail"
            ],
            [
              "Excel (.xlsx)",
              "Contas e tabelas",
              "Texto corrido"
            ],
            [
              "Markdown (.md)",
              "Notas e arquivos que a IA lê bem",
              "Layout caprichado"
            ]
          ]
        }
      ],
      [
        "h3",
        "As perguntas que você deve estar se fazendo"
      ],
      [
        "lista",
        [
          "**Preciso pagar ou instalar algo?** Não. PDF e HTML abrem no navegador; o Word abre no Word online ou no Google Docs e, no celular, no app do Word."
        ]
      ],
      [
        "h2",
        "Preveja antes de ver"
      ],
      [
        "prever",
        {
          "pergunta": "O que você acha que aparece na tela com este código?",
          "codigo": "<h1>Meu site</h1>\n<p>Olá!</p>\n<button>Comprar</button>",
          "linguagem": "html",
          "resposta": "Um título grande, uma frase e um botão. As marcações não aparecem: `<h1>` só avisa que aquilo é o título principal, `<p>` é um parágrafo e `<button>` é um botão. O navegador lê as marcações e desenha; você só vê o resultado.",
          "vivo": [
            [
              "Trocar Comprar por Pagar",
              "<h1>Meu site</h1>\n<p>Olá!</p>\n<button>Pagar</button>"
            ],
            [
              "Trocar o título",
              "<h1>Minha loja</h1>\n<p>Olá!</p>\n<button>Comprar</button>"
            ],
            [
              "Tirar o botão",
              "<h1>Meu site</h1>\n<p>Olá!</p>"
            ],
            [
              "Voltar ao original",
              "<h1>Meu site</h1>\n<p>Olá!</p>\n<button>Comprar</button>"
            ]
          ]
        }
      ],
      [
        "h2",
        "Pare e responda"
      ],
      [
        "pergunta",
        {
          "p": "Você vai mandar uma proposta com valores para um cliente. Quer que ela abra igual para ele e que seja difícil de alterar sem deixar rastro. Qual formato escolhe?",
          "o": [
            [
              "Word com senha de edição, que impede mudanças",
              "A senha de edição dificulta, mas não acusa mudança: quem copia o texto ou abre em outro programa edita sem deixar rastro, e a página ainda é montada de um jeito em cada computador."
            ],
            [
              "PDF, de preferência com assinatura digital",
              "Isso. Abre igual em qualquer aparelho, e a assinatura acusa qualquer mudança feita depois."
            ],
            [
              "HTML, porque abre em qualquer navegador",
              "Abre, mas o cliente não fica com uma versão fixa, o arquivo é fácil de mudar e alguns e-mails bloqueiam o anexo."
            ]
          ],
          "c": 1
        }
      ],
      [
        "pergunta",
        {
          "titulo": "Agora duvide",
          "p": "O Claude respondeu: \"Salvei o guia como guia.pdf. Ele vai abrir igual no PC e no celular, mas no celular a página fica pequena e você vai precisar de zoom. Se quiser ler com conforto no celular, posso gerar também um HTML.\" Essa resposta está certa? Se não, o que está errado?",
          "o": [
            [
              "Está errada: PDF não abre no celular sem um programa à parte",
              "O navegador do celular costuma abrir PDF sozinho. O Claude não errou aí."
            ],
            [
              "Está errada: no celular, o PDF se ajusta à largura da tela",
              "Quem se reorganiza conforme a tela é o HTML. A página do PDF tem tamanho fixo e encolhe inteira, como o Claude disse."
            ],
            [
              "Está correta: o PDF tem página fixa, e o HTML se adapta",
              "Isso. Abre igual em todo aparelho, mas pequeno no celular; para ler com conforto, HTML. Conferir também é reconhecer quando a resposta está certa."
            ]
          ],
          "c": 2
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
            "\"Está em PDF, então está protegido.\"",
            "PDF dificulta, mas não impede a alteração. Para saber se mudou, use assinatura digital: ela não impede a edição, mas acusa o que foi alterado depois de assinar."
          ],
          [
            "\"HTML precisa de internet.\"",
            "Não. Um arquivo `.html` abre no navegador sem internet, com dois cliques. Você só precisa publicar se quiser que outras pessoas acessem por um link. Numa página autocontida, tudo funciona; numa que busca coisas de fora, o que vem de fora deixa de carregar, e ela pode até abrir vazia."
          ],
          [
            "\"Renomeei o arquivo para .pdf e virou PDF.\"",
            "A extensão é só o final do nome. O conteúdo continua sendo um Word, e o leitor de PDF vai reclamar. Para converter de verdade, use \"Salvar como\" ou peça para o Claude converter."
          ],
          [
            "\"Mandei o Word, então o cliente vê o mesmo que eu.\"",
            "Ele vê o que o programa dele montou, com as fontes dele. Se a aparência importa, mande PDF."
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
          "p": "Por que um PDF fica ruim no celular, e um HTML bem feito não?",
          "r": [
            "O PDF tem página de tamanho fixo: no celular ela encolhe inteira, e você dá zoom.",
            "O HTML é desenhado pelo navegador na hora de abrir.",
            "O navegador reorganiza o conteúdo conforme a largura da tela."
          ]
        }
      ],
      [
        "lembrar",
        {
          "p": "O que acontece quando o mesmo arquivo .docx abre em dois computadores diferentes?",
          "r": [
            "Cada computador monta a página na hora de abrir, a partir do texto e das instruções de aparência.",
            "Se faltar uma fonte ou a versão do programa for outra, o texto anda de lugar."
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
          "titulo": "Compare os três no seu celular",
          "lugar": "No PC, com o Claude Code; depois no celular",
          "tempo": "15 minutos",
          "antes": "Você vai pedir ao {{claude-code|Claude Code}} três arquivos com o mesmo conteúdo, um em cada formato, e abrir os três no celular para sentir a diferença. Precisa do Claude Code instalado, como a aula 0.0 ensina, e de uma {{nuvem}} que você já use no celular, como OneDrive ou Google Drive. Para gerar o `.docx` e o `.pdf`, o Claude pode precisar instalar uma {{biblioteca}}; o pedido abaixo já manda ele dizer o que instalou. Pelo app: no app do Claude, no celular ou na web, você pode fazer o mesmo pedido e baixar o Word e o PDF na própria conversa; o que não dá é salvar direto numa pasta do PC, então os passos com o Explorador ficam de fora. Este laboratório foi escrito a partir do que o Claude Code costuma fazer; como ele conversa, as frases exatas podem variar. Não foi {{rodar|rodado}} de ponta a ponta antes de publicar.",
          "passos": [
            {
              "faz": "Crie uma pasta fora do OneDrive, como C:\\Projetos\\estudo. Se o caminho da pasta tiver \"OneDrive\" no nome, ela está sincronizada: escolha outro lugar.",
              "espera": "A pasta existe e está vazia."
            },
            {
              "faz": "Abra o Claude Code dentro dessa pasta.",
              "espera": "O Claude Code fica esperando um pedido, já dentro dessa pasta."
            },
            {
              "faz": "Cole este pedido. Se ele pedir permissão para criar arquivos, aceite. Se disser que precisa instalar uma biblioteca, peça o nome e a página dela no {{pypi|PyPI}}, e aceite só se o nome bater: a aula 4.1 ensina a conferir.",
              "cola": "Crie uma folha de estudos curta sobre juros compostos, com um exemplo numérico, em três arquivos nesta pasta: estudo.docx, estudo.pdf e estudo.html. O HTML precisa ser autocontido, sem nada buscado de fora, e se adaptar à largura da tela. No fim, me diga o caminho completo de cada arquivo e, se instalou alguma biblioteca para gerar o .docx ou o .pdf, o nome de cada uma.",
              "espera": "O Claude escreve o texto, cria os três arquivos e responde com três {{caminho|caminhos}}, parecidos com C:\\Projetos\\estudo\\estudo.pdf, e com o nome de qualquer biblioteca que tenha instalado."
            },
            {
              "faz": "Abra a pasta no {{explorador}}.",
              "espera": "Três arquivos com o mesmo nome e extensões diferentes: .docx, .pdf e .html. Se as extensões não aparecerem, a aula 0.1 mostra como ligar."
            },
            {
              "faz": "Dê dois cliques no estudo.html.",
              "espera": "O navegador abre a página, mesmo sem internet."
            },
            {
              "faz": "Puxe a borda da janela do navegador para estreitá-la.",
              "espera": "O texto se reorganiza sozinho numa coluna mais estreita, sem cortar nada e sem pedir zoom."
            },
            {
              "faz": "No Explorador, copie os três arquivos para a pasta do OneDrive ou do Google Drive.",
              "espera": "Os três aparecem na pasta da nuvem e, depois de alguns segundos, a nuvem termina de sincronizar."
            },
            {
              "faz": "No celular, abra o app do OneDrive ou do Google Drive, na pasta para onde copiou os arquivos.",
              "espera": "Os três arquivos aparecem na lista."
            },
            {
              "faz": "Toque no estudo.pdf.",
              "espera": "A página aparece inteira e encolhida: para ler, você dá zoom e arrasta."
            },
            {
              "faz": "Volte à lista e toque no estudo.docx.",
              "espera": "O Word abre num app de edição ou numa pré-visualização, e a aparência pode mudar um pouco em relação ao PC."
            },
            {
              "faz": "Volte à lista e toque no estudo.html.",
              "espera": "No Android, a página pode abrir direto, ou aparecer como um texto cheio de marcações. No iPhone, a pré-visualização, a mesma do app Arquivos, mostra a página sem o que depende de JavaScript, como botões e exercícios. Este passo não foi testado em aparelho."
            },
            {
              "faz": "No Android, se apareceu o texto cheio de marcações, toque em \"Abrir com\" e escolha o Chrome.",
              "espera": "A página abre no Chrome e cabe na tela, sem zoom. Se ela já tinha aberto direto, ou se o seu celular é um iPhone, só marque este passo. Este passo não foi testado em aparelho."
            }
          ],
          "errado": "se o Claude disser que não consegue criar o `.docx` ou o `.pdf`, peça: \"me diga o que falta e como resolver\". Se ele instalou alguma biblioteca, anote o nome que ele disse: a aula 4.1 ensina a conferir uma. Se o HTML continuar aparecendo como código no celular: no Android, use \"Abrir com\" e escolha o Chrome; no iPhone, a pré-visualização do app Arquivos mostra a página sem os exercícios, então teste a parte interativa no PC. Os dois caminhos do celular não foram testados em aparelho."
        }
      ],
      [
        "aprofundamento",
        {
          "tempo": 5,
          "blocos": [
            [
              "h3",
              "Por que o Word desanda de um computador para outro"
            ],
            [
              "p",
              "A troca de fonte é a causa mais comum, e o efeito se espalha. Quando o computador do outro lado não tem a fonte que o arquivo pede, o programa escolhe uma parecida, e as letras ficam um pouco mais largas ou mais estreitas. Um parágrafo que terminava no fim da página passa para a seguinte, a tabela quebra no meio, a figura que estava ao lado do texto cai lá embaixo. O arquivo não mudou em nada; o resultado da montagem é que mudou. O mesmo acontece entre versões diferentes do Word, e entre o Word e o Google Docs, que montam a página cada um do seu jeito."
            ],
            [
              "p",
              "Há também o risco de edição. Um `.docx` editado e devolvido não mostra o que mudou, a menos que o controle de alterações esteja ligado, e quem edita pode simplesmente desligá-lo. Para um valor fechado, é o pior dos três formatos."
            ],
            [
              "h3",
              "Uma proposta em PDF, do começo ao fim"
            ],
            [
              "p",
              "Você pede ao Claude \"crie proposta.pdf com a mesma tabela de preços\". Ele gera o arquivo, você abre e confere. Manda por e-mail; o cliente abre no celular e vê exatamente a página que você viu, com a tabela inteira e os valores no lugar, só que pequena: ele dá zoom para ler cada linha. Se quiser mudar um valor, precisa de um programa de edição de PDF, e, se a proposta estiver assinada digitalmente, a mudança aparece como alteração feita depois da assinatura. A proposta chegou intacta; a leitura é que deu mais trabalho. No mercado, proposta e contrato vão em PDF assinado por esse motivo."
            ],
            [
              "h3",
              "Um guia em HTML, do começo ao fim"
            ],
            [
              "p",
              "Você pede \"crie guia.html com o resumo da matéria e uma pergunta de assinalar no fim\". O Claude cria o arquivo; você dá dois cliques, e o navegador abre a página com a pergunta funcionando: você toca numa alternativa, e a explicação aparece. No PC, o texto ocupa uma coluna larga; quando você estreita a janela, ele se empilha. Para ler no celular, você copia o arquivo para a {{nuvem}} e abre pelo navegador do celular, e a página cabe na tela sem zoom."
            ],
            [
              "p",
              "O detalhe do autocontido pesa aqui. Uma página que busca de fora uma fonte, um vídeo ou o JavaScript que monta o conteúdo depende da internet para essas partes, e uma página montada inteira por JavaScript buscado de fora pode abrir vazia sem conexão. O texto escrito direto no arquivo sempre aparece. Pedir \"autocontido\" faz o Claude pôr tudo dentro do próprio `.html`."
            ],
            [
              "p",
              "No celular, abrir um `.html` direto do app da nuvem nem sempre funciona: no Android, ele pode aparecer como texto cheio de marcações, e o caminho é tocar em \"Abrir com\" e escolher o Chrome; no iPhone, a pré-visualização mostra a página sem o que depende de JavaScript, como botões e exercícios."
            ],
            [
              "h3",
              "O que tem dentro de um .docx"
            ],
            [
              "p",
              "Um arquivo `.docx` é, na verdade, um {{zip|ZIP}} disfarçado. Se você renomear uma cópia de `proposta.docx` para `proposta.zip` e abrir, vai ver pastas dentro, e um arquivo chamado `word/document.xml` com o texto todo cercado de marcações. O Excel `.xlsx` é igual. É por isso que o Claude consegue ler e escrever esses arquivos: por baixo, é texto, embora ele precise de uma {{biblioteca}} para desempacotar e montar o resultado."
            ],
            [
              "h3",
              "PDF/A, o PDF para arquivar"
            ],
            [
              "p",
              "O PDF tem um primo chamado PDF/A, feito para guardar documentos por décadas: ele obriga as fontes a irem dentro do arquivo e proíbe conteúdo que dependa de programa externo. Órgãos públicos costumam exigir esse formato. O PDF comum também pode ter formulários para preencher e links que funcionam, mais um ponto em que ele se afasta da ideia de foto."
            ],
            [
              "h3",
              "As três linguagens de uma página"
            ],
            [
              "p",
              "Uma página de verdade usa três linguagens juntas: o HTML diz o que cada coisa é, o {{css|CSS}} diz como ela aparece (cor, tamanho, colunas) e o JavaScript diz como ela se comporta quando você toca. É o CSS que faz as três colunas do PC virarem uma no celular. Neste curso, você só vai ler as duas últimas, até o módulo 15."
            ],
            [
              "h3",
              "Excel e Markdown, com um exemplo de cada"
            ],
            [
              "p",
              "No Excel, cada célula guarda um valor ou uma fórmula, e o programa recalcula tudo quando algo muda: numa tabela de parcelas de um empréstimo, mudar a taxa refaz todas as linhas sozinha. O Markdown usa `#` para título e `**` para negrito; é o formato que o Obsidian usa, e a IA lê bem porque não tem nada escondido: o que você vê no arquivo é tudo o que existe nele. A lista de regras que você quer que o Claude siga em todo projeto é trabalho de Markdown."
            ],
            [
              "p",
              "O contrário dá errado. Markdown não guarda cor, coluna nem posição, então não serve para um layout caprichado. E célula não é página: texto corrido no Excel fica cortado e difícil de ler."
            ],
            [
              "h3",
              "Mais perguntas de quem está começando"
            ],
            [
              "lista",
              [
                "**Custa?** Os três formatos são abertos. O Word é um programa pago, mas o `.docx` abre em programas gratuitos, como o Google Docs e o LibreOffice, no PC.",
                "**O que se perde numa conversão?** O pedido é simples, como \"converta estudo.docx para PDF\", mas cada direção perde algo: de PDF para Word, o layout costuma desandar; de HTML para PDF, botões e buscas deixam de funcionar, porque a página vira uma foto.",
                "**Como sei em que formato um arquivo está?** Pelo final do nome, a {{extensao|extensão}}, que a aula 0.2 explica. O Windows esconde as extensões de fábrica, e a aula 0.1 mostra como ligar.",
                "**O Claude consegue criar os três?** Consegue, e também converte entre eles. Se ele disser que falta alguma coisa, peça para explicar o que falta e como resolver."
              ]
            ]
          ]
        }
      ],
      [
        "fontes",
        [
          [
            "Aprendendo desenvolvimento web, MDN",
            "https://developer.mozilla.org/pt-BR/docs/Learn_web_development",
            "comunidade",
            "31/10/2026",
            "pt"
          ],
          [
            "Criar e editar arquivos com o Claude, Anthropic",
            "https://support.claude.com/pt/articles/12111783-criar-e-editar-arquivos-com-claude",
            "oficial",
            "01/11/2026",
            "pt"
          ],
          [
            "Salvar ou converter para PDF, Microsoft",
            "https://support.microsoft.com/pt-br/office/salvar-ou-converter-para-pdf-ou-xps-no-office-para-windows-d85416c5-7d77-4fd6-a216-6f4bf7c7c110",
            "oficial",
            "31/10/2026",
            "pt"
          ],
          [
            "Getting Started, Markdown Guide",
            "https://www.markdownguide.org/getting-started/",
            "comunidade",
            "31/10/2026"
          ]
        ]
      ]
    ],
    "fixar": {
      "p": "Qual frase resume melhor esta aula?",
      "o": [
        [
          "Word para escrever, PDF para entregar e HTML para abrir no navegador, com interação",
          "Isso. Cada formato tem o seu trabalho."
        ],
        [
          "Na dúvida, prefira o PDF: ele abre igual em qualquer aparelho e é o mais fácil de ler",
          "Abre igual, mas é o pior dos três para ler em tela pequena, e o mais difícil de editar."
        ],
        [
          "O HTML é para sites publicados na internet; para arquivos no seu PC, use Word ou PDF",
          "Um arquivo HTML abre no navegador direto do seu PC, sem internet nem publicação. Publicar só é preciso para outras pessoas abrirem por um link."
        ]
      ],
      "c": 0
    },
    "prova": [
      {
        "p": "Qual formato mantém a mesma aparência em qualquer aparelho?",
        "o": [
          [
            "Word",
            "O Word monta a página na hora de abrir, com as fontes e a versão daquele computador."
          ],
          [
            "PDF",
            "Isso. O PDF guarda a posição de cada letra na página."
          ],
          [
            "HTML",
            "O HTML se adapta à tela: a aparência muda de propósito."
          ]
        ],
        "c": 1
      },
      {
        "p": "Qual formato se adapta ao tamanho da tela, se for bem feito?",
        "o": [
          [
            "Word",
            "O Word monta páginas de tamanho definido, e o resultado varia de um aparelho para outro; o app do celular pode reorganizar o texto, mudando a aparência."
          ],
          [
            "PDF",
            "A página do PDF encolhe inteira para caber; não se reorganiza."
          ],
          [
            "HTML",
            "Isso. Quem desenha o HTML é o navegador, que reorganiza tudo conforme a largura da tela."
          ]
        ],
        "c": 2
      }
    ],
    "tutor": [
      [
        "Por que o Word muda de um PC para outro?",
        "Porque o Word monta a página na hora de abrir, usando as fontes e a versão daquele computador. Se a fonte não existir ali, ele troca por outra, e o texto muda de lugar. Quando a aparência precisa ficar igual, salve em PDF."
      ],
      [
        "Posso mandar HTML por e-mail?",
        "Pode, como anexo, e quem recebe abre no navegador. Mas alguns serviços de e-mail bloqueiam esse tipo de anexo por segurança. Se a pessoa só precisa ler, um PDF costuma dar menos trabalho; se ela precisa interagir, publique a página e mande o link."
      ],
      [
        "O que é assinatura digital?",
        "Um registro eletrônico preso ao arquivo, que diz quem assinou e quando. Se alguém mudar o arquivo depois, a assinatura acusa. Ela não impede a edição; denuncia. Serve para contratos e propostas em PDF."
      ]
    ]
  },
  "0-4": {
    "tempo": 36,
    "peso": "simples",
    "video": "a0-4",
    "videoTipo": "relembrar",
    "opcional": false,
    "abertura": "Você já abriu um {{csv|CSV}} e viu tudo espremido numa coluna só, ou pediu uma tabela ao Claude e recebeu linhas cheias de barras verticais. São três {{formato|formatos}} para guardar dados (Excel, CSV e {{markdown|Markdown}}), cada um bom num trabalho, e esta aula mostra quando pedir cada um.",
    "blocos": [
      [
        "h2",
        "Para que serve"
      ],
      [
        "p",
        "Boa parte do que você vai pedir ao {{claude-code}} envolve dados em tabela: clientes, parcelas de um empréstimo, notas de uma matéria. Se você pedir o formato errado, o {{arquivo}} até abre, mas dá trabalho: as contas não recalculam, os acentos quebram, as colunas se misturam, ou a IA gasta muito mais para ler."
      ],
      [
        "p",
        "Os três formatos desta aula cobrem quase tudo: o Excel, para contas; o CSV, para levar dados de um {{programa}} a outro, inclusive até a IA; e o Markdown, para texto com estrutura, o formato que o Claude lê e escreve com mais naturalidade."
      ],
      [
        "h2",
        "A explicação com analogia"
      ],
      [
        "p",
        "Pense numa receita de bolo guardada de três jeitos. O Excel é a cozinha montada: tem balança, timer e forno, e faz as contas sozinho quando você muda a quantidade de ovos. O CSV é a lista de ingredientes num papel, um por linha, com as medidas separadas por um sinal combinado: qualquer pessoa lê, qualquer cozinha usa. O Markdown é a receita escrita num caderno, com título, subtítulos e marcadores: organizada para ler, sem nenhuma máquina."
      ],
      [
        "quebra",
        "Um papel com a lista não muda sozinho; um CSV, quando o Excel abre e salva de volta, pode mudar: zeros à esquerda somem, números longos viram notação científica, acentos quebram. E o caderno só fica bonito num programa que entende as marcações do Markdown; no Bloco de Notas, você vê os símbolos crus."
      ],
      [
        "h2",
        "Como funciona"
      ],
      [
        "h3",
        "Excel (.xlsx): a planilha que faz contas"
      ],
      [
        "p",
        "Uma planilha do Excel é feita de células, em linhas (1, 2, 3) e colunas (A, B, C). Cada célula guarda um valor ou uma fórmula, como `=B2*1,1`, que o Excel recalcula toda vez que algo muda. Um arquivo pode ter várias abas, cores e gráficos. É o lugar certo para uma tabela de parcelas em que mudar a taxa refaz todas as linhas."
      ],
      [
        "p",
        "Por baixo, o `.xlsx` não é uma tabela: é um pacote {{zip|ZIP}} com vários arquivos dentro. Por isso, aberto no Bloco de Notas, ele vira uma sopa de símbolos, e a IA não o lê direto: o Claude precisa de uma {{biblioteca}} que abra o pacote, e nesse caminho fórmulas e formatação podem se perder. Num teste, três linhas de dados ocuparam 10.149 {{byte|bytes}} em `.xlsx` e 107 em CSV."
      ],
      [
        "h3",
        "CSV (.csv): a tabela em texto puro"
      ],
      [
        "p",
        "O CSV é uma tabela escrita como {{texto-puro|texto puro}}: cada linha do arquivo é uma linha da tabela, e um {{separador}} divide as colunas. Não há fórmula, cor nem aba: só os valores. Este é o arquivo de teste da aula, lido pelo {{comando}} `Get-Content` do {{powershell|PowerShell}}, numa saída real; aberto no Excel, ele virou quatro colunas, de A a D:"
      ],
      [
        "saida",
        "Cliente;Cidade;Ação;Valor\nJoão Araújo;São Paulo;Compra;1500\nInês Conceição;Maceió;Venda;980"
      ],
      [
        "p",
        "O nome vem do inglês \"valores separados por vírgula\", mas no Brasil o separador mais comum é o ponto e vírgula, porque a vírgula já separa os decimais. O Excel não lê o separador do arquivo: usa o das configurações de região do Windows. Se o arquivo usa um e o Excel espera o outro, tudo cai na coluna A. O conserto é importar pela guia Dados, opção Texto/CSV, e escolher o separador."
      ],
      [
        "p",
        "Duas armadilhas mais. Os acentos: o arquivo do teste foi gravado em {{utf8|UTF-8}} com {{bom|BOM}}, uma marca invisível no começo que avisa o Excel de como ler o texto; sem ela, \"Ação\" vira \"AÃ§Ã£o\", e a aula 0.4b explica por quê. E o Excel \"ajuda\" demais: ao abrir um CSV, tira zeros à esquerda (o CEP 01310 vira 1310), transforma números longos em notação científica e pode trocar textos por datas. Abrir para olhar é seguro; salvar por cima grava essas mudanças."
      ],
      [
        "h3",
        "Markdown (.md): texto com marcações leves"
      ],
      [
        "p",
        "O Markdown é texto puro com algumas marcações combinadas: `#` no começo da linha faz um título, `**palavra**` faz negrito, um hífen faz um item de lista, e barras verticais com uma linha de hífens fazem uma tabela. Num programa que entende essas marcações, como o Obsidian, o {{github|GitHub}} ou o chat do Claude, elas viram formatação; no Bloco de Notas, aparecem cruas, e o texto continua legível."
      ],
      [
        "p",
        "A IA prefere Markdown porque é texto puro, sem nada escondido, e a estrutura fica visível com poucos símbolos, que gastam poucos {{token|tokens}}, a unidade em que a IA lê e cobra: no teste, os mesmos dados ocuparam 149 bytes. E é o formato da casa: o {{claude-md|CLAUDE.md}} e as notas do Obsidian são Markdown. Só não serve para contas, nem para tabelas com milhares de linhas, em que o CSV é mais enxuto."
      ],
      [
        "h3",
        "Qual pedir em cada caso"
      ],
      [
        "tabela",
        {
          "colunas": [
            "Situação",
            "Peça"
          ],
          "linhas": [
            [
              "Parcelas que recalculam quando a taxa muda",
              "Excel (.xlsx)"
            ],
            [
              "Lista para importar em outro sistema ou para o Claude analisar",
              "CSV"
            ],
            [
              "Regras que o Claude deve seguir num projeto",
              "Markdown (.md)"
            ],
            [
              "Tabela para alguém abrir no Excel, com acentos",
              "CSV em UTF-8 com BOM, ou .xlsx"
            ]
          ]
        }
      ],
      [
        "h2",
        "Preveja antes de ver"
      ],
      [
        "prever",
        {
          "pergunta": "O que você acha que aparece quando um programa que entende Markdown, como o Obsidian, mostra este texto? E no Bloco de Notas?",
          "codigo": "# Clientes\n\n| Cliente | Cidade | Valor |\n|---|---|---|\n| João Araújo | São Paulo | 1500 |\n| Inês Conceição | Maceió | 980 |",
          "linguagem": "markdown",
          "resposta": "No Obsidian, um título grande, \"Clientes\", e embaixo uma tabela com três colunas e duas linhas de dados, com bordas: as barras verticais viram as divisões, e a linha de hífens diz que a primeira linha é o cabeçalho. No Bloco de Notas, aparece exatamente o texto acima, com o `#` e as barras, e ainda assim dá para ler. É essa a vantagem: o mesmo arquivo serve para gente e para a IA."
        }
      ],
      [
        "h2",
        "Pare e responda"
      ],
      [
        "pergunta",
        {
          "p": "Você quer mandar a lista de clientes para o Claude analisar e, depois, importar a mesma lista num sistema de cobrança. Qual formato pedir?",
          "o": [
            [
              "Excel, porque guarda fórmulas, cores e várias abas",
              "Nada disso ajuda aqui. Para a IA e para o sistema, o .xlsx precisa ser desempacotado antes, e a formatação se perde."
            ],
            [
              "Markdown, porque é o formato que a IA lê melhor",
              "A IA lê bem, mas o sistema de cobrança espera um arquivo de importação, em geral CSV. O Markdown resolve só metade."
            ],
            [
              "CSV, porque é texto puro que os dois leem bem",
              "Isso. Texto puro, enxuto, que a IA lê direto e o sistema importa."
            ]
          ],
          "c": 2
        }
      ],
      [
        "pergunta",
        {
          "titulo": "Agora duvide",
          "p": "O Claude respondeu: \"Criei clientes.csv usando vírgula entre as colunas, que é o separador do formato, como o próprio nome diz: valores separados por vírgula. Conferi as três linhas, uma a uma. Num Excel em português do Brasil, ele deve abrir com cada informação na sua coluna.\" Essa resposta está certa? Se não, o que está errado?",
          "o": [
            [
              "Está correta: a vírgula é o separador padrão do CSV em qualquer Excel",
              "O Excel usa o separador das configurações de região. No Brasil, costuma ser ponto e vírgula."
            ],
            [
              "No Brasil, o Excel costuma esperar ponto e vírgula, e tudo cai na coluna A",
              "Isso. Peça ponto e vírgula, ou use a importação de Texto/CSV da guia Dados para escolher o separador."
            ],
            [
              "O erro é outro: um CSV não tem colunas, só linhas de texto corrido",
              "Tem colunas, sim: o separador divide cada linha em colunas. O erro está no separador escolhido."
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
            "\"Abri o CSV no Excel e salvei; está igual.\"",
            "O Excel pode ter tirado zeros à esquerda, encurtado números longos e trocado textos por datas. Salve por cima só sabendo o que mudou."
          ],
          [
            "\"Tudo numa coluna só: o arquivo está estragado.\"",
            "Quase sempre é o separador: o arquivo usa vírgula e o Excel espera ponto e vírgula, ou o contrário. Importe pela guia Dados e escolha o separador."
          ],
          [
            "\"Vou guardar os 5 mil clientes numa tabela em Markdown.\"",
            "O Markdown não calcula e fica pesado em tabelas grandes. Para milhares de linhas, peça CSV; deixe o Markdown para tabelas curtas dentro de um texto."
          ],
          [
            "\"O Markdown no Bloco de Notas está quebrado.\"",
            "Os símbolos crus são normais. Num programa que entende Markdown, eles viram título, negrito e tabela."
          ],
          [
            "\"Mando o .xlsx para a IA e dá na mesma.\"",
            "A IA precisa desempacotar o .xlsx com uma biblioteca, e fórmulas e formatação podem se perder. Para análise, mande CSV."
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
          "p": "Quando usar Excel, CSV e Markdown?",
          "r": [
            "Excel: contas que recalculam, várias abas e formatação.",
            "CSV: levar dados de um programa a outro, inclusive à IA.",
            "Markdown: notas, regras e textos com estrutura, que a IA lê bem."
          ]
        }
      ],
      [
        "lembrar",
        {
          "p": "Por que a IA prefere CSV e Markdown ao .xlsx?",
          "r": [
            "São texto puro: o que está no arquivo é tudo o que existe nele.",
            "O .xlsx é um pacote ZIP com vários arquivos dentro, que precisa ser desempacotado.",
            "Menos bytes e menos tokens para dizer a mesma coisa."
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
          "titulo": "O mesmo dado no Bloco de Notas, no Excel e em Markdown",
          "lugar": "No PC, com o Claude Code, o Excel e o Bloco de Notas",
          "tempo": "20 minutos",
          "antes": "Você vai pedir ao Claude Code um CSV pequeno, com acentos, gravado em UTF-8 com BOM; abrir o mesmo arquivo no Bloco de Notas e no Excel; salvar uma cópia em .xlsx e ver o que o Bloco de Notas mostra dela; e pedir a mesma tabela em Markdown. Precisa do Claude Code e da pasta `C:\\Projetos\\estudo` (aula 0.0), das extensões à mostra (aula 0.1) e do Excel. Sem Excel, abra o CSV no Google Planilhas pelo navegador, que pergunta o separador ao importar, e pule os passos do .xlsx; esse caminho não foi testado. Pelo app: os pedidos funcionam no {{app-desktop|app desktop}}, aba Code, na mesma pasta. O arquivo, a leitura no PowerShell, o Excel e o Bloco de Notas foram testados de verdade com um arquivo igual ao deste laboratório; a conversa com o Claude Code não foi {{rodar|rodada}} de ponta a ponta (não testado), e as frases dele vão variar.",
          "passos": [
            {
              "faz": "Abra o {{terminal}}: aperte as teclas Windows e X juntas e escolha Terminal (em alguns PCs, Windows PowerShell).",
              "espera": "Abre uma janela com uma linha parecida com PS C:\\Users\\SeuNome>."
            },
            {
              "faz": "Cole este comando e aperte Enter.",
              "cola": "cd C:\\Projetos\\estudo",
              "espera": "O começo da linha muda para PS C:\\Projetos\\estudo>."
            },
            {
              "faz": "Digite claude e aperte Enter.",
              "cola": "claude",
              "espera": "O Claude Code abre nessa pasta."
            },
            {
              "faz": "Cole este pedido e aperte Enter. Se ele pedir {{permissao|permissão}}, aceite.",
              "cola": "Crie nesta pasta o arquivo clientes.csv, gravado em UTF-8 com BOM, com estas três linhas exatas, sem mudar nada:\nCliente;Cidade;Ação;Valor\nJoão Araújo;São Paulo;Compra;1500\nInês Conceição;Maceió;Venda;980\nDepois confira os três primeiros bytes do arquivo e me diga quais são.",
              "espera": "Ele cria o arquivo e diz que os três primeiros bytes são EF BB BF: é a marca BOM. Se ele disser outra coisa, peça: \"regrave clientes.csv em UTF-8 com BOM\"."
            },
            {
              "faz": "Cole este pedido e aperte Enter.",
              "cola": "Rode no Windows PowerShell o comando Get-Content .\\clientes.csv e me mostre a saída exata, sem resumir.",
              "saida": "Cliente;Cidade;Ação;Valor\nJoão Araújo;São Paulo;Compra;1500\nInês Conceição;Maceió;Venda;980",
              "espera": "As três linhas, com os acentos certos e ponto e vírgula entre as colunas."
            },
            {
              "faz": "Abra o {{explorador|Explorador}} com as teclas Windows e E.",
              "espera": "Abre a janela de pastas do Windows."
            },
            {
              "faz": "Clique num espaço vazio da barra de endereço, no alto do Explorador, cole o caminho abaixo e aperte Enter.",
              "cola": "C:\\Projetos\\estudo",
              "espera": "Aparece o arquivo clientes.csv, com o ícone do Excel se ele estiver instalado."
            },
            {
              "faz": "Clique com o botão direito em clientes.csv e, no menu, escolha Abrir com (Open with), Bloco de Notas (Notepad).",
              "espera": "As mesmas três linhas, em texto puro, com ponto e vírgula. No canto de baixo, à direita, a barra diz UTF-8 with BOM (num Windows em português, UTF-8 com BOM)."
            },
            {
              "faz": "Feche o Bloco de Notas.",
              "espera": "A janela do Bloco de Notas some, e o Explorador continua aberto na pasta estudo."
            },
            {
              "faz": "Dê dois cliques em clientes.csv.",
              "espera": "O Excel abre com cada informação na sua coluna, de A a D, e os acentos certos: Cliente, Cidade, Ação e Valor na primeira linha."
            },
            {
              "faz": "No Excel, abra o menu Arquivo e escolha Salvar como.",
              "espera": "Aparece a tela de salvar, com a pasta e o tipo do arquivo."
            },
            {
              "faz": "No campo do tipo de arquivo, escolha Pasta de Trabalho do Excel (.xlsx); em inglês, Excel Workbook.",
              "espera": "O nome do arquivo passa a terminar em .xlsx, e a pasta continua sendo C:\\Projetos\\estudo."
            },
            {
              "faz": "Clique em Salvar.",
              "espera": "O Excel salva sem reclamar, e o título da janela passa a mostrar clientes.xlsx."
            },
            {
              "faz": "Feche o Excel.",
              "espera": "No Explorador, aparece um arquivo novo, clientes.xlsx, ao lado do clientes.csv."
            },
            {
              "faz": "No Explorador, clique com o botão direito em clientes.xlsx e escolha Abrir com, Bloco de Notas.",
              "espera": "Uma sopa de símbolos e letras de outros alfabetos, e a barra de baixo diz outra {{codificacao|codificação}} (no teste, UTF-16 LE). É o pacote do .xlsx lido como se fosse texto."
            },
            {
              "faz": "Feche o Bloco de Notas sem salvar: se ele perguntar, responda Não salvar.",
              "espera": "A janela some, e o clientes.xlsx continua intacto."
            },
            {
              "faz": "Volte ao Claude Code, cole este pedido e aperte Enter.",
              "cola": "Crie clientes.md com os mesmos dados de clientes.csv, numa tabela em Markdown, e me mostre o conteúdo do arquivo.",
              "espera": "Ele mostra uma tabela com barras verticais e uma linha de hífens embaixo do cabeçalho, como no \"Preveja antes de ver\" desta aula."
            },
            {
              "faz": "No Explorador, clique em Exibir (View) e escolha Detalhes (Details).",
              "espera": "Os arquivos aparecem em lista, com as colunas Nome, Data de modificação, Tipo e Tamanho."
            },
            {
              "faz": "Olhe a coluna Tamanho dos três arquivos.",
              "espera": "clientes.csv e clientes.md aparecem com 1 KB; clientes.xlsx, com cerca de 10 KB. É a mesma informação: no teste, foram 107, 149 e 10.149 bytes."
            }
          ],
          "errado": "se o Excel puser tudo na coluna A, ele espera vírgula como separador, o que é comum num Windows com a região dos Estados Unidos: no Excel, use a guia Dados, Obter Dados, Do Arquivo, Do Texto/CSV, e escolha Ponto e vírgula como delimitador, ou peça ao Claude a versão com vírgula. Se os acentos aparecerem como AÃ§Ã£o, o arquivo ficou sem a marca BOM: peça \"regrave clientes.csv em UTF-8 com BOM\" e abra de novo; a aula 0.4b explica. Se o Bloco de Notas perguntar se quer salvar o .xlsx, responda que não: salvar ali estraga a planilha. Se o Excel avisar, ao salvar o CSV, que alguns recursos podem se perder, é o aviso normal de que CSV não guarda fórmulas nem cores.",
          "naoTestado": "As respostas do Claude Code (passos 3, 4, 5 e 17) e os cliques no Explorador e no menu do Excel não foram rodados antes de publicar: exigem o Claude Code interativo e a tela do Windows. Foram testados de verdade, com um arquivo igual: a leitura com Get-Content (saída do passo 5), o Bloco de Notas (UTF-8 with BOM e, no .xlsx, UTF-16 LE), o Excel abrindo o CSV em quatro colunas com acentos certos, o .xlsx salvo pelo Excel e os tamanhos. O caminho pelo Google Planilhas não foi testado."
        }
      ],
      [
        "aprofundamento",
        {
          "tempo": 5,
          "blocos": [
            [
              "h3",
              "O .xlsx por dentro, no teste da aula"
            ],
            [
              "p",
              "Uma planilha com só três linhas (o cabeçalho e dois clientes) foi salva pelo Excel e aberta como ZIP. Dentro havia dez arquivos, entre eles `xl/worksheets/sheet1.xml` (as células), `xl/sharedStrings.xml` (os textos) e `xl/styles.xml` (a formatação). O `sharedStrings.xml` guardava os dez textos da planilha numa lista, e o `sheet1.xml` guardava, em cada célula, só o número do texto nessa lista: a célula A2 dizia \"texto número 4\", e o 4 era João Araújo. É por isso que um programa precisa montar a tabela antes de alguém ler."
            ],
            [
              "p",
              "Aberto no Bloco de Notas, o arquivo do teste apareceu começando por `䭐Ѓ !條Ş`, com letras de outros alfabetos, e a barra de baixo disse UTF-16 LE: o Bloco de Notas tentou adivinhar o tipo de texto e errou, porque aquilo não era texto. Outra consequência: num projeto com {{git|Git}}, que guarda o histórico das mudanças, um `.xlsx` alterado só aparece como \"o arquivo mudou\", sem mostrar o quê. Um CSV mostra linha por linha."
            ],
            [
              "h3",
              "O CSV do teste, célula por célula"
            ],
            [
              "p",
              "Aberto no Excel com dois cliques, o arquivo da aula virou esta tabela, conferida célula por célula:"
            ],
            [
              "tabela",
              {
                "colunas": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "linhas": [
                  [
                    "Cliente",
                    "Cidade",
                    "Ação",
                    "Valor"
                  ],
                  [
                    "João Araújo",
                    "São Paulo",
                    "Compra",
                    "1500"
                  ],
                  [
                    "Inês Conceição",
                    "Maceió",
                    "Venda",
                    "980"
                  ]
                ]
              }
            ],
            [
              "p",
              "A primeira linha costuma trazer os nomes das colunas, como aqui. Não há largura de coluna, negrito nem número formatado: tudo isso o Excel acrescenta na tela, e some quando o arquivo é salvo de volta como CSV."
            ],
            [
              "h3",
              "De onde vem o separador"
            ],
            [
              "p",
              "O Excel usa o separador das configurações de região do Windows, ou o do próprio Excel, quando a opção de usar os separadores do sistema está desligada. Em português do Brasil, costuma ser ponto e vírgula, porque o número 1500,50 já usa a vírgula; num Windows com a região dos Estados Unidos, vírgula. No teste da aula, o mesmo arquivo gravado com vírgulas abriu com cada linha inteira numa célula só, porque aquele Excel esperava ponto e vírgula. O caminho completo da importação é guia Dados, Obter Dados, Do Arquivo, Do Texto/CSV: ela mostra como os dados vão ficar antes de carregar e deixa escolher o delimitador. O Google Planilhas, pelo {{navegador}}, pergunta o separador na hora de importar."
            ],
            [
              "p",
              "Quando um valor contém o próprio separador, ele vai entre aspas: `\"Silva; Filho\";São Paulo`. Sem as aspas, o ponto e vírgula do nome abriria uma coluna a mais. Existe ainda o TSV, que usa a tecla Tab como separador e evita essa confusão."
            ],
            [
              "h3",
              "O que o Excel muda num CSV"
            ],
            [
              "p",
              "Ao abrir um CSV, o Excel tenta adivinhar o tipo de cada coluna, e a Microsoft documenta esse comportamento. Um código de 16 dígitos vira algo como 1,23E+15, em notação científica, e os dígitos do fim se perdem; um CEP perde o zero da frente; um texto como 1-2 pode virar uma data. Na tela, é só aparência. O problema é salvar o CSV por cima: aí as mudanças ficam gravadas, e o original some. Se isso já aconteceu, recupere uma cópia anterior ou peça o arquivo de novo."
            ],
            [
              "h3",
              "Markdown: onde mais ele aparece"
            ],
            [
              "p",
              "Além do Obsidian e do GitHub, o {{vs-code|VS Code}} mostra Markdown formatado, as {{skill|skills}} do Claude Code são escritas em Markdown, e o próprio Claude responde em Markdown no chat: os títulos e listas que você vê ali são essas marcações já desenhadas. No teste, a tabela em Markdown ocupou 149 bytes, perto dos 107 do CSV e longe dos 10.149 do `.xlsx`. O que o Markdown não faz é layout caprichado, com cores e colunas lado a lado: para isso existe o HTML, da aula 0.3."
            ],
            [
              "h3",
              "Quando usar e quando não usar cada um"
            ],
            [
              "lista",
              [
                "**Excel:** use para contas que recalculam, várias abas, gráficos e quando quem recebe trabalha no Excel. Evite para mandar dados a outro programa ou à IA, para guardar dados num projeto com Git e para tabelas que só precisam ser lidas.",
                "**CSV:** use para exportar e importar dados entre sistemas, mandar uma tabela para a IA analisar e guardar dados num projeto com Git. Evite quando precisa de fórmula, várias abas ou formatação, e quando o destino é uma pessoa que vai trabalhar na planilha.",
                "**Markdown:** use para notas, resumos, regras para o Claude, documentação e tabelas curtas dentro de um texto. Para dados pequenos, também serve para mandar ao Claude analisar. Evite para contas, tabelas com milhares de linhas e layout caprichado."
              ]
            ],
            [
              "h3",
              "Mais perguntas de quem está começando"
            ],
            [
              "lista",
              [
                "**Se eu salvar o CSV no Excel, ele vira .xlsx?** Não. Ele continua CSV, sem fórmulas nem cores; o Excel até avisa que alguns recursos podem se perder. Para virar planilha, use Salvar como e escolha Pasta de Trabalho do Excel.",
                "**Preciso instalar algo para Markdown?** Não. O Bloco de Notas abre; o Obsidian e o VS Code, que são gratuitos, mostram formatado.",
                "**E o Google Planilhas?** Abre CSV e .xlsx pelo navegador, e pergunta o separador ao importar.",
                "**E o {{json|JSON}}?** É outro formato de texto, mais usado entre programas. Ele aparece no módulo 2."
              ]
            ]
          ]
        }
      ],
      [
        "fontes",
        [
          [
            "Abrir arquivos CSV UTF-8 corretamente no Excel (com BOM, ou pela guia Dados), Microsoft",
            "https://support.microsoft.com/pt-br/excel/opening-csv-utf-8-files-correctly-in-excel",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Importar ou exportar arquivos de texto (.txt ou .csv): separador de lista e configurações de região, Microsoft",
            "https://support.microsoft.com/pt-br/excel/get-started/import-or-export-text-txt-or-csv-files",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Manter os zeros à esquerda e números grandes, Microsoft",
            "https://support.microsoft.com/pt-br/excel/keeping-leading-zeros-and-large-numbers",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Memória do Claude Code (o CLAUDE.md é um arquivo Markdown), Claude Code",
            "https://code.claude.com/docs/pt/memory",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Markdown Guide, sintaxe básica",
            "https://www.markdownguide.org/basic-syntax/",
            "comunidade",
            "02/11/2026"
          ],
          [
            "Markdown Guide, sintaxe estendida (tabelas)",
            "https://www.markdownguide.org/extended-syntax/",
            "comunidade",
            "02/11/2026"
          ]
        ]
      ]
    ],
    "fixar": {
      "p": "Qual frase resume melhor esta aula?",
      "o": [
        [
          "Excel para contas, CSV para trocar dados e Markdown para texto com estrutura",
          "Isso. Cada formato tem o seu trabalho, e a IA lê melhor os dois de texto puro."
        ],
        [
          "O CSV é a versão leve do Excel e guarda as fórmulas e as abas de um jeito compacto",
          "O CSV não guarda fórmula, aba nem formatação: só os valores, em texto puro."
        ],
        [
          "O Markdown serve para tabelas de qualquer tamanho e substitui o Excel e o CSV",
          "Markdown não calcula e fica pesado em tabelas grandes. Serve para texto com estrutura e tabelas curtas."
        ]
      ],
      "c": 0
    },
    "prova": [
      {
        "p": "Um CSV abriu no Excel com cada linha inteira na coluna A. Qual é a causa mais provável?",
        "o": [
          [
            "O separador do arquivo não é o que aquele Excel espera",
            "Isso. O Excel usa o separador da região; no Brasil, costuma ser ponto e vírgula."
          ],
          [
            "O arquivo está corrompido e precisa ser refeito",
            "O arquivo está inteiro: o Bloco de Notas mostra tudo certo. O problema é o separador."
          ],
          [
            "O Excel não sabe abrir arquivos no formato CSV",
            "O Excel abre CSV. Ele só dividiu as colunas pelo sinal errado."
          ]
        ],
        "c": 0
      },
      {
        "p": "Por que o .xlsx aparece como símbolos sem sentido no Bloco de Notas?",
        "o": [
          [
            "Porque o Excel protege o arquivo com uma senha",
            "Não há senha. O .xlsx simplesmente não é texto."
          ],
          [
            "Porque o arquivo foi gravado com os acentos quebrados",
            "Acento quebrado mostra letras trocadas, não uma sopa de símbolos. O .xlsx nem é texto."
          ],
          [
            "Porque ele é um pacote ZIP, e não um texto puro",
            "Isso. Por dentro há vários arquivos comprimidos, que só um programa sabe montar."
          ]
        ],
        "c": 2
      }
    ],
    "tutor": [
      [
        "Qual separador eu uso no CSV?",
        "Para abrir num Excel em português do Brasil, ponto e vírgula. Para outro sistema, siga o que ele pede; muitos usam vírgula. Se o Excel puser tudo numa coluna, importe pela guia Dados, De Texto/CSV, e escolha o separador."
      ],
      [
        "Por que a IA prefere Markdown?",
        "Porque é texto puro, com a estrutura visível em poucos símbolos: títulos, listas e tabelas sem formatação escondida. Gasta menos tokens e não precisa de biblioteca para abrir."
      ],
      [
        "O Excel estragou meu CSV. E agora?",
        "Se você não salvou por cima, o original está intacto: feche sem salvar. Se salvou, os zeros à esquerda e os números longos já mudaram no arquivo; recupere uma cópia anterior ou peça o arquivo de novo."
      ]
    ]
  },
  "0-4b": {
    "tempo": 27,
    "peso": "tecnica",
    "video": "a0-4b",
    "videoTipo": "curto",
    "opcional": false,
    "abertura": "Você já abriu um {{arquivo}} e, no lugar de \"Ação\", leu \"AÃ§Ã£o\", ou viu um losango com interrogação onde devia haver um \"ç\". Nada foi apagado: o texto foi gravado com uma {{codificacao|codificação}} e lido com outra, e esta aula mostra como reconhecer qual foi o erro e o que pedir ao {{claude-code}}.",
    "blocos": [
      [
        "h2",
        "Para que serve"
      ],
      [
        "p",
        "Português tem acento, e o Windows ainda convive com {{programa|programas}} que leem texto do jeito antigo. Juntando as duas coisas, o acento quebra onde você mais trabalha: um {{csv|CSV}} aberto no Excel, um arquivo lido no {{powershell|PowerShell}}, uma lista exportada de um sistema antigo. E o Claude Code entra nessa história: no teste feito para esta aula, a {{ferramenta}} com que ele cria arquivos gravou um CSV em {{utf8|UTF-8}} sem a marca {{bom|BOM}}, e o PowerShell 5.1 mostrou \"AÃ§Ã£o\" ao ler o arquivo."
      ],
      [
        "p",
        "Quem entende a causa lê o sintoma, sabe se o arquivo está estragado ou só foi lido do jeito errado, e resolve com um pedido de uma frase, em vez de \"conserta os acentos\"."
      ],
      [
        "h2",
        "A explicação com analogia"
      ],
      [
        "p",
        "Pense numa mensagem cifrada. Quem escreve troca cada letra por um número usando uma tabela; quem lê usa a tabela para voltar dos números às letras. Se os dois usam a mesma tabela, a mensagem chega perfeita. Se o leitor usa outra, os números são os mesmos, mas as letras saem trocadas. A codificação é essa tabela, e o BOM é um bilhete no começo da carta dizendo qual tabela foi usada."
      ],
      [
        "quebra",
        "Numa cifra de verdade, quem não tem a tabela não entende nada. Aqui, as letras sem acento têm o mesmo número em quase todas as tabelas, então o texto sai quase certo e só os acentos estragam, o que engana: parece defeito do arquivo, e não é. E o bilhete às vezes atrapalha: alguns programas não o reconhecem e mostram três símbolos estranhos no começo."
      ],
      [
        "h2",
        "Como funciona"
      ],
      [
        "h3",
        "No disco, texto é número"
      ],
      [
        "p",
        "Um arquivo de texto é uma sequência de {{byte|bytes}}, números de 0 a 255. Para as letras sem acento, quase todas as tabelas concordam: \"A\" é 41, \"o\" é 6F (os números aparecem em hexadecimal, o jeito compacto que o Windows usa para mostrar bytes). O {{comando}} `Format-Hex` do PowerShell mostra os bytes de um arquivo e, à direita, tenta ler cada byte como uma letra. Saída real das duas primeiras linhas de um CSV gravado em UTF-8 sem BOM:"
      ],
      [
        "saida",
        "00000000   43 6C 69 65 6E 74 65 3B 43 69 64 61 64 65 3B 41  Cliente;Cidade;A\n00000010   C3 A7 C3 A3 6F 3B 56 61 6C 6F 72 0D 0A 4A 6F C3  Ã§Ã£o;Valor..JoÃ"
      ],
      [
        "p",
        "\"Ação\" no arquivo são os bytes `41 C3 A7 C3 A3 6F`: o ç ocupa dois (`C3 A7`), e o ã, outros dois (`C3 A3`). E a coluna da direita, que lê um byte por letra, já mostra o defeito que você conhece: `AÃ§Ã£o`. O arquivo está certo; quem leu um byte por vez é que errou."
      ],
      [
        "h3",
        "UTF-8, a tabela de hoje, e ANSI, a tabela antiga do Windows"
      ],
      [
        "p",
        "O UTF-8 é a codificação que o mundo usa hoje: a web, o {{vs-code|VS Code}} e o PowerShell 7 gravam nele. Letras sem acento ocupam um byte; as acentuadas do português, dois; os emojis, quatro."
      ],
      [
        "p",
        "A {{ansi|ANSI}} é o nome que o Windows dá à tabela antiga do sistema, no Brasil a Windows-1252: um byte por letra, com o ç em `E7` e o ã em `E3`. O Windows PowerShell 5.1, o que já vem com o Windows, usa essa tabela sempre que não tem outra pista."
      ],
      [
        "h3",
        "Por que Ação vira AÃ§Ã£o, e o losango"
      ],
      [
        "p",
        "Um arquivo gravado em UTF-8 e lido como ANSI troca cada letra acentuada por duas: o primeiro byte, `C3`, vira Ã, e o segundo vira um símbolo. \"São\" vira \"SÃ£o\"; \"Araújo\" vira \"AraÃºjo\". Regra prática: **Ã seguido de um símbolo quer dizer UTF-8 lido como ANSI.**"
      ],
      [
        "p",
        "O caminho contrário dá outro sintoma. Os bytes `E7` e `E3` do ANSI não formam nada válido em UTF-8, e o programa põe no lugar um losango com interrogação: \"Ação\" vira `A��o`. Regra prática: **losango com interrogação quer dizer ANSI lido como UTF-8.** Nos dois casos, o arquivo está inteiro; a leitura é que usou a tabela errada."
      ],
      [
        "h3",
        "O BOM: o bilhete no começo do arquivo"
      ],
      [
        "p",
        "O BOM são três bytes, `EF BB BF`, gravados antes do texto para avisar \"este arquivo está em UTF-8\". Programas que entendem não mostram nada; quem lê como ANSI mostra `ï»¿` no começo."
      ],
      [
        "p",
        "Quem precisa do bilhete, no Windows: o Excel, ao abrir um CSV com dois cliques, e o PowerShell 5.1, ao ler um arquivo sem que você diga a codificação. Quem não gosta dele: {{site|sites}}, {{codigo|código}}, o {{git|Git}} e programas do mundo Linux, para os quais os três bytes podem virar lixo no começo do arquivo. A regra: **com BOM para o Excel e para o PowerShell 5.1; sem BOM para site, código e Git.**"
      ],
      [
        "h3",
        "Onde isso aparece no seu PC, e o conserto de cada um"
      ],
      [
        "p",
        "**No PowerShell 5.1.** O comando `Get-Content` lê como ANSI quando o arquivo não tem BOM. O conserto é dizer a codificação: `Get-Content .\\clientes.csv -Encoding UTF8`. O PowerShell 7, que não vem instalado no Windows, já lê UTF-8 sem precisar dessa opção."
      ],
      [
        "p",
        "**No Excel.** Dois cliques num CSV em UTF-8 sem BOM produziram, no teste, \"JoÃ£o AraÃºjo\"; o mesmo conteúdo com BOM abriu certo. Os consertos: pedir o arquivo com BOM, ou importar pela guia Dados, opção Texto/CSV, escolhendo UTF-8 como origem antes de carregar."
      ],
      [
        "p",
        "**No Bloco de Notas.** O do Windows 11 reconhece UTF-8 mesmo sem BOM, e a barra de baixo, no canto direito, diz com que codificação leu: UTF-8, ou UTF-8 with BOM. Isso faz dele o seu detector: se o Bloco de Notas mostra certo, o arquivo está bom, e o problema é de quem leu."
      ],
      [
        "h3",
        "O pedido certo ao Claude"
      ],
      [
        "p",
        "Com o diagnóstico feito, o pedido sai em uma frase. Para um arquivo que vai para o Excel: \"grave clientes.csv em UTF-8 com BOM, porque vou abrir no Excel\". Para ler no PowerShell 5.1: \"use Get-Content com -Encoding UTF8\". Para um arquivo de sistema antigo que aparece com losangos: \"este arquivo parece estar em Windows-1252; converta para UTF-8\". Para páginas, código e arquivos que vão para o Git: \"UTF-8 sem BOM\"."
      ],
      [
        "p",
        "E nunca \"conserte\" os acentos trocando à mão `Ã§` por `ç`: se você salvar a versão quebrada, o erro deixa de ser de leitura e passa a estar gravado no arquivo."
      ],
      [
        "h3",
        "As perguntas que você deve estar se fazendo"
      ],
      [
        "lista",
        [
          "**Perdi meus dados?** Não, enquanto você não salvar por cima a versão quebrada.",
          "**A extensão muda a codificação?** Não. Renomear .csv para .txt não muda nenhum byte."
        ]
      ],
      [
        "h2",
        "Preveja antes de ver"
      ],
      [
        "prever",
        {
          "pergunta": "Um sistema antigo exportou antigo.txt em ANSI (Windows-1252), com a palavra Ação. Você leu o arquivo no PowerShell 5.1 com o comando abaixo, que manda ler como UTF-8. O que você acha que aparece?",
          "codigo": "Get-Content .\\antigo.txt -Encoding UTF8",
          "linguagem": "powershell",
          "resposta": "Aparece `A��o`, saída real do teste. Os bytes `E7` e `E3` não formam nada válido em UTF-8, e o PowerShell põe o losango com interrogação no lugar. Aqui o conserto é o contrário do de costume: ler sem `-Encoding UTF8`, porque o padrão do 5.1 já é ANSI, ou pedir ao Claude para converter o arquivo para UTF-8. Toque nos botões para ver as duas leituras do mesmo arquivo.",
          "vivo": [
            [
              "Ler sem -Encoding",
              "Get-Content .\\antigo.txt",
              "Ação"
            ],
            [
              "Voltar ao original",
              "Get-Content .\\antigo.txt -Encoding UTF8",
              "A��o"
            ]
          ]
        }
      ],
      [
        "h2",
        "Pare e responda"
      ],
      [
        "pergunta",
        {
          "p": "Você abriu um relatório e leu \"SÃ£o Paulo\" no lugar de \"São Paulo\". O que aconteceu?",
          "o": [
            [
              "O texto foi gravado em UTF-8 e lido como ANSI",
              "Isso. O ã ocupa dois bytes em UTF-8, e quem leu um byte por letra mostrou Ã e £."
            ],
            [
              "O texto foi gravado em ANSI e depois lido como UTF-8",
              "Esse caminho dá o losango com interrogação, não as letras com Ã."
            ],
            [
              "O arquivo foi danificado e perdeu os acentos de vez",
              "Nada se perdeu: os bytes estão lá. Lido com a codificação certa, o texto volta ao normal."
            ]
          ],
          "c": 0
        }
      ],
      [
        "pergunta",
        {
          "titulo": "Agora duvide",
          "p": "O Claude respondeu: \"O arquivo está certo: gravei em UTF-8. O que quebrou foi a leitura: o Get-Content do PowerShell 5.1 lê como ANSI quando não há BOM. Use -Encoding UTF8; ou, se for abrir no Excel, eu regravo com BOM.\" Essa resposta está certa? Se não, o que está errado?",
          "o": [
            [
              "Está errada: se aparece AÃ§Ã£o, o arquivo foi gravado errado",
              "O sintoma vem da leitura. O mesmo arquivo aparece certo no Bloco de Notas e com -Encoding UTF8."
            ],
            [
              "Está errada: o BOM serve para o PowerShell 7, não para o Excel",
              "É o contrário: o Excel e o PowerShell 5.1 precisam do BOM; o PowerShell 7 já lê UTF-8 sem ele."
            ],
            [
              "Está correta: o arquivo está bom, e a leitura é que usou ANSI",
              "Isso. O diagnóstico e os dois consertos estão certos. Conferir também é reconhecer quando a resposta está certa."
            ]
          ],
          "c": 2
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
            "\"O Claude estragou os acentos do arquivo.\"",
            "Quase sempre o arquivo está certo e a leitura é que está errada. Abra no Bloco de Notas: se lá aparece certo, o problema é de quem leu."
          ],
          [
            "\"Vou corrigir à mão, trocando Ã§ por ç, e salvar.\"",
            "Salvar a versão quebrada grava o erro no arquivo. Corrija a leitura ou peça a codificação certa."
          ],
          [
            "\"UTF-8 com BOM é sempre melhor.\"",
            "Para o Excel e o PowerShell 5.1, sim. Para site, código, Git e Linux, o BOM pode virar lixo no começo do arquivo."
          ],
          [
            "\"No Bloco de Notas está certo, então no Excel também vai estar.\"",
            "O Bloco de Notas reconhece UTF-8 sem BOM; o Excel, ao abrir com dois cliques, não. Para o Excel, peça o BOM."
          ],
          [
            "\"Renomear o CSV para .txt resolve o acento.\"",
            "A extensão não muda os bytes. O que muda o resultado é a codificação usada para gravar ou para ler."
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
          "p": "Por que Ação vira AÃ§Ã£o?",
          "r": [
            "Em UTF-8, ç e ã ocupam dois bytes cada.",
            "Quem lê como ANSI transforma cada byte numa letra, e o primeiro vira Ã.",
            "Sem BOM, o PowerShell 5.1 e o Excel leem como ANSI."
          ]
        }
      ],
      [
        "lembrar",
        {
          "p": "Qual pedido fazer ao Claude em cada caso?",
          "r": [
            "Arquivo para o Excel: UTF-8 com BOM.",
            "Leitura no PowerShell 5.1: Get-Content com -Encoding UTF8.",
            "Site, código e Git: UTF-8 sem BOM.",
            "Arquivo antigo com losangos: converter de Windows-1252 para UTF-8."
          ]
        }
      ],
      [
        "h2",
        "Laboratório quebrado"
      ],
      [
        "p",
        "Este laboratório pode ser só lido. Se quiser reproduzir o caso no seu PC, use uma {{pasta}} só para ele, como `C:\\Projetos\\quebrado-csv`, e não a `C:\\Projetos\\estudo`: lá, o pedido trocaria sem aviso o `clientes.csv` da aula 0.4. Crie a pasta com `New-Item -ItemType Directory -Force C:\\Projetos\\quebrado-csv`, entre nela com `cd C:\\Projetos\\quebrado-csv`, abra o Claude Code com `claude`, como no laboratório da aula 0.0, e cole este pedido. Depois, feche o Claude Code com `/exit`: o {{terminal}} volta ao PowerShell, na mesma pasta, e aí você cola o comando do quadro abaixo."
      ],
      [
        "codigo",
        {
          "texto": "Crie clientes.csv com estas três linhas, usando a sua ferramenta de criar arquivos, sem rodar comando:\nCliente;Cidade;Ação;Valor\nJoão Araújo;São Paulo;Compra;1500\nInês Conceição;Maceió;Venda;980",
          "linguagem": "texto",
          "rotulo": "pedido ao Claude Code",
          "cola": true
        }
      ],
      [
        "quebrado",
        {
          "titulo": "Laboratório quebrado: o CSV que só quebra no PowerShell",
          "texto": "Alguém pediu ao Claude Code uma lista de clientes em CSV. Ele criou o arquivo com a própria ferramenta de criar arquivos e disse \"pronto\". Para conferir, a pessoa abriu o terminal do Windows PowerShell 5.1 na mesma pasta e rodou o comando abaixo. Os acentos saíram como na saída. No Bloco de Notas, o mesmo arquivo aparece certo. Descubra o motivo antes de ver a causa.",
          "cola": "Get-Content .\\clientes.csv",
          "saida": "Cliente;Cidade;AÃ§Ã£o;Valor\nJoÃ£o AraÃºjo;SÃ£o Paulo;Compra;1500\nInÃªs ConceiÃ§Ã£o;MaceiÃ³;Venda;980",
          "dica": "O arquivo é o mesmo nos dois programas. Olhe o canto de baixo, à direita, do Bloco de Notas: ele diz com que codificação leu. Depois pense no que o Get-Content do PowerShell 5.1 usa quando o arquivo não tem BOM, e repare que cada letra acentuada virou duas, começando por Ã.",
          "resposta": "O arquivo está certo: está em UTF-8 sem BOM, que é o que a ferramenta de criar arquivos do Claude Code gravou no teste, e o Bloco de Notas mostra \"UTF-8\" na barra de baixo. O erro está na leitura: sem BOM, o `Get-Content` do PowerShell 5.1 lê o arquivo como ANSI, um byte por letra, e cada letra acentuada vira duas (Ã e mais um símbolo). Há dois consertos, conforme o destino. Para ler no PowerShell, diga a codificação: `Get-Content .\\clientes.csv -Encoding UTF8`, que no teste mostrou \"Ação\", \"João Araújo\" e \"São Paulo\" certos. Para abrir no Excel, que tem o mesmo problema com dois cliques, peça ao Claude: \"regrave clientes.csv em UTF-8 com BOM\". Não corrija à mão: o arquivo não está estragado."
        }
      ],
      [
        "aprofundamento",
        {
          "tempo": 4,
          "blocos": [
            [
              "h3",
              "A tabela antiga, vista nos bytes"
            ],
            [
              "p",
              "Saída real do `Format-Hex` num arquivo gravado em ANSI com a palavra Ação:"
            ],
            [
              "saida",
              "00000000   41 E7 E3 6F 0D 0A                                Ação.."
            ],
            [
              "p",
              "Quatro bytes para quatro letras, e dois para a quebra de linha. Compare com os seis bytes da mesma palavra em UTF-8. O Windows PowerShell 5.1 é o que o Terminal do Windows 11 abre, se ninguém mudou a configuração, e ele e os programas antigos usam essa tabela sempre que não têm outra pista."
            ],
            [
              "p",
              "No UTF-8, os outros alfabetos ocupam de dois a três bytes por letra: o grego e o árabe, dois; o chinês e o japonês, três. Os emojis ocupam quatro. É por isso que ele cabe qualquer idioma num arquivo só, e é também por isso que, quanto mais longe do alfabeto sem acento, maior o estrago quando a leitura usa a tabela errada."
            ],
            [
              "h3",
              "Os outros símbolos da troca"
            ],
            [
              "p",
              "O losango com interrogação tem nome: é o caractere de substituição, que o programa usa no lugar de bytes que não formam uma letra válida na tabela que ele está usando. Na leitura de UTF-8 como ANSI, o segundo byte de cada letra acentuada vira um símbolo que depende da letra: `A7` é §, `A3` é £, `BA` é º, e é por isso que o ç vira Ã§, o ã vira Ã£ e o ú vira Ãº. O apóstrofo curvo (’), comum em textos copiados da {{internet}}, ocupa três bytes em UTF-8; lido como ANSI, vira `â€™`. Num teste, a palavra inglesa it’s virou `itâ€™s`. Esse defeito tem até nome, mojibake, uma palavra japonesa para \"caracteres transformados\"."
            ],
            [
              "h3",
              "O BOM nos bytes, e a posição da Microsoft"
            ],
            [
              "p",
              "Saída real do começo de um CSV com BOM:"
            ],
            [
              "saida",
              "00000000   EF BB BF 43 6C 69 65 6E 74 65 3B 43 69 64 61 64  ï»¿Cliente;Cidad"
            ],
            [
              "p",
              "Os três primeiros bytes são o bilhete, e a coluna da direita mostra o que um leitor ANSI exibiria: `ï»¿` antes de \"Cliente\". Alguns programas que não reconhecem o BOM tratam esses bytes como parte do primeiro valor, e o nome da primeira coluna deixa de bater. A própria Microsoft recomenda UTF-8 sem BOM para compatibilidade em geral, e com BOM nos {{script|scripts}} com acento que o Windows PowerShell vai {{rodar}}."
            ],
            [
              "h3",
              "O conserto no PowerShell, testado"
            ],
            [
              "p",
              "No teste da aula, o mesmo arquivo que saiu com \"AÃ§Ã£o\" no `Get-Content` comum saiu certo com `-Encoding UTF8`: \"Ação\", \"João Araújo\" e \"São Paulo\". No Excel, com dois cliques no arquivo sem BOM, apareceram também \"SÃ£o Paulo\" e \"InÃªs ConceiÃ§Ã£o\"; a versão com BOM abriu com todos os acentos certos."
            ],
            [
              "h3",
              "Qual PowerShell você usa"
            ],
            [
              "p",
              "O comando `$PSVersionTable.PSVersion` mostra o número. Saída real; 5.1 é o Windows PowerShell:"
            ],
            [
              "saida",
              "Major  Minor  Build  Revision\n-----  -----  -----  --------\n5      1      26100  9711"
            ],
            [
              "p",
              "O `Get-Content` tem apelidos, `cat` e `type`, e todos leem como ANSI quando falta o BOM. Mas o comportamento não é o mesmo em todos os comandos do 5.1: o `Import-Csv`, por exemplo, supõe UTF-8 quando não há BOM, ao contrário do `Get-Content`. E o sinal `>`, que manda a saída de um comando para um arquivo, grava em UTF-16, outra codificação, com dois bytes por letra: o arquivo abre certo no Bloco de Notas, mas pode confundir outros programas. A documentação da Microsoft lista o comportamento de cada comando."
            ],
            [
              "h3",
              "Python e a codificação"
            ],
            [
              "p",
              "O {{python|Python}} 3.12, a versão deste curso, também usa a tabela antiga no Windows: se o programa não disser a codificação, ele grava e lê em ANSI, e o mesmo programa que funciona no Mac de um colega quebra os acentos no seu PC. Por isso, diga sempre a codificação ao abrir um arquivo: `encoding='utf-8'` para arquivo sem BOM, ou `encoding='utf-8-sig'`, que lê os dois tipos e descarta a marca."
            ],
            [
              "h3",
              "Mais consertos"
            ],
            [
              "p",
              "O Salvar como do Bloco de Notas tem uma caixa de codificação, onde dá para escolher UTF-8 com BOM e regravar o arquivo sem passar pelo Claude. A importação de Texto/CSV do Excel mostra uma amostra de como os dados vão ficar, e dá para trocar a origem do arquivo até os acentos aparecerem certos. E, se você usa o mesmo destino toda semana, vale pôr a regra no {{claude-md|CLAUDE.md}} do projeto, como \"CSV sempre em UTF-8 com BOM\", para não repetir o pedido."
            ],
            [
              "p",
              "Quando não pedir BOM: para arquivos que vão para um site ou para um {{servidor}} Linux. Nesses casos, o bilhete pode virar lixo no começo do primeiro valor."
            ],
            [
              "h3",
              "Mais perguntas de quem está começando"
            ],
            [
              "lista",
              [
                "**Por que o Windows não usa UTF-8 em tudo?** Por compatibilidade com programas antigos. O PowerShell 7, os programas novos e a web já usam UTF-8 por padrão.",
                "**Preciso instalar algo?** Não. O conserto está no pedido ao Claude ou numa opção do programa.",
                "**E no celular ou no Mac?** Quase tudo já é UTF-8. O problema é típico do Windows com o Excel e o PowerShell 5.1."
              ]
            ]
          ]
        }
      ],
      [
        "fontes",
        [
          [
            "Funções embutidas: open() (a codificação padrão depende da plataforma), documentação do Python 3.12",
            "https://docs.python.org/3.12/library/functions.html#open",
            "oficial",
            "08/11/2026"
          ],
          [
            "about_Character_Encoding, PowerShell 5.1 (Get-Content lê ANSI sem BOM; UTF8 grava com BOM), Microsoft Learn",
            "https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.core/about/about_character_encoding?view=powershell-5.1",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Get-Content, PowerShell 5.1 (o parâmetro -Encoding), Microsoft Learn",
            "https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.management/get-content?view=powershell-5.1",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Abrir arquivos CSV UTF-8 corretamente no Excel, Microsoft",
            "https://support.microsoft.com/pt-br/excel/opening-csv-utf-8-files-correctly-in-excel",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Padrão Unicode e marca de ordem de byte (BOM), Microsoft Learn",
            "https://learn.microsoft.com/pt-br/globalization/encoding/unicode-standard",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "UTF-8, glossário da MDN",
            "https://developer.mozilla.org/pt-BR/docs/Glossary/UTF-8",
            "comunidade",
            "02/11/2026",
            "pt"
          ],
          [
            "CS50x 2026, semana 0 (como o computador representa texto), Harvard",
            "https://cs50.harvard.edu/x/weeks/0/",
            "acadêmico",
            "02/11/2026"
          ]
        ]
      ]
    ],
    "fixar": {
      "p": "Qual frase resume melhor esta aula?",
      "o": [
        [
          "Acento quebrado é arquivo estragado: peça ao Claude para refazer o texto",
          "Quase sempre o arquivo está inteiro. Lido com a codificação certa, ele volta ao normal."
        ],
        [
          "Gravar numa tabela e ler com outra troca os acentos; o BOM e o -Encoding resolvem",
          "Isso. UTF-8 lido como ANSI dá AÃ§Ã£o; o BOM avisa o Excel, e o -Encoding UTF8 avisa o PowerShell 5.1."
        ],
        [
          "Os acentos quebram porque o Windows não aceita acento dentro de um CSV",
          "O Windows aceita acentos em qualquer arquivo de texto. O problema é a tabela usada para ler."
        ]
      ],
      "c": 1
    },
    "prova": [
      {
        "p": "Um CSV vai ser aberto no Excel com dois cliques. Como pedir ao Claude para gravá-lo?",
        "o": [
          [
            "Em UTF-8 sem BOM, o padrão da web hoje",
            "Sem BOM, o Excel lê como ANSI e mostra AÃ§Ã£o."
          ],
          [
            "Em UTF-8 com BOM, a marca no começo dele",
            "Isso. A marca avisa o Excel de que o texto está em UTF-8."
          ],
          [
            "Com a extensão .txt no lugar da .csv",
            "A extensão não muda a codificação, e o Excel deixa de abrir com dois cliques."
          ]
        ],
        "c": 1
      },
      {
        "p": "Você leu \"Informa��es\" num arquivo antigo. O que isso indica?",
        "o": [
          [
            "Um arquivo gravado em ANSI e lido como UTF-8",
            "Isso. Os bytes de ç e õ em ANSI não valem em UTF-8, e viram o losango com interrogação."
          ],
          [
            "Um arquivo gravado em UTF-8 e lido como ANSI",
            "Esse caminho mostra Ã seguido de um símbolo, não o losango."
          ],
          [
            "Um arquivo com BOM aberto num programa antigo",
            "O BOM mal lido aparece como ï»¿ no começo, não no meio das palavras."
          ]
        ],
        "c": 0
      }
    ],
    "tutor": [
      [
        "Como sei se o arquivo está estragado?",
        "Abra no Bloco de Notas. Se lá os acentos aparecem certos, o arquivo está bom e o problema é de quem leu. A barra de baixo, à direita, diz a codificação: UTF-8, UTF-8 with BOM ou ANSI."
      ],
      [
        "O que é BOM?",
        "São três bytes no começo do arquivo, EF BB BF, que avisam que o texto está em UTF-8. O Excel e o PowerShell 5.1 precisam deles; sites e programas do Linux preferem sem."
      ],
      [
        "Que frase uso com o Claude?",
        "Para o Excel: grave em UTF-8 com BOM. Para ler no PowerShell 5.1: use Get-Content com -Encoding UTF8. Para site e código: UTF-8 sem BOM."
      ]
    ]
  },
  "0-5": {
    "tempo": 17,
    "peso": "simples",
    "video": "a0-5",
    "videoTipo": "curto",
    "opcional": false,
    "abertura": "Você já tocou num link no Instagram e a página abriu dentro do próprio Instagram, ou instalou um {{aplicativo|app}} e percebeu que era o mesmo {{site}} com outro ícone. Esta aula separa três coisas que vivem misturadas: o {{navegador}}, que é o {{programa}} que abre; o site, que é a página aberta; e o aplicativo, que fica instalado no aparelho.",
    "blocos": [
      [
        "h2",
        "Para que serve"
      ],
      [
        "p",
        "Logo você vai pedir ao Claude \"faça uma página para os meus clientes\" ou \"transforme este guia num app\". Cada palavra leva a um caminho: um site fica pronto numa tarde e abre por um link; um app de loja exige conta paga e revisão a cada mudança; e o {{pwa|PWA}}, no meio, é um site que se instala como app. Se você não disser qual quer, o Claude escolhe. E separar os três ajuda quando algo não abre, porque cada um tem um conserto."
      ],
      [
        "h2",
        "A explicação com analogia"
      ],
      [
        "p",
        "Pense numa televisão. O navegador é o **aparelho de TV**: sozinho, não tem conteúdo. O site é o **canal**: a programação vem de fora, muda sem você fazer nada, e qualquer TV pega o mesmo canal pelo mesmo número, que aqui é o endereço. O app instalado é um **videogame com o jogo dentro**: feito para uma coisa só, que precisa ser instalado e atualizado. E o PWA é o **canal com botão próprio no controle remoto**: continua sendo o mesmo canal, mas abre direto, em tela cheia, e guarda alguns episódios gravados para ver sem sinal."
      ],
      [
        "quebra",
        "O canal transmite a mesma coisa para todo mundo, e você só assiste. O site só manda a página para quem pede, na hora em que pede, e você conversa com ele: preenche, compra, envia. E o videogame joga sozinho, enquanto quase todo app de verdade busca dados num {{servidor}}: o app do Instagram está no celular, mas as fotos vêm da {{internet}}."
      ],
      [
        "h2",
        "Como funciona"
      ],
      [
        "h3",
        "O navegador: o programa que abre páginas"
      ],
      [
        "p",
        "O navegador é um programa instalado no PC ou no celular: Chrome, Edge, Safari ou Firefox. Ele recebe um endereço, busca a página, lê o {{html|HTML}} e desenha a tela. Você digita `wikipedia.org` no Chrome, e a página chega; no Edge, o mesmo endereço traz a mesma página, porque o conteúdo não mora no navegador. O que muda são os logins guardados em cada um."
      ],
      [
        "p",
        "Por isso, o primeiro teste quando uma página não funciona é abrir no outro navegador. Funcionou lá? O problema está no primeiro. Em nenhum? Está no site ou na conexão. E o link tocado dentro do Instagram ou do WhatsApp costuma abrir num {{navegador-embutido}}, uma janela de navegador dentro do app, sem os seus logins: se travar, use a opção de abrir no navegador."
      ],
      [
        "h3",
        "O site: páginas que moram num servidor"
      ],
      [
        "p",
        "Um site é um conjunto de páginas sob o mesmo endereço, a {{url|URL}}. Os {{arquivo|arquivos}} das páginas ficam num servidor: um computador de outra empresa, ligado o tempo todo, que entrega uma cópia a quem pede. A dona de uma confeitaria muda o preço do bolo de cenoura no site e publica: na mesma hora, todo mundo vê o preço novo, sem instalar nada. Por isso, quando o Claude disser que fez \"uma página\", pergunte onde ela está: só no seu PC, ninguém mais abre (a aula 0.8 trata disso)."
      ],
      [
        "h3",
        "O app instalado: um programa guardado no aparelho"
      ],
      [
        "p",
        "O app é um programa que você instala, em geral de uma loja (Play Store, App Store), e que mora no aparelho. Tem mais acesso ao aparelho que uma página, como trabalhar em segundo plano. Em troca, passa pela loja: a Apple cobra US$ 99 por ano de quem publica, o Google, US$ 25 uma vez (páginas oficiais, conferidas em 02/11/2026), e cada atualização passa por revisão. App de loja é projeto longo; para um cardápio ou um guia, o site chega a todos no mesmo dia."
      ],
      [
        "h3",
        "PWA: o site que se instala"
      ],
      [
        "p",
        "O PWA (\"aplicativo web progressivo\", em inglês) é um site com dois acréscimos: um {{manifesto}}, que diz ao navegador o nome, o ícone e como abrir, e, quase sempre, um {{service-worker}}, programa que o site deixa no navegador para guardar cópias das páginas. Com isso, o navegador oferece \"Instalar\", sem loja: o site ganha um ícone, abre numa janela própria, sem barra de endereço, e mostra parte do conteúdo sem internet."
      ],
      [
        "p",
        "Este curso é um PWA. Com internet, você recebe sempre a versão mais nova; sem internet, as aulas que você já abriu continuam abrindo, pela cópia guardada. Os vídeos ficam de fora, porque são grandes demais."
      ],
      [
        "tabela",
        {
          "colunas": [
            "O quê",
            "Onde mora",
            "Como chega até você",
            "Como atualiza"
          ],
          "linhas": [
            [
              "Navegador",
              "No seu aparelho",
              "Já vem instalado, ou você instala",
              "Sozinho ou pela loja"
            ],
            [
              "Site",
              "Num servidor",
              "Por um endereço, no navegador",
              "O dono muda e todos veem na hora"
            ],
            [
              "App instalado",
              "No seu aparelho",
              "Pela loja, depois da revisão",
              "Atualização pela loja"
            ],
            [
              "PWA",
              "Num servidor, com cópia no aparelho",
              "Pelo endereço, e depois pelo ícone",
              "Como um site, sem loja"
            ]
          ]
        }
      ],
      [
        "h3",
        "As perguntas que você deve estar se fazendo"
      ],
      [
        "lista",
        [
          "**Preciso instalar algo?** Não: instalar o curso é opcional, e ele funciona igual no navegador.",
          "**Custa?** Navegar e instalar um PWA, nada. Publicar em loja custa as taxas acima."
        ]
      ],
      [
        "h2",
        "Preveja antes de ver"
      ],
      [
        "prever",
        {
          "pergunta": "Este é um pedaço do manifesto de um PWA. Você abre o endereço desse site no Chrome do celular e, depois, toca no ícone que ele criou ao ser instalado. O que você acha que muda entre os dois jeitos de abrir?",
          "codigo": "{\n  \"name\": \"Do zero ao agente\",\n  \"start_url\": \"./\",\n  \"display\": \"standalone\",\n  \"icons\": [{ \"src\": \"img/icone-192.png\", \"sizes\": \"192x192\" }]\n}",
          "linguagem": "json",
          "resposta": "O conteúdo é o mesmo, porque o endereço e o servidor são os mesmos. Muda a moldura. Pelo Chrome, a página aparece numa aba, com a barra de endereço em cima. Pelo ícone, o `\"display\": \"standalone\"` manda abrir numa janela própria, sem barra de endereço, com o nome e o ícone definidos em `name` e `icons`; e o `start_url` diz qual página abre primeiro. No Android e no PC, os dois jeitos usam os mesmos dados do navegador, então o progresso aparece nos dois. No iPhone, o ícone não faz parte do Safari, e o que você fez no Safari pode não aparecer nele. Nada veio de loja: o app instalado é um atalho para o mesmo site."
        }
      ],
      [
        "h2",
        "Pare e responda"
      ],
      [
        "pergunta",
        {
          "p": "Você abriu um site no Chrome e ele está todo desconfigurado. Qual é o primeiro teste que separa um problema do navegador de um problema do site?",
          "o": [
            [
              "Desinstalar e instalar o Chrome de novo, para limpar tudo",
              "Às vezes resolve, mas demora e não separa as causas: se o site estiver com problema, nada muda."
            ],
            [
              "Abrir o mesmo endereço em outro navegador, como o Edge do Windows",
              "Isso. Se lá funciona, o problema está no primeiro navegador; se não funciona em nenhum, está no site ou na conexão."
            ],
            [
              "Instalar o app do site, que costuma funcionar melhor que ele",
              "Nem todo site tem app, e trocar de programa não diz onde estava o problema."
            ]
          ],
          "c": 1
        }
      ],
      [
        "pergunta",
        {
          "titulo": "Agora duvide",
          "p": "Você pediu \"transforme meu guia de estudos num app para o celular\", e o Claude respondeu: \"Pronto, transformei o guia num PWA. Agora ele precisa ser publicado na Play Store e na App Store para você conseguir instalar no celular.\" Essa resposta está certa? Se não, o que está errado?",
          "o": [
            [
              "Errado: um PWA não precisa de loja; instala pelo navegador",
              "Isso. O PWA é um site que o navegador instala a partir do endereço. Loja é o caminho do app instalado comum."
            ],
            [
              "Errado: um PWA só funciona no computador, e não no celular",
              "O PWA funciona no celular: no Android, pelo Chrome; no iPhone, pelo Safari, adicionando à Tela de Início."
            ],
            [
              "Está correta: todo app de celular precisa passar por loja",
              "O PWA é justamente o caminho sem loja: o navegador instala a partir do endereço do site."
            ]
          ],
          "c": 0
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
            "\"O Chrome é a internet.\"",
            "O Chrome é um programa que usa a internet. Se ele der problema, os sites continuam lá e abrem em outro navegador."
          ],
          [
            "\"Fiz o site, então ele está no celular de todo mundo.\"",
            "O site mora num servidor, e cada pessoa recebe uma cópia quando abre o endereço. Se ele está só no seu PC, ninguém mais abre: a aula 0.8 explica."
          ],
          [
            "\"Instalei o curso, então ele não precisa mais de internet.\"",
            "Ele guarda cópias das aulas que você já abriu. Aula nova e vídeo continuam precisando de internet."
          ],
          [
            "\"Para ter app, preciso estar na Play Store.\"",
            "Para um app instalado comum, sim. Um PWA instala pelo navegador, sem loja nem taxa."
          ],
          [
            "\"O link abriu dentro do Instagram, então é o app do site.\"",
            "É um navegador embutido no Instagram mostrando o site. Se travar ou pedir login, use a opção de abrir no navegador."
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
          "p": "Qual é a diferença entre navegador, site e app instalado?",
          "r": [
            "O navegador é o programa que abre páginas.",
            "O site são as páginas, que moram num servidor e chegam por um endereço.",
            "O app instalado é um programa guardado no aparelho, em geral vindo de uma loja."
          ]
        }
      ],
      [
        "lembrar",
        {
          "p": "O que um PWA tem a mais que um site comum?",
          "r": [
            "Um manifesto, que dá nome, ícone e janela própria quando instalado.",
            "Um service worker, que guarda cópias para abrir parte do conteúdo sem internet.",
            "Instalação pelo navegador, sem loja."
          ]
        }
      ],
      [
        "aprofundamento",
        {
          "tempo": 6,
          "blocos": [
            [
              "h3",
              "O que cada navegador guarda"
            ],
            [
              "p",
              "Além dos logins e do histórico, o navegador guarda cópias de partes das páginas que você já abriu, o {{cache}}, para abrir mais rápido na próxima vez. É por isso que, às vezes, uma página mudou e você continua vendo a versão velha: recarregar (F5 no PC, ou puxar a tela para baixo no celular) costuma resolver. E como cada navegador tem o seu próprio canto de dados, você pode estar logado num site pelo Chrome e aparecer deslogado no mesmo site pelo Edge."
            ],
            [
              "p",
              "Uma confusão comum: o navegador não é a internet. O ícone do Chrome é um programa que usa a internet. Se ele der problema, os sites continuam lá, e outro navegador abre todos eles. Quando a página funciona no outro navegador, as suspeitas no primeiro são uma extensão, o cache ou uma configuração."
            ],
            [
              "p",
              "Sobre o navegador embutido dos apps: é o mesmo site, mas numa janela que nem sempre tem os seus logins nem o seu histórico. O nome da opção que leva ao navegador de verdade varia de app para app; costuma estar no menu de três pontos, no canto da tela."
            ],
            [
              "h3",
              "O motor por baixo dos navegadores"
            ],
            [
              "p",
              "Cada navegador tem um motor que transforma HTML em tela. O Chrome e o Edge usam o mesmo motor, chamado Blink, e por isso uma página costuma ficar igual nos dois. O Safari usa o WebKit, e o Firefox, o Gecko. Quando um site fica certo no Chrome e torto no Safari, quase sempre é diferença de motor."
            ],
            [
              "p",
              "Muitos programas são, por dentro, um site embrulhado: uma janela de navegador sem barras, que carrega as próprias páginas. O {{vs-code|VS Code}}, que aparece no módulo 3, é feito assim. Por fora, você não percebe; por isso a linha entre site e app é mais fina do que parece."
            ],
            [
              "h3",
              "O que vem junto com uma página"
            ],
            [
              "p",
              "Cada página de um site é um arquivo HTML, ou é montada na hora a partir de um, e chega acompanhada de imagens, do arquivo de estilo e, às vezes, de {{javascript|JavaScript}}. Um endereço completo, como `https://pt.wikipedia.org/wiki/Economia`, aponta para uma página específica. O site não \"está\" no seu celular: a cada visita, o navegador pede as páginas ao servidor e recebe uma cópia, que pode ficar no cache por um tempo. A aula 0.6 conta esse caminho passo a passo, do endereço digitado até a tela."
            ],
            [
              "p",
              "Quando um site só não basta: quando você precisa de algo que o navegador não deixa uma página fazer, como ficar trabalhando o tempo todo em segundo plano ou usar partes do aparelho que ficam fechadas para páginas."
            ],
            [
              "h3",
              "App e site do mesmo serviço"
            ],
            [
              "p",
              "O YouTube é um bom exemplo. Você pode abrir `youtube.com` no navegador ou tocar no ícone do app. Os vídeos são os mesmos, porque os dois buscam nos mesmos servidores. O que muda é o programa que mostra: no navegador, é a página do site; no app, é um programa feito só para isso, que já está no celular, guarda a sua conta e manda notificações. Quando o YouTube muda o app, você recebe uma atualização pela loja; quando muda o site, você vê a mudança na próxima visita, sem fazer nada."
            ],
            [
              "p",
              "O app do Instagram também não é um site: é um programa instalado. Mas ele busca fotos e mensagens nos servidores do Instagram, como um site faria. Quase todo app de hoje é um programa no aparelho conversando com um servidor."
            ],
            [
              "p",
              "Sobre o acesso ao aparelho: notificação e câmera também existem no navegador e no PWA, com a sua permissão. O que o app instalado alcança a mais são as tarefas em segundo plano e um acesso mais amplo a arquivos e a partes do aparelho. E \"faça um app para os meus clientes\", no sentido de loja, quase sempre quer dizer duas versões, uma para Android e outra para iPhone, cada uma com a sua revisão e as suas atualizações."
            ],
            [
              "h3",
              "As duas peças do PWA deste curso"
            ],
            [
              "p",
              "O manifesto deste curso tem a linha `\"display\": \"standalone\"`, que significa \"abrir sozinho, sem as barras do navegador\". E o service worker segue a regra \"rede primeiro, cache como reserva\": tenta buscar a versão nova; se não houver internet, entrega a cópia guardada."
            ],
            [
              "p",
              "Dois limites do service worker: ele só funciona em sites com {{https}}, ou no endereço local do seu próprio PC, que a aula 0.8 explica; e ele não guarda o seu progresso, só cópias das páginas. O progresso fica em outro canto do navegador."
            ],
            [
              "h3",
              "Instalar no Android, no iPhone e no PC"
            ],
            [
              "lista",
              [
                "**Android:** abra o curso no Chrome, toque no menu de três pontos, depois em \"Instalar e criar atalho\" e em \"Instalar\". Aparece um ícone na tela inicial, e o curso abre em tela cheia.",
                "**iPhone:** abra no Safari, toque no botão Compartilhar e escolha a opção de adicionar à Tela de Início.",
                "**PC:** o Chrome mostra a opção de instalar no menu, e alguns sites mostram um ícone de instalar na própria barra de endereço."
              ]
            ],
            [
              "p",
              "Em nenhum dos três casos algo veio de loja: é o mesmo endereço, com o mesmo conteúdo, num atalho mais confortável."
            ],
            [
              "h3",
              "Onde fica o seu progresso, e o que pode apagá-lo"
            ],
            [
              "p",
              "O seu progresso no curso fica guardado no navegador do aparelho, ligado ao endereço do site. Se você apagar os dados de navegação desse site, o progresso guardado ali vai junto. Desinstalar o curso tira só o ícone: o site continua no mesmo endereço e o progresso continua nos dados do navegador; mas alguns navegadores perguntam, na hora de desinstalar, se você quer apagar também os dados do site, e, se você marcar, o progresso vai embora."
            ],
            [
              "p",
              "No iPhone há uma regra a mais. O Safari apaga o que um site guardou depois de 7 dias de uso do Safari sem você visitar aquele site. O app adicionado à Tela de Início não faz parte do Safari e tem a própria contagem de dias. Por isso, para estudar no iPhone, vale abrir sempre pelo ícone instalado. Pelo mesmo motivo, no iPhone o que você fez no Safari pode não aparecer no ícone, e vice-versa; no Android e no PC, os dois jeitos de abrir usam os mesmos dados."
            ],
            [
              "h3",
              "Quando escolher cada caminho"
            ],
            [
              "p",
              "Quando quiser um guia de estudos que abra no celular sem internet, o nome do que você quer é PWA (a aula 15.10, opcional, mostra como pedir). O PWA não serve quando você precisa estar na loja, para ser achado lá, ou quando precisa de recursos do aparelho que só um app instalado alcança. E qual navegador usar? Para este curso, qualquer um atualizado serve; o que importa é saber que o problema pode estar no navegador, e testar no outro."
            ]
          ]
        }
      ],
      [
        "fontes",
        [
          [
            "Progressive Web Apps, MDN",
            "https://developer.mozilla.org/pt-BR/docs/Web/Progressive_web_apps",
            "comunidade",
            "02/11/2026",
            "pt"
          ],
          [
            "Navegador (glossário), MDN",
            "https://developer.mozilla.org/pt-BR/docs/Glossary/Browser",
            "comunidade",
            "02/11/2026",
            "pt"
          ],
          [
            "Use apps da Web no Android, Ajuda do Google Chrome",
            "https://support.google.com/chrome/answer/9658361?hl=pt-BR&co=GENIE.Platform%3DAndroid",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Use apps da Web no computador, Ajuda do Google Chrome",
            "https://support.google.com/chrome/answer/9658361?hl=pt-BR",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Transforme um site em um app no Safari do iPhone, Apple",
            "https://support.apple.com/pt-br/guide/iphone/iphea86e5236/ios",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Inscrição nos programas (taxa anual de US$ 99), Apple Developer",
            "https://developer.apple.com/br/help/account/membership/program-enrollment/",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Como começar a usar o Play Console (taxa única de US$ 25), Google",
            "https://support.google.com/googleplay/android-developer/answer/6112435?hl=pt-BR",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Full Third-Party Cookie Blocking and More (os 7 dias do Safari e a contagem própria do app da Tela de Início), WebKit",
            "https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/",
            "oficial",
            "02/11/2026"
          ]
        ]
      ]
    ],
    "fixar": {
      "p": "Qual frase resume melhor esta aula?",
      "o": [
        [
          "O navegador guarda os sites, e o app é o jeito de ver o site sem internet",
          "Quem guarda o site é o servidor; o navegador busca e desenha. E um app comum não é um site guardado."
        ],
        [
          "Site e app são a mesma coisa; o que muda é só o ícone na tela do celular",
          "O app comum é um programa instalado, que vem de loja; o site mora num servidor. Só o PWA é um site com ícone."
        ],
        [
          "O navegador abre o site; o app mora no aparelho; o PWA fica no meio",
          "Isso. O programa que abre, a página que chega por endereço, o programa instalado e o meio-termo."
        ]
      ],
      "c": 2
    },
    "prova": [
      {
        "p": "Onde moram as páginas de um site?",
        "o": [
          [
            "No navegador de cada pessoa que abre",
            "O navegador guarda só cópias temporárias; as páginas moram no servidor."
          ],
          [
            "Num servidor, ligado o tempo todo",
            "Isso. O navegador pede ao servidor e recebe uma cópia."
          ],
          [
            "Na loja de apps do celular de quem abre",
            "Loja é para app instalado. O site chega por endereço, sem loja."
          ]
        ],
        "c": 1
      },
      {
        "p": "O que um PWA tem que um app de loja não tem?",
        "o": [
          [
            "Acesso total ao aparelho, sem pedir permissão",
            "É o contrário: o app instalado costuma ter mais acesso que uma página."
          ],
          [
            "Revisão da loja antes de cada atualização",
            "Revisão é coisa de app de loja. O PWA atualiza como um site."
          ],
          [
            "Instalação pelo navegador, sem loja nem taxa",
            "Isso. Ele instala a partir do endereço do site."
          ]
        ],
        "c": 2
      }
    ],
    "tutor": [
      [
        "Qual a diferença entre PWA e app?",
        "O app comum é um programa que vem de uma loja e mora no aparelho. O PWA é um site que o navegador instala: ganha ícone e janela própria, guarda cópias para abrir sem internet e atualiza como site, sem loja."
      ],
      [
        "Por que o link abriu dentro do Instagram?",
        "Muitos apps abrem links num navegador embutido, para você não sair do app. É o mesmo site, mas essa janela nem sempre tem os seus logins. Se algo não funcionar, use a opção de abrir no navegador."
      ],
      [
        "Preciso instalar o curso?",
        "Não. Ele funciona igual no navegador. Instalar só cria um ícone, abre em tela cheia e deixa as aulas já abertas disponíveis sem internet."
      ]
    ]
  },
  "0-6": {
    "tempo": 25,
    "peso": "tecnica",
    "video": "a0-6",
    "videoTipo": "conversa",
    "opcional": false,
    "abertura": "Você já digitou um endereço e, no lugar da página, viu \"Não é possível acessar esse site\", sem saber se o problema era seu, da {{internet}} ou do {{site}}. Esta aula conta o caminho do endereço até a página, com os nomes que vão aparecer quando você publicar um site ({{servidor}}, {{dominio|domínio}}, {{dns|DNS}}, {{hospedagem}} e {{https}}) e as pistas que cada falha deixa na tela.",
    "blocos": [
      [
        "h2",
        "Para que serve"
      ],
      [
        "p",
        "Até aqui, abrir um site foi uma caixa-preta: entra um endereço, sai uma página. A partir do módulo 15 você vai publicar sites seus, e cada peça vira uma decisão: alugar um domínio, escolher a hospedagem, ligar os dois, conferir o cadeado."
      ],
      [
        "p",
        "Saber o caminho também serve para diagnosticar: \"o site não abre\" tem pelo menos quatro causas, e cada uma deixa uma pista diferente na tela. E serve para conversar: quando alguém disser \"falta propagar o DNS\", você vai saber de que peça se trata."
      ],
      [
        "h2",
        "A explicação com analogia"
      ],
      [
        "p",
        "Pense em pedir comida por telefone. Você sabe o **nome** do restaurante (o domínio), mas o telefone só liga para **números** (o {{ip|endereço IP}}). Então você consulta uma **agenda**, que troca o nome pelo número: é o DNS. Você liga, e quem atende é a **cozinha**, aberta o tempo todo (o servidor). Você faz o **pedido** (\"um bolo de cenoura\"), a cozinha **entrega** o que você pediu, e você **monta o prato** na mesa: é o {{navegador}} desenhando a página. O **prédio** onde a cozinha funciona, alugado de alguém, é a hospedagem. E o https é a ligação numa **linha que ninguém escuta**, em que o restaurante mostra o **alvará** para provar que é ele mesmo."
      ],
      [
        "quebra",
        "Numa ligação, a comida vem inteira, de uma vez. Na internet, a página vem picada em dezenas de pedacinhos, por caminhos diferentes, e o navegador remonta tudo na ordem. A agenda também não é uma só: o DNS é uma corrente de agendas que se consultam e guardam as respostas por um tempo. E o \"alvará\" do https prova que você ligou para o número certo daquele nome, não que a comida é boa: site de golpe também tem cadeado."
      ],
      [
        "h2",
        "Como funciona"
      ],
      [
        "h3",
        "A internet e o endereço IP"
      ],
      [
        "p",
        "A internet liga redes: o Wi-Fi da sua casa à operadora, a operadora às outras, por cabos. Cada aparelho ligado tem um endereço IP, um número como `185.15.58.224`, e tudo viaja picado em {{pacote-de-rede|pacotes}}. A web, as páginas, é só um dos usos da internet: o WhatsApp e o {{claude-code|Claude Code}} também a usam, sem página nenhuma."
      ],
      [
        "h3",
        "O endereço: a URL e o domínio"
      ],
      [
        "p",
        "Um endereço completo, a {{url|URL}}, como `https://pt.wikipedia.org/wiki/Economia`, tem três partes. O `https://` diz como conversar. O `pt.wikipedia.org` diz com quem conversar: é o domínio. E o `/wiki/Economia` diz qual página pedir: é o {{caminho}}, como o caminho de um {{arquivo}} numa {{pasta}}, da aula 0.1."
      ],
      [
        "p",
        "Você não compra um domínio: aluga. Paga por um ano ou mais e precisa renovar; se não renovar, o nome acaba ficando livre de novo. No Registro.br, um `.com.br` custa R$ 40,00 por ano (página do Registro.br em 02/11/2026). A dona da confeitaria aluga `docepontoconfeitaria.com.br`, e quem digita o endereço vê um erro: o nome ainda não leva a computador nenhum. Ter domínio não é ter site. E, para testar, a hospedagem dá um endereço grátis, como `seu-projeto.vercel.app`; o nome próprio é para marca e clientes."
      ],
      [
        "h3",
        "DNS: a agenda que troca o nome pelo número"
      ],
      [
        "p",
        "Os computadores se acham pelo IP, e não pelo nome. Quem traduz é o DNS, o \"sistema de nomes de domínio\". Quando você aperta Enter, a pergunta \"qual é o IP de `pt.wikipedia.org`?\" vai a um resolvedor, em geral o da sua operadora. Se ele não souber, pergunta em corrente: aos servidores raiz, que dizem quem cuida do `.org`; aos do `.org`; e aos da própria Wikipédia, que dão o número."
      ],
      [
        "p",
        "Leva milissegundos, e o resolvedor guarda a resposta por um tempo que o dono do domínio define. Daí o \"esperar o DNS propagar\": mudou o número ligado a um nome, as respostas antigas continuam guardadas até o prazo vencer, de minutos a algumas horas. Não mexa de novo antes disso. Quando o DNS não acha o nome, o Chrome mostra esta tela (teste real, com um endereço inventado):"
      ],
      [
        "saida",
        "Não é possível acessar esse site\n\nVerifique se há um erro de digitação em site-que-nao-existe-zz9.com.br.\n\nSe o endereço estiver correto, tente executar o Diagnóstico de Rede do Windows.\nDNS_PROBE_FINISHED_NXDOMAIN"
      ],
      [
        "p",
        "`NXDOMAIN` quer dizer \"domínio que não existe\": nome digitado errado, que ninguém registrou ou que ainda não aponta para computador nenhum. Site novo que não abre no primeiro dia quase sempre é DNS ainda não configurado ou propagando, e não site quebrado."
      ],
      [
        "h3",
        "Pedido e resposta: o navegador conversa com o servidor"
      ],
      [
        "p",
        "Com o IP na mão, o navegador liga para aquele computador na {{porta}} 443, a entrada do https, e manda um pedido no idioma da web, o {{http|HTTP}}: \"me dê `/wiki/Economia`\". O servidor responde com um {{codigo-de-status|código de status}}, que diz como foi, e com o conteúdo. Uma resposta real, pedida em 08/11/2026 com o {{comando}} `curl.exe -I https://example.com/`, que mostra só o {{cabecalho|cabeçalho}}:"
      ],
      [
        "saida",
        "HTTP/1.1 200 OK\nDate: Sun, 08 Nov 2026 06:26:24 GMT\nContent-Type: text/html; charset=utf-8\nConnection: keep-alive\nServer: cloudflare"
      ],
      [
        "p",
        "`200 OK` é \"deu certo, aqui está\". `Content-Type: text/html` avisa que vem uma página {{html|HTML}}. E `Server: cloudflare` mostra quem respondeu de fato: outra empresa, a Cloudflare. Pedindo uma página que não existe no mesmo site:"
      ],
      [
        "saida",
        "HTTP/1.1 404 Not Found"
      ],
      [
        "p",
        "404 não é site fora do ar: é o servidor funcionando e dizendo \"essa página não existe aqui\", em geral por link antigo ou digitado errado. Site fora do ar costuma dar 500 ou 503, ou nem responder."
      ],
      [
        "p",
        "E a página não chega sozinha: o navegador lê o HTML e pede o estilo, as imagens, as fontes e o {{javascript|JavaScript}}, cada um num pedido novo. São dezenas de pedidos, às vezes centenas, até a tela ficar completa."
      ],
      [
        "h3",
        "Servidor e hospedagem: o computador que responde"
      ],
      [
        "p",
        "O servidor é um {{programa}} que fica esperando pedidos e respondendo, e também o computador onde ele {{rodar|roda}}, ligado o tempo todo. A hospedagem é alugar esse computador de uma empresa que cuida da energia, da conexão e da manutenção. Site estático, só com arquivos prontos, cabe no {{github|GitHub}} Pages ou no plano grátis da Vercel. Site com login, formulário que grava ou pagamento precisa de hospedagem que roda programa e guarda dados."
      ],
      [
        "p",
        "Domínio e hospedagem são dois contratos, muitas vezes com empresas diferentes, e quem liga um ao outro é o DNS. O site da confeitaria é publicado na Vercel e já abre em `confeitaria.vercel.app`. Ela entra no painel de DNS do domínio e cria o registro que a Vercel indica: \"este nome fica naquele computador\". Depois da propagação, os dois endereços abrem o mesmo site. Mudou de hospedagem? Basta trocar o registro."
      ],
      [
        "p",
        "Por que não usar o seu PC como servidor? Ele teria de ficar ligado o tempo todo, com o endereço exposto na internet: dá trabalho e abre uma porta de ataque no seu computador."
      ],
      [
        "h3",
        "https: o cadeado"
      ],
      [
        "p",
        "No `http` simples, pedido e resposta viajam abertos: o roteador de um Wi-Fi público consegue ler e até alterar. O https cifra a conversa inteira. E o servidor apresenta um {{certificado}}, emitido por uma autoridade certificadora, que prova que aquele computador controla aquele domínio; o navegador confere antes de mostrar o cadeado. Quando a conferência falha, o Chrome para tudo (teste real desta aula):"
      ],
      [
        "saida",
        "Sua conexão não é particular\n\nInvasores podem estar tentando roubar suas informações de expired.badssl.com (por exemplo, senhas, mensagens ou cartões de crédito)."
      ],
      [
        "p",
        "O certificado é grátis: a Let’s Encrypt não cobra, e hospedagens como a Vercel emitem e renovam sozinhas. Um site sem https ainda abre, marcado pelo Chrome como \"Não seguro\"."
      ],
      [
        "p",
        "O mais importante: o cadeado garante que a conversa é privada e que o outro lado controla aquele domínio. Não garante que o dono é honesto. Um golpista registra `bancoo-seguro.com.br`, pega um certificado grátis e ganha o mesmo cadeado. Antes de digitar uma senha, confira o domínio na barra, letra por letra."
      ],
      [
        "h3",
        "O caminho inteiro, do Enter à tela"
      ],
      [
        "lista",
        [
          "**1. Você digita e aperta Enter.** O navegador separa o protocolo, o domínio e o caminho.",
          "**2. DNS.** O navegador pergunta o IP de `pt.wikipedia.org`, e o resolvedor responde com um número, da memória ou depois de percorrer a corrente.",
          "**3. Conexão segura.** O navegador liga para esse IP na porta 443, confere o certificado e combina a cifra.",
          "**4. Pedido.** O navegador pede `/wiki/Economia`.",
          "**5. Resposta.** O servidor devolve o código 200 e o HTML.",
          "**6. O resto.** O navegador lê o HTML, pede estilo, imagens e {{script|scripts}}, e desenha a página."
        ]
      ],
      [
        "h2",
        "Preveja antes de ver"
      ],
      [
        "prever",
        {
          "pergunta": "O `nslookup` é um comando que faz uma pergunta ao DNS. O que você acha que ele responde com esta linha, que pergunta pela Wikipédia ao resolvedor `1.1.1.1`?",
          "codigo": "nslookup wikipedia.org 1.1.1.1",
          "linguagem": "powershell",
          "resposta": "Ele responde em duas partes. Primeiro, quem respondeu: `Server: one.one.one.one` e `Address: 1.1.1.1`, o resolvedor que você escolheu. Depois, a resposta, avisada como \"Non-authoritative answer\" (resposta não oficial: quem respondeu foi o resolvedor, e não o servidor oficial daquele domínio): `Name: wikipedia.org` e os endereços, um IPv6 longo, `2a02:ec80:600:ed1a::1`, e um IPv4, `185.15.58.224`. Essa foi a saída real em 02/11/2026; no seu PC o número pode sair outro, porque sites grandes têm computadores em vários lugares e respondem com o mais próximo. Com um nome que não existe, a resposta muda para \"Non-existent domain\", o mesmo NXDOMAIN da tela do Chrome."
        }
      ],
      [
        "h2",
        "Pare e responda"
      ],
      [
        "pergunta",
        {
          "p": "A dona da confeitaria alugou o domínio no Registro.br ontem. Hoje, quem digita o endereço vê um erro. O que provavelmente falta?",
          "o": [
            [
              "Esperar o Registro.br terminar de montar o site com o nome dela",
              "O Registro.br aluga o nome; ele não monta site. Os arquivos precisam estar numa hospedagem."
            ],
            [
              "Ter uma hospedagem e apontar o domínio para ela, pelo DNS",
              "Isso. O domínio é só o nome; o site mora na hospedagem, e o registro no DNS liga um ao outro."
            ],
            [
              "Comprar o certificado do https, sem o qual nenhum site abre",
              "Um site sem https abre, com o aviso de \"Não seguro\". E o certificado costuma ser grátis e automático na hospedagem."
            ]
          ],
          "c": 1
        }
      ],
      [
        "pergunta",
        {
          "titulo": "Agora duvide",
          "p": "Você perguntou se pode digitar a senha do banco num site que recebeu por mensagem, e o Claude respondeu: \"Olhei com cuidado antes de responder. O endereço começa com https, e o navegador mostra o cadeado, o que quer dizer que o certificado foi conferido por uma autoridade certificadora. Sem ser o banco, ninguém conseguiria esse certificado, então pode digitar a senha.\" Essa resposta está certa? Se não, o que está errado?",
          "o": [
            [
              "Errado: o cadeado protege a conversa, mas não prova quem é o dono",
              "Isso. Certificado grátis sai para qualquer domínio que a pessoa controle. Confira se o domínio é mesmo o do banco."
            ],
            [
              "Está correta: sem ser o banco, ninguém teria o certificado",
              "O certificado prova que a pessoa controla aquele domínio, que pode ser um nome parecido com o do banco, registrado por um golpista."
            ],
            [
              "Errado: o https deixa o site mais rápido, e não mais seguro",
              "O https cifra a conversa; não é sobre velocidade. O erro da resposta é tratar o cadeado como prova de honestidade."
            ]
          ],
          "c": 0
        }
      ],
      [
        "h2",
        "Coloque na ordem"
      ],
      [
        "parsons",
        {
          "p": "Coloque o caminho de uma página na ordem, do Enter até a tela. São duas etapas, com quatro linhas cada; ordene as linhas dentro de cada etapa.",
          "linhas": [
            "Você digita o endereço e aperta Enter",
            "O navegador pergunta ao DNS o IP do domínio",
            "O DNS responde com o IP do servidor",
            "O navegador abre uma conexão segura com esse IP",
            "O navegador manda o pedido da página",
            "O servidor responde com o código 200 e o HTML",
            "O navegador lê o HTML e pede imagens e estilo",
            "O navegador desenha a página na tela"
          ],
          "notas": [
            "Começa com o endereço: protocolo, domínio e caminho",
            "O computador do site só se acha pelo número, o IP",
            "A resposta pode vir da memória do resolvedor ou da corrente inteira",
            "Na porta 443, com o certificado conferido antes do cadeado",
            "O pedido diz qual página, pelo caminho do endereço",
            "200 quer dizer que deu certo; 404 seria página inexistente",
            "Cada arquivo extra é um pedido novo, com resposta própria",
            "Só com tudo na mão a tela fica completa"
          ],
          "etapas": [
            "Achar o servidor e ligar para ele",
            "Pedir, receber e mostrar"
          ]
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
            "\"Aluguei o domínio, então já tenho um site.\"",
            "O domínio é só o nome. O site precisa de uma hospedagem, e o DNS liga os dois."
          ],
          [
            "\"O cadeado quer dizer que o site é confiável.\"",
            "Quer dizer que a conversa é cifrada com aquele domínio. Confira o domínio na barra: golpe também tem cadeado."
          ],
          [
            "\"Mudei o DNS e nada aconteceu, então errei.\"",
            "As respostas antigas ficam guardadas por um tempo. Espere de minutos a algumas horas antes de mexer de novo."
          ],
          [
            "\"Erro 404 quer dizer que o site caiu.\"",
            "O 404 é o servidor funcionando e dizendo que aquela página não existe. Site fora do ar costuma dar erro 500, 503 ou nem responder."
          ],
          [
            "\"Internet e web são a mesma coisa.\"",
            "A web, as páginas, é um dos usos da internet. E-mail, WhatsApp e jogos também usam a internet, sem navegador."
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
          "p": "Qual é a diferença entre domínio e hospedagem?",
          "r": [
            "O domínio é o nome, alugado por ano numa registradora.",
            "A hospedagem é o computador onde os arquivos do site ficam, ligado o tempo todo.",
            "O DNS liga o nome ao computador."
          ]
        }
      ],
      [
        "lembrar",
        {
          "p": "O que o cadeado do https garante, e o que ele não garante?",
          "r": [
            "Garante que a conversa vai cifrada, sem ninguém no caminho ler.",
            "Garante que o servidor controla aquele domínio.",
            "Não garante que o dono do domínio é honesto."
          ]
        }
      ],
      [
        "aprofundamento",
        {
          "tempo": 6,
          "blocos": [
            [
              "h3",
              "Os pacotes, por dentro"
            ],
            [
              "p",
              "Um exemplo do começo ao fim: você manda uma foto pelo WhatsApp. O celular divide a foto em milhares de pacotes, cada um com o endereço de destino escrito. Eles saem pelo Wi-Fi, passam pela operadora e por vários equipamentos no caminho, às vezes por rotas diferentes, e chegam ao destino, onde são remontados na ordem. Se um pacote se perde, ele é pedido de novo. Você só vê a foto chegando inteira. Os cabos que levam esses pacotes entre continentes ficam, em boa parte, no fundo do mar."
            ],
            [
              "h3",
              "IPv4 e IPv6"
            ],
            [
              "p",
              "O IP mais conhecido, o IPv4, tem quatro números de 0 a 255, como `185.15.58.224`, o que dá pouco mais de 4 bilhões de combinações: acabaram. O IPv6, mais novo, é bem mais longo e mistura números e letras, como `2a02:ec80:600:ed1a::1`. Os dois convivem hoje, e um mesmo site costuma ter um endereço de cada tipo; é por isso que o `nslookup` desta aula devolve dois números para a Wikipédia."
            ],
            [
              "h3",
              "Como se lê um domínio"
            ],
            [
              "p",
              "O domínio se lê da direita para a esquerda. Em `pt.wikipedia.org`, o `.org` é o final, chamado de domínio de topo. O do Brasil é o `.br`, e o endereço brasileiro mais comum termina em `.com.br`: o `.com` ali é uma divisão dentro do `.br`. O `wikipedia` é o nome que alguém registrou. E o `pt` da frente é um subdomínio, que o dono do nome cria à vontade, sem pagar nada a mais. Por isso `pt.wikipedia.org` e `en.wikipedia.org` são do mesmo dono."
            ],
            [
              "h3",
              "Preço, renovação e domínio vencido"
            ],
            [
              "p",
              "O Registro.br administra os domínios `.br` e cobra o preço dele. Empresas revendedoras cobram o preço delas, às vezes com o primeiro ano mais barato e a renovação mais cara: quando alguém oferecer \"domínio grátis no primeiro ano\", confira quanto custa renovar. Domínio que venceu sem renovação costuma dar erro de DNS ou cair numa página da registradora, e não o 404 do site."
            ],
            [
              "p",
              "Os endereços grátis das hospedagens têm a cara de quem hospeda, como `seu-projeto.vercel.app` ou `seunome.github.io`, e funcionam igual a um domínio próprio; a hospedagem também pode alugar só um pedaço de um computador, dividido com outros sites, o que barateia o plano."
            ],
            [
              "h3",
              "Quem responde ao DNS"
            ],
            [
              "p",
              "Quando você aperta Enter, o navegador pergunta ao sistema do PC, que repassa ao resolvedor. Em geral é o da operadora, mas existem resolvedores públicos, como o `1.1.1.1`, da Cloudflare, e o `8.8.8.8`, do Google. Dá para trocar o resolvedor do PC nas configurações de rede; não é necessário para este curso. A memória do resolvedor vale para todo mundo que usa o mesmo: a resposta que ele guardou para uma pessoa serve para a próxima."
            ],
            [
              "p",
              "Os servidores raiz, o começo da corrente, têm 13 nomes, de A a M, mantidos por 12 organizações. Juntos, eles têm cerca de 2 mil cópias espalhadas pelo mundo (2.048 em 08/11/2026, segundo o site oficial dos servidores raiz), umas letras com centenas e outras com poucas, e a mais próxima responde."
            ],
            [
              "h3",
              "O cabeçalho da resposta, linha por linha"
            ],
            [
              "p",
              "A resposta do `example.com` tem mais linhas do que as cinco mostradas na aula; as outras trazem detalhes técnicos. Das cinco, duas ficaram sem explicação. `Date` é a data e a hora da resposta, no horário de Greenwich. `Connection: keep-alive` pede para manter a ligação aberta, porque logo vêm os outros pedidos da mesma página. E o `charset=utf-8` no fim do `Content-Type` diz que os acentos seguem o padrão {{utf8|UTF-8}}, que a aula 0.4b explicou."
            ],
            [
              "h3",
              "Os códigos de status mais comuns"
            ],
            [
              "tabela",
              {
                "colunas": [
                  "Código",
                  "Quer dizer",
                  "Exemplo"
                ],
                "linhas": [
                  [
                    "200",
                    "Deu certo",
                    "A página chegou"
                  ],
                  [
                    "301",
                    "Mudou de endereço, para sempre",
                    "http://wikipedia.org manda para https://wikipedia.org"
                  ],
                  [
                    "404",
                    "Essa página não existe",
                    "Link antigo ou digitado errado"
                  ],
                  [
                    "500",
                    "Erro dentro do servidor",
                    "O programa do site quebrou"
                  ],
                  [
                    "503",
                    "Servidor indisponível no momento",
                    "Manutenção ou sobrecarga"
                  ]
                ]
              }
            ],
            [
              "p",
              "O 301 é o que faz o navegador pular sozinho de um endereço para outro: você digita o endereço velho, o servidor responde \"agora é ali\", e o navegador vai para o novo sem você perceber."
            ],
            [
              "h3",
              "As portas 443 e 80"
            ],
            [
              "p",
              "A porta 443 é a do https, e a 80 é a do http sem cifra. O navegador esconde esses números do endereço, porque são os de costume. Num endereço com outra porta, como os do servidor que roda no seu PC, o número aparece depois de dois-pontos; a aula 0.8 explica."
            ],
            [
              "h3",
              "Ver os pedidos de uma página"
            ],
            [
              "p",
              "Uma página comum faz dezenas de pedidos, e cada um tem a sua própria resposta, com o seu código de status. A aula 2.9 aprofunda os pedidos, e a 2.12 mostra como ver cada um deles no próprio navegador, com a tecla {{devtools|F12}}."
            ],
            [
              "h3",
              "O seu PC como servidor, e o IP de casa"
            ],
            [
              "p",
              "Além de precisar ficar ligado e exposto, o PC de casa tem outro problema: o IP que a operadora dá à sua casa em geral não é fixo, e muda de tempos em tempos. Um servidor precisa de um endereço que não muda. A aula 0.8 mostra o servidor que roda no seu PC e por que ele só serve para você."
            ],
            [
              "p",
              "Sobre custo: para site estático pequeno, há planos grátis, com limites de uso (o módulo 15 mostra quais). Site com programa no servidor e muito acesso costuma ser pago."
            ],
            [
              "h3",
              "O Chrome e as páginas sem https"
            ],
            [
              "p",
              "Hoje, o Chrome marca as páginas sem https como \"Não seguro\". E o Google anunciou que, a partir da versão 154 (outubro de 2026), o Chrome passa a avisar antes do primeiro acesso a um site público sem https; dá para continuar mesmo assim. Regra prática: nenhuma página com login, formulário ou dado pessoal deve usar http sem o s."
            ],
            [
              "h3",
              "Quando o DNS derruba um gigante"
            ],
            [
              "p",
              "Uma falha de DNS não afeta só site pequeno. Em outubro de 2025, um problema no DNS de um serviço da Amazon derrubou milhares de sites e apps por horas. A aula 0.7 conta o caso, como exemplo de por que ter o que importa em mais de um lugar."
            ],
            [
              "h3",
              "As quatro causas de um site que não abre"
            ],
            [
              "lista",
              [
                "**O nome não acha o computador (DNS).** O Chrome mostra `DNS_PROBE_FINISHED_NXDOMAIN`. Confira a digitação; se o site é seu e novo, confira o registro no DNS e espere a propagação.",
                "**O computador do site está fora do ar.** O servidor responde 500 ou 503, ou nem responde, e a página demora até desistir.",
                "**A página não existe mais.** O servidor responde 404: o site está no ar, aquele endereço é que não leva a nada.",
                "**A sua própria internet caiu.** Nenhum site abre, nem os grandes. Teste outro site antes de culpar o primeiro."
              ]
            ]
          ]
        }
      ],
      [
        "fontes",
        [
          [
            "HTTPS by default (o Chrome 154, de outubro de 2026, avisa antes do primeiro acesso a um site público sem HTTPS), blog de segurança do Google, 28/10/2025",
            "https://blog.google/security/https-by-defau/",
            "oficial",
            "08/11/2026"
          ],
          [
            "Root Servers (2.048 cópias dos servidores raiz, operadas por 12 organizações), root-servers.org",
            "https://root-servers.org/",
            "oficial",
            "08/11/2026"
          ],
          [
            "Como a Web funciona, MDN",
            "https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
            "comunidade",
            "02/11/2026",
            "pt"
          ],
          [
            "O que é um nome de domínio? (alugado, não comprado), MDN",
            "https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name",
            "comunidade",
            "02/11/2026",
            "pt"
          ],
          [
            "O que é um servidor web?, MDN",
            "https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server",
            "comunidade",
            "02/11/2026",
            "pt"
          ],
          [
            "Endereço IP (glossário), MDN",
            "https://developer.mozilla.org/pt-BR/docs/Glossary/IP_Address",
            "comunidade",
            "02/11/2026",
            "pt"
          ],
          [
            "HTTPS (glossário), MDN",
            "https://developer.mozilla.org/pt-BR/docs/Glossary/HTTPS",
            "comunidade",
            "02/11/2026",
            "pt"
          ],
          [
            "Registro.br (R$ 40,00 por ano para .com.br)",
            "https://registro.br/",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Como a Let’s Encrypt funciona",
            "https://letsencrypt.org/pt-br/how-it-works/",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "O que é o GitHub Pages?, GitHub",
            "https://docs.github.com/pt/pages/getting-started-with-github-pages/what-is-github-pages",
            "oficial",
            "02/11/2026",
            "pt"
          ]
        ]
      ]
    ],
    "fixar": {
      "p": "Qual frase resume melhor esta aula?",
      "o": [
        [
          "O DNS acha o servidor pelo nome, o navegador pede, e o servidor responde",
          "Isso. Nome vira número, pedido vira resposta, e o navegador desenha."
        ],
        [
          "O domínio guarda os arquivos do site, e o https deixa a página mais rápida",
          "Quem guarda os arquivos é a hospedagem; o domínio é só o nome. E o https cifra, não acelera."
        ],
        [
          "A página fica no navegador, que só usa a internet para conferir o cadeado",
          "A página mora no servidor e chega a cada visita, pedido por pedido."
        ]
      ],
      "c": 0
    },
    "prova": [
      {
        "p": "O que o DNS faz?",
        "o": [
          [
            "Guarda os arquivos do site num servidor",
            "Esse é o trabalho da hospedagem. O DNS só traduz o nome."
          ],
          [
            "Cifra a conversa entre você e o site",
            "Esse é o papel do https. O DNS acha o número do computador."
          ],
          [
            "Troca o nome do site pelo número dele, o IP",
            "Isso. Os computadores se acham pelo número, e o DNS faz a tradução."
          ]
        ],
        "c": 2
      },
      {
        "p": "Um link antigo dá \"404 Not Found\". O que isso quer dizer?",
        "o": [
          [
            "O servidor respondeu: essa página não existe",
            "Isso. O site está no ar; aquela página é que não existe mais."
          ],
          [
            "O site inteiro saiu do ar e não responde mais",
            "Site fora do ar não responde, ou responde 500 ou 503. O 404 é uma resposta do servidor."
          ],
          [
            "O domínio do site não foi renovado a tempo",
            "Domínio vencido costuma dar erro de DNS ou cair numa página da registradora, e não o 404 do site."
          ]
        ],
        "c": 0
      }
    ],
    "tutor": [
      [
        "Qual a diferença entre domínio e hospedagem?",
        "O domínio é o nome, alugado por ano numa registradora, como o Registro.br. A hospedagem é o computador que guarda os arquivos e responde aos pedidos. O DNS liga os dois: diz em que computador aquele nome fica."
      ],
      [
        "Por que o meu site novo ainda não abre?",
        "Quase sempre é DNS: o domínio ainda não aponta para a hospedagem, ou as respostas antigas ainda não venceram. Confira se o registro que a hospedagem pediu foi criado e espere de minutos a algumas horas."
      ],
      [
        "O cadeado garante que o site é seguro?",
        "Garante que a conversa é cifrada e que o servidor controla aquele domínio. Não garante que o dono é honesto. Antes de digitar senha, confira o domínio na barra, letra por letra."
      ]
    ]
  },
  "0-7": {
    "tempo": 17,
    "peso": "simples",
    "video": "a0-7",
    "videoTipo": "curto",
    "opcional": false,
    "abertura": "Você já tentou abrir um {{arquivo}} do OneDrive sem {{internet}} e ele não abriu, ou apagou algo no PC e descobriu que sumiu do celular também. As duas coisas vêm do mesmo lugar, a {{nuvem}}, e esta aula mostra que ela não é mágica: é o computador de outra empresa, com as vantagens e os riscos que isso traz.",
    "blocos": [
      [
        "h2",
        "Para que serve"
      ],
      [
        "p",
        "Você já usa a nuvem o dia inteiro: o OneDrive guarda seus arquivos, o {{github|GitHub}} vai guardar seus projetos (módulo 3), a Vercel vai publicar seus {{site|sites}} (módulo 15), e o Claude pensa nos computadores da Anthropic. Cada vez que põe algo num desses lugares, você decide, quase sempre sem perceber, quem pode ver, quanto vai custar quando passar do limite grátis, o que acontece se o serviço parar e se dá para trabalhar sem internet."
      ],
      [
        "h2",
        "A explicação com analogia"
      ],
      [
        "p",
        "Guardar algo na nuvem é como alugar um box num **guarda-móveis**. A empresa cuida do prédio, da segurança e da energia, e um box pequeno sai de graça. Para entrar, você usa a sua **chave**, que aqui é o login: quem tem a sua chave entra no seu box. E você aceita as regras da casa: o que pode guardar, o que acontece se atrasar o pagamento e o aviso de que, se a empresa fechar, você precisa tirar as suas coisas antes."
      ],
      [
        "quebra",
        "Num guarda-móveis, a coisa sai da sua casa; na nuvem, quase sempre ela fica nos dois lugares, e o que você muda num aparece no outro. A nuvem também guarda cópias em vários {{disco|discos}}, às vezes em vários prédios. E ela não só guarda: trabalha. A Vercel {{rodar|roda}} o seu site e o Claude pensa nos computadores da Anthropic, como um guarda-móveis que, além de guardar, cozinha."
      ],
      [
        "h2",
        "Como funciona"
      ],
      [
        "h3",
        "Na nuvem quer dizer: num servidor de outra empresa"
      ],
      [
        "p",
        "Um arquivo na nuvem está gravado em {{servidor|servidores}} de uma empresa, dentro de {{data-center|data centers}}: prédios cheios de computadores, com energia de reserva e gente de plantão. Você chega até eles pela internet, pelo caminho da aula 0.6. Os serviços grandes guardam cada arquivo em mais de um disco, muitas vezes em mais de um prédio: o notebook pode ser roubado, e o arquivo continua lá."
      ],
      [
        "p",
        "Você salva `proposta.docx` na {{pasta}} do OneDrive no PC, e o {{programa}} {{sincronizar|sincroniza}}: manda uma cópia para os servidores da Microsoft, e minutos depois o {{aplicativo|app}} do celular mostra o arquivo. São três cópias, no PC, nos servidores e no celular, que o programa mantém iguais."
      ],
      [
        "p",
        "Um detalhe que pega muita gente: o Windows pode deixar arquivos só na nuvem. No {{explorador|Explorador}}, uma nuvem azul ao lado do arquivo quer dizer \"só disponível online\": ele aparece na lista, mas não está no disco, e sem internet não abre. Antes de viajar, clique com o botão direito na pasta e escolha \"Sempre manter neste dispositivo\"."
      ],
      [
        "h3",
        "Quatro nuvens do seu dia"
      ],
      [
        "p",
        "O OneDrive e o Google Drive guardam e sincronizam arquivos. O GitHub guarda uma cópia do histórico do {{git|Git}}. A Vercel publica o seu site e o mantém no ar com o seu PC desligado, porque ele está nos servidores dela. E o {{claude-code|Claude Code}} roda no seu PC, mas o {{modelo}} pensa nos servidores da Anthropic: sem internet, ele não responde."
      ],
      [
        "h3",
        "Custo: grátis até um limite"
      ],
      [
        "p",
        "O OneDrive grátis guarda 5 GB, cerca de 1.500 fotos de celular (página da Microsoft em 02/11/2026). Passou do limite? Segundo a Microsoft, você não envia nem edita nada novo, o e-mail do Outlook para e, depois de seis meses acima da cota, ela pode apagar o OneDrive inteiro. E o plano grátis da Vercel, o Hobby, é só para uso pessoal e não comercial: site de cliente pede o plano pago. Grátis tem regra; leia antes de pôr ali um projeto de negócio."
      ],
      [
        "h3",
        "Quem vê o que está lá"
      ],
      [
        "p",
        "Você e quem tiver o seu login (por isso a senha forte e a verificação em duas etapas importam); as pessoas com quem você compartilhou; e a própria empresa, dentro das regras dela. A armadilha mais comum é o compartilhamento \"qualquer pessoa com o link\": ele não pede login, e, se alguém encaminha o link num grupo, um desconhecido abre."
      ],
      [
        "h3",
        "Se a empresa cair, bloquear a conta ou fechar"
      ],
      [
        "p",
        "Empresa grande também cai. Em 20 de outubro de 2025, uma falha de {{dns|DNS}} num serviço da Amazon derrubou milhares de sites e apps, e a recuperação completa levou mais de 14 horas, segundo a própria Amazon. A conta também pode ficar bloqueada, se você perde o acesso ao login, e o serviço pode fechar. A defesa: o que importa fica em dois lugares que não dependem da mesma empresa, como um projeto no PC e no GitHub, ou um contrato no OneDrive e num HD externo."
      ],
      [
        "h3",
        "Sincronizar não é backup"
      ],
      [
        "p",
        "Sincronizar copia todas as mudanças, inclusive os erros: apagou um arquivo no PC, ele some da nuvem e do celular. Na conta pessoal, a lixeira do OneDrive guarda o que foi apagado por 30 dias, e depois elimina de vez. Um {{backup}} é outra coisa: uma cópia separada, que não muda quando o original muda. Para o que não pode se perder, tenha uma."
      ],
      [
        "h2",
        "Preveja antes de ver"
      ],
      [
        "prever",
        {
          "pergunta": "A pasta abaixo fica dentro do OneDrive, sincronizada com a nuvem e com o celular. Às 10h, um pedido de limpeza apaga a proposta no PC. O que você acha que acontece com a cópia da nuvem e com a do celular, e por onde a proposta volta?",
          "codigo": "C:\\Users\\SeuNome\\OneDrive\\relatorios\\proposta.docx\n(apagado no PC às 10:00)",
          "linguagem": "texto",
          "resposta": "Logo depois, o OneDrive copia a exclusão: a proposta some também da nuvem e do celular. Não sobra uma cópia boa em nenhuma das pastas sincronizadas, porque sincronizar copia todas as mudanças, inclusive os erros. Só a lixeira do OneDrive, no site do OneDrive, a guarda, e é por ela que a proposta volta. Na conta pessoal, ela guarda o que foi apagado por 30 dias, e depois elimina de vez. Por isso, para o que não pode se perder, vale uma cópia separada, que não sincroniza sozinha. Esta resposta segue a documentação da Microsoft citada nas Fontes; a exclusão não foi feita de verdade para esta aula."
        }
      ],
      [
        "h2",
        "Pare e responda"
      ],
      [
        "pergunta",
        {
          "p": "Você vai viajar e quer ler, no avião, sem internet, uma pasta de PDFs que está no OneDrive. No Explorador, os arquivos aparecem com uma nuvem azul ao lado. O que fazer antes de embarcar?",
          "o": [
            [
              "Nada: se o arquivo aparece na pasta, ele já está no PC",
              "A nuvem azul quer dizer \"só online\": o arquivo aparece na lista, mas não está no disco."
            ],
            [
              "Marcar a pasta como \"Sempre manter neste dispositivo\"",
              "Isso. O OneDrive baixa os arquivos, e eles passam a abrir sem internet."
            ],
            [
              "Criar na Área de Trabalho um atalho para essa pasta",
              "Um atalho só aponta para a pasta. Os arquivos continuam só na nuvem, e sem internet não abrem."
            ]
          ],
          "c": 1
        }
      ],
      [
        "pergunta",
        {
          "titulo": "Agora duvide",
          "p": "Você perguntou se pode apagar a cópia num HD externo, já que tudo está no OneDrive, e o Claude respondeu: \"Não apague. Sincronizar copia até o erro: apagou no PC, some da nuvem, e a lixeira só segura 30 dias.\" Essa resposta está certa? Se não, o que está errado?",
          "o": [
            [
              "Errado: a nuvem guarda cópias em vários prédios e nunca perde nada",
              "As cópias em vários prédios protegem de disco queimado na empresa, não de um arquivo apagado por você: a exclusão também é copiada."
            ],
            [
              "Errado: o OneDrive nunca apaga na nuvem o que você apaga no seu PC",
              "Apaga: sincronizar é copiar as mudanças, inclusive a exclusão. Por isso existe a lixeira de 30 dias."
            ],
            [
              "Está correta: sincronizar copia os erros, e a lixeira tem prazo",
              "Isso. Sincronizar não é backup. Conferir também é reconhecer quando a resposta está certa."
            ]
          ],
          "c": 2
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
            "\"Está no OneDrive, então está no meu PC.\"",
            "Pode estar só na nuvem (ícone de nuvem azul). Sem internet, esse arquivo não abre."
          ],
          [
            "\"Está sincronizado, então tenho backup.\"",
            "A sincronização copia também o que você apaga ou estraga. Backup é uma cópia que não muda junto."
          ],
          [
            "\"É grátis, então posso usar no meu negócio.\"",
            "Alguns planos grátis proíbem o uso comercial, como o Hobby da Vercel. Leia a regra do plano antes."
          ],
          [
            "\"Compartilhei por link, então é privado.\"",
            "\"Qualquer pessoa com o link\" abre para quem receber o link encaminhado, sem login."
          ],
          [
            "\"A empresa é grande, nunca vai cair.\"",
            "Em outubro de 2025, uma falha de DNS na Amazon parou milhares de serviços por horas. Tenha o importante em dois lugares."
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
          "p": "O que quer dizer um arquivo estar \"na nuvem\"?",
          "r": [
            "Está gravado em servidores de outra empresa, ligados o tempo todo.",
            "Você chega até ele pela internet, com o seu login.",
            "Ele pode estar também no seu aparelho, ou só lá."
          ]
        }
      ],
      [
        "lembrar",
        {
          "p": "Que perguntas fazer antes de pôr algo importante na nuvem?",
          "r": [
            "Quanto custa, e o que acontece, quando passar do limite grátis?",
            "Quem consegue ver?",
            "O que acontece se o serviço cair, bloquear a conta ou fechar?"
          ]
        }
      ],
      [
        "aprofundamento",
        {
          "tempo": 5,
          "blocos": [
            [
              "h3",
              "Os números de cada nuvem"
            ],
            [
              "tabela",
              {
                "colunas": [
                  "Serviço",
                  "O que faz por você",
                  "Grátis até (em 02/11/2026)",
                  "Se ele cair"
                ],
                "linhas": [
                  [
                    "OneDrive",
                    "Guarda e sincroniza arquivos",
                    "5 GB, divididos com os anexos do e-mail Outlook",
                    "O que está só online não abre; o guardado no PC, sim"
                  ],
                  [
                    "Google Drive",
                    "Guarda e sincroniza arquivos",
                    "15 GB, divididos com o Gmail e o Google Fotos",
                    "Mesma coisa: o que está só na nuvem fica fora"
                  ],
                  [
                    "GitHub",
                    "Guarda a cópia do seu histórico do Git",
                    "{{repositorio|Repositórios}} privados sem limite de quantidade, com recursos limitados",
                    "O histórico continua no seu PC; só o push espera"
                  ],
                  [
                    "Vercel, plano Hobby",
                    "Publica o site e roda funções",
                    "Uso pessoal e não comercial, com cotas por mês",
                    "O site sai do ar para todo mundo"
                  ],
                  [
                    "Claude",
                    "O modelo pensa nos servidores da Anthropic",
                    "Depende do seu plano",
                    "O Claude Code para de responder"
                  ]
                ]
              }
            ],
            [
              "p",
              "Os números são das páginas oficiais, conferidas em 02/11/2026, e mudam com o tempo. Em ordem de grandeza: os 15 GB do Google guardam umas três vezes as 1.500 fotos dos 5 GB do OneDrive, divididos com os seus e-mails. Para documentos de texto, cabe muita coisa; para fotos e vídeos, acaba rápido."
            ],
            [
              "p",
              "Dois trabalhos da tabela merecem uma frase. O GitHub recebe o histórico quando você faz o {{push}}, que o módulo 3 ensina. E a Vercel, além de entregar as páginas, roda pequenos programas no servidor quando a página pede, a {{funcao-servidor|função no servidor}}."
            ],
            [
              "h3",
              "O que acontece quando o limite estoura"
            ],
            [
              "p",
              "No OneDrive, segundo a Microsoft, os arquivos que já estão lá ficam só para leitura: dá para abrir, não para mudar nem sincronizar. O e-mail do Outlook, que divide os mesmos 5 GB, para de enviar e receber. E, depois de seis meses acima da cota, a Microsoft pode apagar o OneDrive com tudo dentro."
            ],
            [
              "p",
              "Na Vercel, quem estoura as cotas do plano Hobby em geral espera 30 dias para usar de novo. O plano pago começa em US$ 20 por usuário por mês (página do plano Hobby, atualizada em 14/09/2026). Antes de pôr um projeto de negócio numa nuvem grátis, leia duas coisas no plano: se o uso comercial é permitido e o que acontece quando o limite estoura."
            ],
            [
              "h3",
              "A empresa vê os seus arquivos?"
            ],
            [
              "p",
              "Nos serviços comuns, os arquivos ficam cifrados nos discos, mas quem guarda as chaves da cifra é a empresa, que segue os próprios termos de uso e a lei, inclusive ordens judiciais. Para arquivo pessoal, isso costuma bastar. Para documento de cliente, com dados de outras pessoas, vale parar e pensar em quem acessa: o módulo 11 trata de dados de terceiros. E senhas e chaves nunca vão num arquivo de texto na nuvem, nem num repositório."
            ],
            [
              "p",
              "Um repositório privado no GitHub quer dizer \"só quem tem acesso\", e o acesso pode mudar: quem você convidou ontem continua lendo até você tirar. A senha forte e a verificação em duas etapas, que protegem o seu login, são assunto do módulo 11."
            ],
            [
              "h3",
              "O caso da Amazon, por dentro"
            ],
            [
              "p",
              "Em 20 de outubro de 2025, o sistema que cuida do DNS de um {{banco-de-dados|banco de dados}} da Amazon, na região da Virgínia, nos Estados Unidos, falhou e deixou o endereço desse serviço sem nenhum {{ip|IP}}. Milhares de sites e apps que dependiam dele pararam, nos Estados Unidos e na Europa, segundo o relato da própria Amazon resumido pela imprensa. É o DNS da aula 0.6 derrubando um gigante. Nada se perdeu, mas, durante horas, ninguém conseguiu usar."
            ],
            [
              "h3",
              "Conta bloqueada e serviço que fecha"
            ],
            [
              "p",
              "O jeito mais comum de perder a própria conta é esquecer a senha e perder o celular da verificação em duas etapas sem ter guardado os códigos de recuperação: guarde esses códigos num lugar fora da conta. E serviço fecha de verdade: o site separado do Claude Design, em `claude.ai/design`, fecha em 14 de dezembro de 2026, e quem tinha projetos lá precisa movê-los antes, segundo a central de ajuda da Anthropic."
            ],
            [
              "h3",
              "Lixeira, versões e o Claude apagando arquivos"
            ],
            [
              "p",
              "Um exemplo do começo ao fim, que tem tudo a ver com quem usa o Claude Code em modo que não pede confirmação: você pede \"limpe os arquivos temporários desta pasta\", a pasta está dentro do OneDrive, e o Claude apaga alguns arquivos que não eram temporários. O OneDrive sincroniza a exclusão, e os arquivos somem do PC, da nuvem e do celular. O conserto é a lixeira do OneDrive, no site do OneDrive, dentro dos 30 dias. O OneDrive também guarda versões anteriores de um arquivo alterado, o que ajuda quando ele foi estragado em vez de apagado."
            ],
            [
              "p",
              "A pasta sincronizada protege do notebook roubado, mas não do erro. Num projeto com {{codigo|código}}, a cópia que segura é o histórico do Git. E não ponha uma pasta de projeto com Git dentro da pasta sincronizada: dois programas mexendo nos mesmos arquivos ao mesmo tempo se atrapalham, como a aula 3.1 avisa."
            ],
            [
              "h3",
              "As nuvens por trás das nuvens"
            ],
            [
              "p",
              "Três empresas alugam computadores em escala gigante para outras empresas: a Amazon (AWS), a Microsoft (Azure) e o Google (Google Cloud). Muitos serviços que você usa rodam em cima delas, e por isso uma queda numa dessas três derruba de uma vez apps que parecem não ter nada a ver um com o outro, como aconteceu em outubro de 2025."
            ],
            [
              "p",
              "Quem trabalha com isso divide a nuvem em três camadas. Na mais baixa, você aluga o computador cru e instala tudo (em inglês, IaaS). Na do meio, a empresa cuida do computador e você só manda o seu código, como na Vercel (PaaS). Na de cima, você usa um programa pronto, como o OneDrive, o Gmail ou o Claude (SaaS)."
            ],
            [
              "h3",
              "As perguntas que você deve estar se fazendo"
            ],
            [
              "lista",
              [
                "**A nuvem é mais segura que o meu PC?** Contra perda, roubo e defeito do aparelho, sim. Contra alguém entrar na sua conta, depende da senha e da verificação em duas etapas. Contra a empresa parar, só uma segunda cópia ajuda.",
                "**Custa?** Até o limite grátis, não. Acima dele, os planos pagos são mensais, e as regras do que acontece quando estoura variam de empresa para empresa.",
                "**O que é \"subir\" e \"baixar\"?** Subir é mandar do seu aparelho para a nuvem; baixar é trazer da nuvem para o aparelho."
              ]
            ]
          ]
        }
      ],
      [
        "fontes",
        [
          [
            "Perguntas frequentes sobre o armazenamento da Microsoft (5 GB e o que acontece acima da cota)",
            "https://support.microsoft.com/pt-br/onedrive/microsoft-storage-faqs",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Economizar espaço em disco com Arquivos do OneDrive Sob Demanda, Microsoft",
            "https://support.microsoft.com/pt-br/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Restaurar arquivos ou pastas excluídos no OneDrive (lixeira de 30 dias), Microsoft",
            "https://support.microsoft.com/pt-br/onedrive/restore-deleted-files-or-folders-in-onedrive",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Como funciona o armazenamento do Google (15 GB), Google One",
            "https://support.google.com/googleone/answer/9312312?hl=pt-BR",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Planos do GitHub, GitHub",
            "https://docs.github.com/pt/get-started/learning-about-github/githubs-plans",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Vercel Hobby Plan (uso pessoal e não comercial), Vercel",
            "https://vercel.com/docs/plans/hobby",
            "oficial",
            "02/11/2026"
          ],
          [
            "Amazon: This week’s AWS outage caused by major DNS failure, BleepingComputer",
            "https://www.bleepingcomputer.com/news/technology/amazon-this-weeks-aws-outage-caused-by-major-dns-failure/",
            "imprensa",
            "02/11/2026"
          ],
          [
            "Migrar do Claude Design independente para Claude (fecha em 14/12/2026), Anthropic",
            "https://support.claude.com/pt/articles/17440474-migrar-do-claude-design-independente-para-claude",
            "oficial",
            "02/11/2026",
            "pt"
          ]
        ]
      ]
    ],
    "fixar": {
      "p": "Qual frase resume melhor esta aula?",
      "o": [
        [
          "A nuvem é um lugar seguro por natureza: o que está lá não se perde",
          "Ela protege do aparelho perdido, mas não do erro sincronizado, da conta bloqueada nem do serviço que fecha."
        ],
        [
          "Nuvem é o computador de outra empresa, com as regras dela",
          "Isso. Por isso vale saber o custo, quem vê e o que acontece se o serviço parar."
        ],
        [
          "Nuvem e backup são a mesma coisa, só que a nuvem é automática",
          "Sincronizar copia até os erros. Backup é uma cópia que não muda junto."
        ]
      ],
      "c": 1
    },
    "prova": [
      {
        "p": "Você apagou sem querer um arquivo na pasta do OneDrive do PC. O que acontece com a cópia da nuvem?",
        "o": [
          [
            "Fica intacta na nuvem, porque a nuvem é o backup",
            "A sincronização copia a exclusão. Ela vai para a lixeira do OneDrive, e não fica intacta."
          ],
          [
            "Vai para a lixeira do OneDrive, por 30 dias",
            "Isso. Na conta pessoal, dá para recuperar por 30 dias; depois, some de vez."
          ],
          [
            "Some na hora, sem nenhum jeito de recuperar",
            "Há a lixeira, que guarda por 30 dias na conta pessoal."
          ]
        ],
        "c": 1
      },
      {
        "p": "Por que um site publicado na Vercel continua no ar com o seu PC desligado?",
        "o": [
          [
            "Porque o navegador de quem visita guarda o site",
            "O navegador guarda cópias temporárias; quem entrega o site é o servidor."
          ],
          [
            "Porque a Vercel copia o site do PC a cada visita",
            "A Vercel não busca nada no seu PC: os arquivos já estão nos servidores dela."
          ],
          [
            "Porque está nos servidores da Vercel, sempre ligados",
            "Isso. É o computador de outra empresa, ligado o tempo todo."
          ]
        ],
        "c": 2
      }
    ],
    "tutor": [
      [
        "A nuvem é mais segura que o meu PC?",
        "Contra perda, roubo e defeito do aparelho, sim, porque a empresa guarda cópias em vários discos. Contra alguém entrar na sua conta, depende da senha e da verificação em duas etapas. Contra a empresa parar ou fechar, só uma segunda cópia em outro lugar ajuda."
      ],
      [
        "O que é a nuvem azul no Explorador?",
        "É o OneDrive dizendo que o arquivo está só online: aparece na lista, mas não está no disco, e sem internet não abre. Para ter sem internet, clique com o botão direito e escolha \"Sempre manter neste dispositivo\"."
      ],
      [
        "Sincronizar não é backup? Por quê?",
        "Porque a sincronização copia todas as mudanças, inclusive apagar e estragar. Backup é uma cópia separada, que não muda quando o original muda. Na conta pessoal do OneDrive, a lixeira guarda o que foi apagado por 30 dias."
      ]
    ]
  },
  "0-8": {
    "tempo": 41,
    "peso": "tecnica",
    "video": "a0-8",
    "videoTipo": "curto",
    "opcional": false,
    "abertura": "O Claude terminou um {{site}} e disse \"abra http://{{localhost}}:8000\": no PC abriu, mas o mesmo endereço no celular deu erro, e no computador de outra pessoa também. Nada quebrou: esse endereço só existe dentro do seu próprio computador, e esta aula mostra por quê e o que muda quando um site é publicado.",
    "blocos": [
      [
        "h2",
        "Para que serve"
      ],
      [
        "p",
        "Quando o Claude faz um site para você, quase sempre ele liga um {{servidor-local}} e entrega um endereço que começa com `http://localhost`. Isso é a oficina: você vê o site funcionando, sem publicar nada. Mas a oficina tem duas regras que pegam todo iniciante: o endereço só funciona no seu PC, e só enquanto o {{programa}} que entrega as páginas estiver {{rodar|rodando}}."
      ],
      [
        "p",
        "Entender isso evita três tropeços: mandar um link de localhost a um cliente, que não abre nada do lado dele; achar que o site \"sumiu\" ao fechar uma janela, quando os {{arquivo|arquivos}} continuam na {{pasta}}; e se assustar com \"Não é possível acessar esse site\", que aqui quase sempre quer dizer só \"o {{servidor}} está desligado\". E é o degrau antes de publicar, no módulo 15."
      ],
      [
        "h2",
        "A explicação com analogia"
      ],
      [
        "p",
        "Pense no seu PC como um **prédio** com milhares de **salas numeradas**, que são as {{porta|portas}}. Ligar um servidor local é abrir uma sala, a 8000 por exemplo, e pôr alguém lá dentro para atender. A palavra **localhost** quer dizer \"este prédio, o prédio onde eu estou\". Quem está dentro do prédio, que é você no PC, bate na sala 8000 e é atendido. Quem está em outro prédio, como o seu celular ou o computador de um cliente, e diz \"localhost, sala 8000\", está falando do prédio onde ele mesmo está, e lá não tem ninguém naquela sala. Publicar o site é alugar uma **loja na avenida**: um endereço que qualquer pessoa da cidade acha, aberto o dia inteiro."
      ],
      [
        "quebra",
        "Num prédio de verdade, a sala existe mesmo vazia. Uma porta de rede só existe enquanto um programa está ouvindo nela: fechou o programa, a sala some, e quem bate recebe \"conexão recusada\". Um prédio de verdade também não deixa duas pessoas atenderem a mesma sala; o Windows, às vezes, deixa, e o laboratório quebrado desta aula é sobre isso. Um aviso de vocabulário: na aula 0.0, a sala era a pasta em que o Claude Code trabalha; aqui, sala quer dizer sempre porta."
      ],
      [
        "h2",
        "Como funciona"
      ],
      [
        "h3",
        "localhost: o computador falando com ele mesmo"
      ],
      [
        "p",
        "Localhost é o nome que todo aparelho usa para falar consigo mesmo. Ele corresponde ao {{ip|endereço IP}} `127.0.0.1`, e o próprio sistema resolve esse nome, sem perguntar ao {{dns|DNS}} da {{internet}}. No PC, `localhost` é o PC; no celular, é o celular; no computador do cliente, é o computador do cliente."
      ],
      [
        "p",
        "No PC, o {{navegador}} pede `http://localhost:8000`, e o pedido nem sai do computador: vai direto ao programa que está ouvindo na porta 8000, que responde com a página. No celular, o mesmo endereço olha para o próprio celular, não acha ninguém ouvindo na porta 8000 e mostra conexão recusada. Por isso, um endereço com `localhost` nunca serve para mandar a outra pessoa: leia \"está rodando em localhost\" como \"está rodando aqui, no seu PC, para você conferir\"."
      ],
      [
        "h3",
        "Porta: o número da sala"
      ],
      [
        "p",
        "Um computador roda muitos programas que usam a rede, e a porta é o número que diz qual deles recebe cada conversa. Os sites publicados usam a 443 (https) e a 80 (http), que o navegador esconde do endereço. Os servidores locais usam outros números: o servidor do {{python|Python}} costuma usar a 8000; outras ferramentas que o Claude usa, a 3000 ou a 5173. Em `http://localhost:8000`, o `:8000` é a porta. Dois projetos querendo a mesma porta? Um precisa mudar de número, como 8001, ou um atrapalha o outro."
      ],
      [
        "h3",
        "O servidor local: um programa que só vive enquanto roda"
      ],
      [
        "p",
        "O jeito mais simples de ter um servidor local no Windows é o Python, que traz um servidor pronto. O Python não vem com o Windows: o laboratório confere se ele está no seu PC e, se faltar, instala. O {{comando}} é `python -m http.server 8000 --bind 127.0.0.1`. Parte por parte: `python` roda o Python; `-m http.server` usa o servidor que vem com ele, que entrega os arquivos da pasta onde você está; `8000` é a porta; e `--bind 127.0.0.1` manda ouvir só pedidos do próprio PC. Ao ligar, ele responde com esta linha, que é a saída real:"
      ],
      [
        "saida",
        "Serving HTTP on 127.0.0.1 port 8000 (http://127.0.0.1:8000/) ..."
      ],
      [
        "p",
        "Em português: \"servindo HTTP no 127.0.0.1, porta 8000\". A janela fica ocupada, sem cursor novo, porque o programa está esperando pedidos; enquanto ela estiver aberta, o site existe. A cada página aberta, aparece uma linha nova, como estas, também reais:"
      ],
      [
        "saida",
        "127.0.0.1 - - [02/Nov/2026 04:35:40] \"GET / HTTP/1.1\" 200 -\n127.0.0.1 - - [02/Nov/2026 04:35:40] code 404, message File not found\n127.0.0.1 - - [02/Nov/2026 04:35:40] \"GET /favicon.ico HTTP/1.1\" 404 -"
      ],
      [
        "p",
        "A primeira é a página `/` entregue com 200, o \"deu certo\" da aula 0.6. As outras são o navegador pedindo sozinho o iconezinho da aba, o `favicon.ico`, que a pasta não tem: 404, e não é erro seu. Quando o endereço não tem nome de arquivo, o servidor procura um `index.html`; se não achar, mostra a lista de todos os arquivos da pasta. Por isso, nunca ligue um servidor numa pasta como Documentos \"só para testar\": ele entregaria a lista de tudo o que está lá."
      ],
      [
        "p",
        "Para desligar, clique na janela do servidor e aperte Ctrl+C. A resposta real é esta, e o cursor volta:"
      ],
      [
        "saida",
        "Keyboard interrupt received, exiting."
      ],
      [
        "p",
        "Em português: \"recebi a interrupção do teclado, saindo\". Agora, recarregar a página no navegador do PC mostra esta tela, lida no Chrome em português no teste feito para esta aula:"
      ],
      [
        "saida",
        "Não é possível acessar esse site\n\nA conexão com localhost foi recusada.\n\nTente:\n\nVerificar a conexão\nVerificar o proxy e o firewall\nERR_CONNECTION_REFUSED"
      ],
      [
        "p",
        "`ERR_CONNECTION_REFUSED` quer dizer \"conexão recusada\": o pedido chegou ao prédio certo, mas ninguém atende na sala 8000. A internet não tem nada a ver com isso. E os arquivos continuam na pasta, intactos: ligando o servidor de novo, o site volta."
      ],
      [
        "h3",
        "Site publicado: os mesmos arquivos, em outro computador"
      ],
      [
        "p",
        "Publicar é copiar os mesmos arquivos para um servidor ligado o tempo todo, alcançável pela internet, com {{dominio|domínio}} e {{https}}, como na aula 0.6. Nada muda nos arquivos; muda quem consegue chegar até eles e por quanto tempo:"
      ],
      [
        "tabela",
        {
          "colunas": [
            "",
            "Servidor local",
            "Site publicado"
          ],
          "linhas": [
            [
              "Endereço",
              "`http://localhost:8000`",
              "`https://seusite.com.br` ou `seu-projeto.vercel.app`"
            ],
            [
              "Quem abre",
              "Só o seu PC",
              "Qualquer pessoa com o link"
            ],
            [
              "Quando funciona",
              "Enquanto o programa roda e o PC está ligado",
              "O tempo todo"
            ],
            [
              "https",
              "Não precisa",
              "Sim, em geral automático"
            ],
            [
              "Custo",
              "Zero",
              "Grátis até um limite, para site pequeno"
            ]
          ]
        }
      ],
      [
        "p",
        "E por que não publicar do seu PC? Ele teria de ficar ligado o dia inteiro, com uma porta aberta para a internet inteira, o que expõe o PC a ataques. A {{hospedagem}} faz isso melhor, e de graça para site pequeno. Para mostrar o trabalho a alguém, publique, mesmo que num endereço provisório."
      ],
      [
        "h3",
        "As perguntas que você deve estar se fazendo"
      ],
      [
        "lista",
        [
          "**Preciso instalar alguma coisa?** Só o Python, que o laboratório confere e, se faltar, instala. Se ainda assim não funcionar, deixe o laboratório para depois da aula 2.2, que explica a instalação passo a passo.",
          "**Custa?** Nada. O servidor local roda no seu PC, sem conta e sem internet."
        ]
      ],
      [
        "h2",
        "Preveja antes de ver"
      ],
      [
        "prever",
        {
          "pergunta": "O que você acha que este comando faz, se rodar dentro de uma pasta que tem um `index.html`?",
          "codigo": "python -m http.server 8000 --bind 127.0.0.1",
          "linguagem": "powershell",
          "resposta": "Liga um servidor local: um programa que entrega os arquivos da pasta onde você está para quem pedir, na porta 8000, e só para este computador, que é o que o `--bind 127.0.0.1` diz. Enquanto a janela estiver aberta, `http://localhost:8000` mostra o `index.html` no navegador do PC. A janela fica ocupada, mostrando uma linha a cada pedido; Ctrl+C desliga, e o endereço para de responder."
        }
      ],
      [
        "h2",
        "Pare e responda"
      ],
      [
        "pergunta",
        {
          "p": "O Claude terminou um site e disse \"está rodando em http://localhost:5173\". Você manda esse link para um cliente. O que acontece quando ele abre?",
          "o": [
            [
              "Abre o site, porque o link é o mesmo que funciona no seu PC",
              "O link é o mesmo, mas localhost quer dizer \"este aparelho\": no do cliente, aponta para o computador dele."
            ],
            [
              "Abre só se o seu PC estiver ligado com o servidor rodando",
              "Mesmo com o seu PC ligado, o localhost do cliente é o computador dele. Para ele abrir, o site precisa ser publicado."
            ],
            [
              "Dá erro: o localhost dele é o próprio computador dele",
              "Isso. Para outra pessoa abrir, o site precisa estar publicado num servidor com endereço público."
            ]
          ],
          "c": 2
        }
      ],
      [
        "pergunta",
        {
          "titulo": "Agora duvide",
          "p": "Você fechou a janela do {{powershell|PowerShell}} e o site do localhost sumiu. O Claude explicou: \"Fechar a janela apagou os arquivos do site. Vou precisar criar tudo de novo antes de ligar o servidor outra vez.\" Essa resposta está certa? Se não, o que está errado?",
          "o": [
            [
              "Está correta: o servidor guarda os arquivos enquanto está ligado",
              "O servidor só lê os arquivos da pasta e entrega. Eles nunca saíram do disco."
            ],
            [
              "Errado: os arquivos estão na pasta; é só ligar o servidor",
              "Isso. Fechar a janela desligou o programa que entregava as páginas. Ligue o servidor de novo, e o site volta."
            ],
            [
              "Errado: o site continua no ar; é só recarregar a página",
              "Sem o programa rodando, ninguém atende na porta: recarregar mostra \"A conexão com localhost foi recusada\"."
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
            "\"Mandei o link do localhost, então o cliente consegue ver.\"",
            "Localhost é o aparelho de quem abre. Para outra pessoa ver, publique o site."
          ],
          [
            "\"Fechei o {{terminal}} e perdi o site.\"",
            "Os arquivos continuam na pasta. Fechar a janela só desligou o servidor: ligue de novo."
          ],
          [
            "\"Liguei o servidor de novo e aparece o site velho.\"",
            "Pode haver um servidor antigo ligado na mesma porta, em outra janela. Desligue-o com Ctrl+C, ou use outra porta."
          ],
          [
            "\"ERR_CONNECTION_REFUSED quer dizer que a internet caiu.\"",
            "Quer dizer que nenhum programa está atendendo naquela porta. O localhost nem usa a internet."
          ],
          [
            "\"Vou ligar o servidor na pasta Documentos para testar.\"",
            "Sem um index.html, ele mostra a lista de tudo o que está na pasta. Use uma pasta só com o site."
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
          "p": "Por que http://localhost:8000 abre no seu PC e não no celular?",
          "r": [
            "Localhost quer dizer \"este aparelho\", em cada aparelho.",
            "No PC, um programa está ouvindo na porta 8000; no celular, não.",
            "Para outras pessoas abrirem, o site precisa ser publicado."
          ]
        }
      ],
      [
        "lembrar",
        {
          "p": "O que acontece quando você aperta Ctrl+C na janela do servidor local?",
          "r": [
            "O programa servidor para.",
            "O endereço deixa de responder, com conexão recusada.",
            "Os arquivos continuam na pasta, e o site volta quando você liga de novo."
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
          "titulo": "Ligue um site no localhost e veja ele sumir",
          "lugar": "No PC, no PowerShell e no navegador; depois no celular",
          "tempo": "15 minutos, mais 5 se precisar instalar o Python",
          "antes": "Você vai ligar um servidor local de verdade, abrir o site no navegador do PC, ver que o celular não abre o mesmo endereço e ver o site sumir quando o servidor desliga. Precisa do Python no PC: os passos 2 a 5 conferem se ele está lá e, se faltar, instalam, do mesmo jeito que a aula 2.2. Os comandos foram rodados de verdade para escrever esta aula, no Windows 11 com o Python 3.12, numa pasta de teste (o Ctrl+C, com o sinal equivalente), e a tela do passo 13 foi lida no Chrome em português; as saídas abaixo são as reais, com a data e a hora daquele dia. Os passos 10 e 11, no celular, não foram testados em aparelho, nem a instalação dos passos 3 e 4. Pelo {{claude-code|Claude Code}}: você também pode colar no Claude Code \"crie C:\\Projetos\\site-local com um index.html simples e ligue nela, em segundo plano, um servidor com python -m http.server 8000 --bind 127.0.0.1\"; ele liga, e você desliga pedindo \"desligue o servidor que você ligou\". Esse caminho não foi testado, e nele você não vê a janela do servidor, que é a parte mais instrutiva. Pelo {{app|app}} do Claude não dá: o servidor precisa rodar no seu PC.",
          "passos": [
            {
              "faz": "Abra o terminal: aperte as teclas Windows e X juntas e escolha Terminal (em alguns PCs, Windows PowerShell).",
              "espera": "Abre uma janela com um texto como PS C:\\Users\\SeuNome> e o cursor piscando."
            },
            {
              "faz": "Confira se o Python está instalado: cole este comando e aperte Enter.",
              "cola": "python --version",
              "saida": "Python 3.12.10",
              "espera": "Aparece Python seguido de um número de versão; o seu pode ser outro. Se apareceu, pule para o passo 6. Se aparecer que o termo 'python' não é reconhecido, ou uma linha que começa com \"Python was not found\", o Python não está instalado: faça os passos 3 a 5."
            },
            {
              "faz": "Só se o passo 2 não mostrou a versão: instale o Python 3.12 com o {{winget}}, o instalador de programas que já vem no Windows. É a mesma instalação da aula 2.2, que explica cada detalhe com calma.",
              "cola": "winget install Python.Python.3.12",
              "espera": "O winget baixa o instalador oficial do python.org e instala. Na primeira vez, ele pode pedir para aceitar os termos das fontes: digite Y e aperte Enter. Se o Windows perguntar se o programa pode fazer alterações, clique em Sim. O winget costuma terminar com \"Successfully installed\". Não testado: o PC do teste já tinha o Python."
            },
            {
              "faz": "Só se instalou no passo 3: feche o terminal e abra outro, como no passo 1.",
              "espera": "Abre um terminal novo. Só um terminal aberto depois da instalação enxerga o Python; o que já estava aberto não vê o programa novo."
            },
            {
              "faz": "Só se instalou: confira de novo no terminal novo.",
              "cola": "python --version",
              "saida": "Python 3.12.10",
              "espera": "Aparece Python 3.12 seguido de um número. Se ainda disser que não reconhece o termo, veja \"Se der errado\"."
            },
            {
              "faz": "Cole este comando e aperte Enter. Ele cria a pasta C:\\Projetos\\site-local, entra nela e grava um index.html com uma frase.",
              "cola": "New-Item -ItemType Directory -Force C:\\Projetos\\site-local | Out-Null; Set-Location C:\\Projetos\\site-local; Set-Content -Path index.html -Encoding utf8 -Value '<meta charset=\"utf-8\"><h1>Meu site local</h1><p>Se você está lendo isto, o servidor está ligado.</p>'",
              "espera": "Nada aparece além de uma linha nova, que agora começa com PS C:\\Projetos\\site-local>: a pasta e o arquivo foram criados."
            },
            {
              "faz": "Cole este comando e aperte Enter:",
              "cola": "python -m http.server 8000 --bind 127.0.0.1",
              "saida": "Serving HTTP on 127.0.0.1 port 8000 (http://127.0.0.1:8000/) ...",
              "espera": "Aparece essa linha e a janela fica presa, sem um PS novo: o servidor está rodando. Deixe essa janela aberta."
            },
            {
              "faz": "Abra o navegador do PC, como o Chrome ou o Edge.",
              "espera": "O navegador abre numa página qualquer, com a barra de endereço no alto."
            },
            {
              "faz": "Clique na barra de endereço, cole o endereço abaixo e aperte Enter.",
              "cola": "http://localhost:8000",
              "saida": "127.0.0.1 - - [02/Nov/2026 04:35:40] \"GET / HTTP/1.1\" 200 -\n127.0.0.1 - - [02/Nov/2026 04:35:40] code 404, message File not found\n127.0.0.1 - - [02/Nov/2026 04:35:40] \"GET /favicon.ico HTTP/1.1\" 404 -",
              "espera": "Aparece \"Meu site local\" em letras grandes, com a frase embaixo. Na janela do PowerShell surgem linhas como as do quadro, com a sua data e hora: o 200 é a página entregue; o 404 é o navegador pedindo o ícone da aba, que a pasta não tem, e não é erro seu."
            },
            {
              "faz": "No celular, abra o navegador.",
              "espera": "O navegador do celular abre, com a barra de endereço no alto. Não testado em aparelho."
            },
            {
              "faz": "Na barra de endereço do celular, digite o mesmo endereço, http://localhost:8000, e toque em Ir.",
              "espera": "Erro. No Chrome do celular, uma tela como \"Não é possível acessar esse site\", com ERR_CONNECTION_REFUSED: o localhost do celular é o próprio celular, e lá nada atende na porta 8000. Este passo não foi testado em aparelho."
            },
            {
              "faz": "Na janela do PowerShell, aperte as teclas Ctrl e C juntas.",
              "saida": "Keyboard interrupt received, exiting.",
              "espera": "O servidor para, e a linha PS C:\\Projetos\\site-local> volta."
            },
            {
              "faz": "No navegador do PC, recarregue a página com F5.",
              "saida": "Não é possível acessar esse site\n\nA conexão com localhost foi recusada.\n\nTente:\n\nVerificar a conexão\nVerificar o proxy e o firewall\nERR_CONNECTION_REFUSED",
              "espera": "O site sumiu do navegador, mas os arquivos continuam na pasta: ninguém atende mais na porta 8000."
            },
            {
              "faz": "Para ligar o servidor de novo: no PowerShell, aperte a seta para cima, que traz o último comando de volta, e aperte Enter.",
              "saida": "Serving HTTP on 127.0.0.1 port 8000 (http://127.0.0.1:8000/) ...",
              "espera": "A mesma linha do passo 7 aparece, e a janela fica presa de novo: o servidor voltou."
            },
            {
              "faz": "No navegador do PC, aperte F5.",
              "espera": "O site volta, porque os arquivos nunca saíram da pasta."
            },
            {
              "faz": "Para terminar, na janela do PowerShell, aperte Ctrl e C juntas.",
              "saida": "Keyboard interrupt received, exiting.",
              "espera": "O servidor para de vez, e a linha PS C:\\Projetos\\site-local> volta."
            }
          ],
          "errado": "se o passo 2 ou o 7 responder \"Python was not found; run without arguments to install from the Microsoft Store, or disable this shortcut from Settings > Apps > Advanced app settings > App execution aliases.\", o Windows só tem um atalho para a loja, e não o Python de verdade; se responder que o termo \"python\" não é reconhecido, o Python não está instalado. Nos dois casos, faça os passos 3 a 5; se o passo 5 ainda não mostrar a versão, a aula 2.2 explica o que fazer, e este laboratório pode esperar até lá. Se o navegador mostrar outro site, ou um site velho, pode haver um servidor antigo ligado na mesma porta: é o laboratório quebrado abaixo. Se o passo 9 mostrar uma lista de arquivos em vez da página, o servidor foi ligado numa pasta sem index.html: aperte Ctrl+C, confira se a linha começa com PS C:\\Projetos\\site-local> e ligue de novo.",
          "naoTestado": "Os passos 10 e 11, no celular, não foram rodados em aparelho: o teste foi feito só no PC. A instalação do Python (passos 3 e 4) também não foi rodada, porque o PC do teste já tinha o Python 3.12.10; o comando é o mesmo da aula 2.2. O caminho alternativo pelo Claude Code, descrito no começo, também não foi rodado, porque exige o Claude Code interativo. Os comandos, as saídas do servidor e a tela do Chrome no PC foram testados de verdade."
        }
      ],
      [
        "h2",
        "Laboratório quebrado"
      ],
      [
        "quebrado",
        {
          "titulo": "Laboratório quebrado: o site velho que não sai da tela",
          "texto": "Alguém ligou o servidor da pasta site-local numa janela do PowerShell e minimizou a janela. Mais tarde, pediu ao Claude um site novo em outra pasta, abriu outra janela do PowerShell nessa pasta e rodou o comando abaixo. A janela nova respondeu normalmente. Mas o navegador, em http://localhost:8000, continua mostrando o site velho, mesmo com F5. E, enquanto a página recarrega, a janela nova não mostra nenhuma linha de pedido. Descubra o motivo antes de ver a causa.",
          "cola": "python -m http.server 8000 --bind 127.0.0.1",
          "saida": "Serving HTTP on 127.0.0.1 port 8000 (http://127.0.0.1:8000/) ...",
          "dica": "O problema não está no comando nem nos arquivos novos. Pense em quem está respondendo: se a janela nova não registra pedido nenhum, outro programa está atendendo na porta 8000.",
          "resposta": "O servidor antigo continua ligado, na janela minimizada, na mesma porta 8000. No Windows, o Python deixa o segundo servidor ligar numa porta já ocupada sem dar erro, e quem responde é o antigo: no teste feito para esta aula, ele atendeu 6 pedidos de 6, embora o Windows não garanta qual dos dois atende. O conserto: ache a janela antiga e aperte Ctrl+C, ou feche a janela; depois recarregue a página. Outro caminho é usar outra porta no servidor novo, como 8001, e abrir http://localhost:8001. Para ver quem está ouvindo numa porta, o comando `netstat -ano | findstr :8000` mostra uma linha LISTENING por servidor; no teste, apareceram duas, `TCP 127.0.0.1:8000 0.0.0.0:0 LISTENING 42640` e outra igual terminando em 10832, que é o número de cada programa no Windows."
        }
      ],
      [
        "aprofundamento",
        {
          "tempo": 3,
          "blocos": [
            [
              "h3",
              "localhost, 127.0.0.1 e ::1"
            ],
            [
              "p",
              "`localhost` e `127.0.0.1` levam ao mesmo lugar: um é nome, o outro é número. Na versão nova dos endereços IP, o IPv6, o mesmo \"eu\" se escreve `::1`. Nenhum dos três passa pela internet nem pela placa de rede: o pedido dá a volta dentro do próprio computador."
            ],
            [
              "h3",
              "Abrir o site local no celular, na mesma rede"
            ],
            [
              "p",
              "Sem o `--bind 127.0.0.1`, o servidor do Python ouve todas as interfaces de rede do PC, segundo a documentação dele. Aí o celular, no mesmo Wi-Fi, consegue abrir o site pelo IP do PC na rede de casa, um número como `192.168.0.15`, seguido de `:8000`. Na primeira vez, o Firewall do Windows costuma perguntar se o Python pode receber conexões; numa rede pública, como a de um café, a resposta segura é não, porque qualquer pessoa daquela rede poderia bater na sua sala."
            ],
            [
              "p",
              "Mesmo assim, isso não é publicar: só funciona dentro da mesma rede, enquanto o PC está ligado e o servidor está rodando. Para quem está fora da sua casa, o endereço continua não existindo. E repare que, mesmo na mesma rede, digitar `localhost` no celular continua apontando para o celular: o que funciona é o IP do PC."
            ],
            [
              "h3",
              "Dois cliques no arquivo e servidor local não são a mesma coisa"
            ],
            [
              "p",
              "Na aula 0.3, você abriu um {{html|HTML}} com dois cliques, sem servidor nenhum. Nesse caso, o endereço na barra começa com `file:///C:/`, e o navegador lê o arquivo direto do {{disco}}. Funciona para página simples. Mas algumas coisas só funcionam quando a página chega por `http://`: uma página que busca outros arquivos com {{javascript|JavaScript}}, por exemplo, é bloqueada pelo Chrome quando aberta como arquivo, por segurança."
            ],
            [
              "p",
              "Este curso é um caso desses: ele carrega as aulas sob demanda, e não abre com dois cliques no `index.html`. É por isso que, para sites de verdade, o Claude prefere ligar um servidor local, e não mandar você dar dois cliques."
            ],
            [
              "h3",
              "O servidor do Python é só para a oficina"
            ],
            [
              "p",
              "A própria documentação do Python avisa que o `http.server` não é recomendado para uso em produção, isto é, para atender o público, porque só faz verificações básicas de segurança. Ele serve para você conferir o site no seu PC. As outras ferramentas que o Claude usa para sites, nas portas 3000 ou 5173, seguem a mesma lógica: são servidores de desenvolvimento, feitos para a oficina, e muitos recarregam a página sozinhos quando um arquivo muda."
            ],
            [
              "h3",
              "Portas ocupadas e servidores esquecidos"
            ],
            [
              "p",
              "Se a porta 8000 estiver ocupada, use outra, como 8001, no comando e no endereço. Mas confira antes se não ficou um servidor antigo ligado numa janela minimizada: no Windows, o Python deixa um segundo servidor ligar numa porta já ocupada sem dar erro, e quem continua respondendo pode ser o antigo. É o assunto do laboratório quebrado, que mostra também o comando que lista quem está ouvindo numa porta."
            ],
            [
              "p",
              "O número da porta não tem significado especial: 3000, 5173 e 8000 são costumes de cada ferramenta. O que importa é que cada servidor tenha a sua, e que o endereço use o mesmo número do comando."
            ],
            [
              "h3",
              "Por que o seu PC é um servidor ruim para o público"
            ],
            [
              "p",
              "Além de precisar ficar ligado o dia inteiro, o PC de casa tem um endereço na internet que muda de tempos em tempos, porque a operadora troca o IP da sua casa. E abrir uma porta do seu computador para a internet inteira expõe tudo o que roda nele. A hospedagem resolve as três coisas."
            ],
            [
              "p",
              "Quando você só quer mostrar o trabalho a alguém, há caminhos mais curtos que montar uma hospedagem: publicar num endereço provisório, como os que a Vercel e o GitHub Pages dão de graça, ou mandar uma página publicada pelo próprio Claude, que a aula 6B.3 mostra."
            ]
          ]
        }
      ],
      [
        "fontes",
        [
          [
            "Como configurar um servidor de testes local, MDN",
            "https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server",
            "comunidade",
            "02/11/2026",
            "pt"
          ],
          [
            "http.server (aviso de produção, --bind e porta 8000), documentação do Python",
            "https://docs.python.org/pt-br/3/library/http.server.html",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Port (glossário), MDN",
            "https://developer.mozilla.org/pt-BR/docs/Glossary/Port",
            "comunidade",
            "02/11/2026",
            "pt"
          ],
          [
            "netstat, Microsoft",
            "https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/netstat",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "O que é um servidor web?, MDN",
            "https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server",
            "comunidade",
            "02/11/2026",
            "pt"
          ]
        ]
      ]
    ],
    "fixar": {
      "p": "Qual frase resume melhor esta aula?",
      "o": [
        [
          "O localhost é o endereço do seu site na internet enquanto o PC está ligado",
          "O localhost nem usa a internet: cada aparelho entende como ele mesmo. Para os outros, só publicando."
        ],
        [
          "O localhost é o seu PC falando com ele mesmo; para os outros abrirem, publique",
          "Isso. O servidor local é a oficina; o site publicado fica num servidor ligado sempre."
        ],
        [
          "Fechar o servidor local apaga o site, e publicar é a única cópia segura",
          "Fechar o servidor só desliga quem entrega as páginas. Os arquivos continuam na pasta."
        ]
      ],
      "c": 1
    },
    "prova": [
      {
        "p": "Você abre http://localhost:8000 no celular, com o servidor rodando no PC. O que acontece?",
        "o": [
          [
            "Abre o site do PC, porque é a mesma internet",
            "O localhost do celular é o próprio celular. O pedido nem sai dele."
          ],
          [
            "Dá erro: o localhost do celular é o próprio celular",
            "Isso. Lá não há programa nenhum atendendo na porta 8000."
          ],
          [
            "Abre só se o celular estiver no mesmo Wi-Fi do PC",
            "Mesmo na mesma rede, \"localhost\" no celular aponta para o celular. Na mesma rede, seria preciso usar o IP do PC."
          ]
        ],
        "c": 1
      },
      {
        "p": "O que quer dizer o :8000 em http://localhost:8000?",
        "o": [
          [
            "É a porta: o número do programa que atende",
            "Isso. Cada servidor ouve numa porta, e o número diz qual programa recebe o pedido."
          ],
          [
            "É a velocidade da conexão com o servidor local",
            "Não tem a ver com velocidade. É o número da porta."
          ],
          [
            "É a versão do site que está sendo aberta agora",
            "Não tem a ver com versão. É o número da porta em que o servidor ouve."
          ]
        ],
        "c": 0
      }
    ],
    "tutor": [
      [
        "Por que o localhost não abre no celular?",
        "Porque localhost quer dizer \"este aparelho\". No celular, ele aponta para o próprio celular, onde nenhum programa atende na porta 8000. Para outras pessoas abrirem, o site precisa ser publicado num servidor com endereço público."
      ],
      [
        "Fechei o terminal. Perdi o site?",
        "Não. Os arquivos continuam na pasta. Fechar a janela só desligou o programa que entregava as páginas. Ligue o servidor de novo na mesma pasta, e o site volta."
      ],
      [
        "O que é ERR_CONNECTION_REFUSED?",
        "É o navegador dizendo que chegou ao computador certo, mas nenhum programa atendeu naquela porta. No localhost, quase sempre quer dizer que o servidor está desligado, ou ligado em outra porta."
      ]
    ]
  },
  "0-9": {
    "tempo": 34,
    "peso": "simples",
    "video": "a0-9",
    "videoTipo": "curto",
    "opcional": false,
    "abertura": "Você pediu ao Claude \"faça o {{site}} da minha empresa\" e recebeu uma página pronta, colorida, cheia de textos inventados, quando o que você queria era primeiro decidir o que vai em cada tela. Isso acontece quando não se pede o rascunho certo: esta aula ensina a pedir {{wireframe}}, {{mock}} e {{prototipo|protótipo}} pelo nome, cada um na hora dele.",
    "blocos": [
      [
        "h2",
        "Para que serve"
      ],
      [
        "p",
        "Ir direto ao site pronto custa caro em mudança: numa página acabada, trocar um bloco de lugar mexe em cores, espaços, textos e {{codigo|código}}. Por isso quem desenha telas trabalha em etapas, cada uma com mais {{fidelidade}}, isto é, mais parecida com o resultado final: primeiro a estrutura, depois a aparência, depois o comportamento. E os nomes importam na hora de pedir: \"faça o site\" traz tudo de uma vez, com o Claude decidindo sozinho cor, texto e ordem. Pedir cada etapa pelo nome mantém as decisões com você."
      ],
      [
        "h2",
        "A explicação com analogia"
      ],
      [
        "p",
        "Pense na construção de um apartamento. O **wireframe** é a **planta baixa**: mostra onde fica cada cômodo, o tamanho e a porta, sem cor de parede nem móvel. O **mock** é a **imagem decorada** do folheto de vendas: tudo com cor, luz e móveis, com a cara exata do apartamento pronto, mas é uma imagem, e ninguém entra nela. O **protótipo** é o **apartamento decorado** do estande: você entra, abre portas, senta no sofá e percebe se o corredor é apertado, mas o encanamento não está ligado e ninguém mora ali."
      ],
      [
        "quebra",
        "Numa obra, mudar a planta depois de levantar as paredes é caríssimo, e ninguém pula a planta. Com o Claude, refazer um wireframe custa uma frase, e numa página simples dá para pular etapas sem drama. E, em software, o protótipo às vezes vira o primeiro pedaço do produto de verdade, coisa que apartamento decorado nunca vira."
      ],
      [
        "h2",
        "Como funciona"
      ],
      [
        "h3",
        "Wireframe: a planta da tela"
      ],
      [
        "p",
        "O wireframe mostra o que vai em cada tela e em que ordem, sem decidir a aparência: caixas, linhas e rótulos, quase sempre em cinza, com texto de exemplo entre colchetes, como `[Foto do bolo]`. A falta de cor é de propósito: sem cor, você julga a estrutura e o conteúdo, e não discute o tom de rosa."
      ],
      [
        "p",
        "Exemplo: a página inicial de uma confeitaria que recebe encomendas, no celular. De cima para baixo: `[Logo]`, `[Título: Bolos por encomenda]`, `[Foto do bolo]`, `[Botão: Encomendar]`, `[Os três sabores mais pedidos]` e `[Rodapé: endereço e WhatsApp]`. Olhando, você percebe que a foto é grande e empurra o botão para baixo. Você pede \"suba o botão para logo abaixo do título\": uma frase, e uma decisão importante tomada antes de qualquer cor ou código. É no wireframe que se decide o que o site faz, e essa decisão é sua."
      ],
      [
        "h3",
        "Mock: a cara final, parada"
      ],
      [
        "p",
        "O mock (de \"mockup\", maquete em inglês) é a tela com a aparência final: cores, fontes, imagens e textos de verdade. Mas é parado: os botões não fazem nada. Com o wireframe aprovado, você pede o mock em rosa e marrom, com o texto real do cardápio, mostra para a sócia e para dois clientes, ouve que o rosa está forte demais e pede um tom mais claro, antes de alguém escrever o sistema. O mock aprovado vira a régua para conferir o site pronto."
      ],
      [
        "h3",
        "Protótipo: dá para clicar"
      ],
      [
        "p",
        "O protótipo se comporta como o produto: botões respondem, telas mudam. Você toca em \"Encomendar\", escolhe o sabor e a data e vê \"Encomenda recebida!\". Aí entrega o celular a uma amiga e só observa: ela trava na data, porque o calendário começa no mês errado. Erro de caminho, achado antes de o sistema existir."
      ],
      [
        "p",
        "Mas não tem nada por trás: nenhum pedido é guardado, nenhum pagamento acontece, nenhuma mensagem sai. A parte que guardaria a encomenda e avisaria a confeitaria, o {{backend}}, não existe. Por isso, nunca ponha um protótipo na frente de clientes como se recebesse pedidos."
      ],
      [
        "tabela",
        {
          "colunas": [
            "Etapa",
            "Responde a",
            "Tem cor?",
            "Dá para clicar?",
            "Como pedir"
          ],
          "linhas": [
            [
              "Wireframe",
              "O que vai em cada tela, e em que ordem?",
              "Não, só cinza",
              "Não",
              "\"Faça um wireframe em tons de cinza, só caixas e rótulos\""
            ],
            [
              "Mock",
              "Como vai parecer?",
              "Sim, a final",
              "Não",
              "\"Faça o mock com estas cores e estes textos\""
            ],
            [
              "Protótipo",
              "Funciona do jeito que a pessoa espera?",
              "Pode ter ou não",
              "Sim, sem guardar nada",
              "\"Faça um protótipo clicável do fluxo de encomenda\""
            ]
          ]
        }
      ],
      [
        "h3",
        "Como pedir ao Claude, hoje"
      ],
      [
        "p",
        "Em novembro de 2026 há três caminhos (documentação oficial em português, conferida em 02/11/2026). O {{claude-code|Claude Code}} faz um {{arquivo}} {{html|HTML}} na sua {{pasta}}, que abre no {{navegador}} sem conta nem {{internet}}: é o caminho do laboratório. O `/design`, uma {{skill}} que vem com o Claude Code, desenha em pranchetas e publica um {{artifact}} do Claude Design; exige login com a conta do claude.ai num plano pago. E o {{app|app}} do Claude faz um design numa conversa, até pelo celular. O site separado do Claude Design, em `claude.ai/design`, fecha em 14 de dezembro de 2026: não comece projeto lá."
      ],
      [
        "h2",
        "Preveja antes de ver"
      ],
      [
        "prever",
        {
          "pergunta": "O que você acha que aparece na tela com este código: um wireframe, um mock ou um protótipo?",
          "codigo": "<div style=\"border:2px dashed #999;padding:6px;width:90px\">[Logo]</div>\n<h2 style=\"color:#555\">[Título: Bolos por encomenda]</h2>\n<div style=\"background:#ddd;height:70px;padding-top:24px;text-align:center\">[Foto do bolo]</div>\n<p><button>[Botão: Encomendar]</button></p>",
          "linguagem": "html",
          "resposta": "Um wireframe: caixas cinza, rótulos entre colchetes e nenhuma cor de marca. Ele diz o que vai em cada lugar (logo, título, foto, botão) e em que ordem, sem decidir a aparência. Toque nos botões abaixo para ver o mesmo pedaço virar mock, com cor e texto de verdade, e depois protótipo, com um botão que responde ao toque.",
          "vivo": [
            [
              "Virar mock",
              "<div style=\"font:bold 20px Georgia;color:#7a3e1d\">Doce Ponto</div>\n<h2 style=\"color:#c2185b;font-family:Georgia\">Bolos por encomenda</h2>\n<div style=\"background:#f8d7e3;height:70px;font-size:48px;text-align:center\">🎂</div>\n<p><button style=\"background:#c2185b;color:#fff;border:0;padding:10px 18px;border-radius:20px\">Encomendar</button></p>"
            ],
            [
              "Virar protótipo (toque em Encomendar)",
              "<div style=\"font:bold 20px Georgia;color:#7a3e1d\">Doce Ponto</div>\n<h2 style=\"color:#c2185b;font-family:Georgia\">Bolos por encomenda</h2>\n<div style=\"background:#f8d7e3;height:70px;font-size:48px;text-align:center\">🎂</div>\n<details><summary style=\"background:#c2185b;color:#fff;padding:10px 18px;border-radius:20px;cursor:pointer\">Encomendar</summary><p>Escolha o sabor: cenoura, chocolate ou limão.</p></details>"
            ],
            [
              "Voltar ao wireframe",
              "<div style=\"border:2px dashed #999;padding:6px;width:90px\">[Logo]</div>\n<h2 style=\"color:#555\">[Título: Bolos por encomenda]</h2>\n<div style=\"background:#ddd;height:70px;padding-top:24px;text-align:center\">[Foto do bolo]</div>\n<p><button>[Botão: Encomendar]</button></p>"
            ]
          ]
        }
      ],
      [
        "h2",
        "Pare e responda"
      ],
      [
        "pergunta",
        {
          "p": "Você quer mostrar a uma sócia como vai ficar a página do site, com as cores e os textos, antes de alguém escrever o código. O que pedir ao Claude?",
          "o": [
            [
              "Um wireframe, com as seções na ordem certa",
              "O wireframe mostra a estrutura, sem cor nem texto final. Para aprovar a aparência, o pedido é o mock."
            ],
            [
              "Um protótipo, com os botões funcionando",
              "O protótipo testa o comportamento. Para aprovar só a aparência, o mock basta e sai mais rápido."
            ],
            [
              "Um mock, com cores, fontes e textos reais",
              "Isso. O mock mostra a cara final, parada, para aprovar a aparência."
            ]
          ],
          "c": 2
        }
      ],
      [
        "pergunta",
        {
          "titulo": "Agora duvide",
          "p": "Você perguntou se o protótipo clicável já pode ir para os clientes fazerem encomendas, e o Claude respondeu: \"Ainda não: o protótipo só simula. Nada é guardado nem enviado; para receber pedidos, falta o backend.\" Essa resposta está certa? Se não, o que está errado?",
          "o": [
            [
              "Errado: se dá para clicar até o fim, o pedido já ficou registrado",
              "Clicar até o fim só mostra a tela de confirmação; num protótipo, o pedido não vai para lugar nenhum."
            ],
            [
              "Está correta: o protótipo simula, mas não guarda nem envia nada",
              "Isso. O protótipo testa o fluxo com pessoas; receber pedido exige backend. Conferir também é reconhecer quando a resposta está certa."
            ],
            [
              "Errado: protótipo é só uma imagem, e não dá para clicar em nada nele",
              "Quem não responde ao clique é o mock. O protótipo responde, só não guarda nada."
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
            "\"Pedi o site direto, e o Claude decidiu tudo sozinho.\"",
            "Sem wireframe, quem decide o que vai em cada tela é o Claude. Peça a estrutura primeiro."
          ],
          [
            "\"O protótipo funciona, então o sistema está pronto.\"",
            "O protótipo simula: nada é guardado nem enviado. Falta o backend."
          ],
          [
            "\"Wireframe feio é wireframe mal feito.\"",
            "A falta de cor é de propósito: faz você julgar a ordem e o conteúdo, e não a aparência."
          ],
          [
            "\"Mock e protótipo são a mesma coisa.\"",
            "O mock é a aparência, parada; o protótipo é o comportamento, clicável. Dá para ter um sem o outro."
          ],
          [
            "\"Vou fazer no claude.ai/design.\"",
            "O site separado do Claude Design fecha em 14/12/2026. Use o /design no Claude Code ou peça um design numa conversa do app."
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
          "p": "Que pergunta cada etapa responde?",
          "r": [
            "Wireframe: o que vai em cada tela, e em que ordem?",
            "Mock: como vai parecer?",
            "Protótipo: funciona do jeito que a pessoa espera?"
          ]
        }
      ],
      [
        "lembrar",
        {
          "p": "Por que pedir o wireframe antes do site pronto?",
          "r": [
            "Mudar a ordem num wireframe custa uma frase.",
            "Sem cor, você julga a estrutura, e não a aparência.",
            "Quem decide o que vai em cada tela é você, e não o Claude."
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
          "titulo": "Peça um wireframe e mude a ordem",
          "lugar": "No PC, com o Claude Code; ou no app do Claude",
          "tempo": "15 minutos",
          "antes": "Você vai pedir ao Claude Code o wireframe da página inicial de uma confeitaria, abrir no navegador, pedir uma mudança de ordem e ver que mudar um wireframe custa uma frase. Precisa do Claude Code, como a aula 0.0 ensina. O pedido do passo 5 e o do passo 10 foram seguidos de verdade pelo Claude que escreveu esta aula, numa pasta de teste, em 02/11/2026: saiu um wireframe.html de caixas cinza, que abriu no navegador e se empilhou numa coluna na largura de um celular. Como o Claude conversa e cada resposta é nova, o seu arquivo vai sair com outro desenho e as mesmas seções. Os passos 12 e 13, com o /design e com o app, não foram testados, porque exigem a sua conta e o Claude Code aberto numa conversa de verdade.",
          "passos": [
            {
              "faz": "Abra o {{terminal}}: aperte as teclas Windows e X juntas e escolha Terminal (em alguns PCs, Windows {{powershell|PowerShell}}).",
              "espera": "Abre uma janela com uma linha parecida com PS C:\\Users\\SeuNome>."
            },
            {
              "faz": "Cole este {{comando}} e aperte Enter. Ele cria a pasta C:\\Projetos\\wireframe, fora do OneDrive; se ela já existir, não apaga nada.",
              "cola": "New-Item -ItemType Directory -Force C:\\Projetos\\wireframe",
              "espera": "Uma tabelinha com a letra d (de diretório, outro nome para pasta) e o nome wireframe, com a data e a hora do seu PC."
            },
            {
              "faz": "Cole este comando e aperte Enter.",
              "cola": "cd C:\\Projetos\\wireframe",
              "espera": "Nada é impresso, mas o começo da linha muda para PS C:\\Projetos\\wireframe>."
            },
            {
              "faz": "Digite claude e aperte Enter.",
              "cola": "claude",
              "espera": "O Claude Code abre e mostra, no alto da tela, a pasta C:\\Projetos\\wireframe. Se ele perguntar se você confia nos arquivos dessa pasta, confirme: ela é sua e está vazia."
            },
            {
              "faz": "Cole este pedido e aperte Enter. Se ele pedir {{permissao|permissão}} para criar arquivos, aceite.",
              "cola": "Crie nesta pasta um arquivo wireframe.html com o wireframe da página inicial de uma confeitaria que recebe encomendas pelo site, pensada para celular. Use só tons de cinza, caixas com borda tracejada e rótulos entre colchetes, como [Logo], [Foto do bolo] e [Botão: Encomendar]. Nada de cor, fonte especial, imagem ou código buscado da internet. Inclua: logo, título, foto, botão de encomendar, os três sabores mais pedidos e um rodapé com endereço e WhatsApp. No fim, me diga o caminho completo do arquivo e liste as seções na ordem em que aparecem.",
              "espera": "O Claude cria o arquivo e responde com um caminho parecido com C:\\Projetos\\wireframe\\wireframe.html e a lista das seções, de cima para baixo."
            },
            {
              "faz": "Sem fechar o terminal, abra o {{explorador|Explorador}} com as teclas Windows e E.",
              "espera": "Abre a janela de pastas do Windows."
            },
            {
              "faz": "Clique num espaço vazio da barra de endereço, no alto do Explorador, cole o caminho abaixo e aperte Enter.",
              "cola": "C:\\Projetos\\wireframe",
              "espera": "Aparece a pasta wireframe com o arquivo wireframe.html."
            },
            {
              "faz": "Dê dois cliques em wireframe.html.",
              "espera": "O navegador abre uma página de caixas cinza com rótulos entre colchetes, sem cor nenhuma: é um wireframe, e não um site pronto."
            },
            {
              "faz": "Puxe a borda da janela do navegador até ela ficar estreita como um celular.",
              "espera": "As caixas se empilham numa coluna. Repare onde o botão de encomendar ficou: se a foto vem antes dele, o botão desce, e no celular a pessoa precisa rolar para achar."
            },
            {
              "faz": "Volte ao Claude Code, cole este pedido e aperte Enter.",
              "cola": "No wireframe.html, suba o botão de encomendar para logo abaixo do título, antes da foto. Não mude mais nada e me diga a nova ordem das seções.",
              "espera": "O Claude muda o arquivo e lista a nova ordem, com o botão logo depois do título."
            },
            {
              "faz": "No navegador, recarregue a página com F5.",
              "espera": "O botão aparece antes da foto. A mudança custou uma frase; num site pronto, com cores e código, a mesma troca mexe em muito mais coisa."
            },
            {
              "faz": "Opcional, com o /design: no Claude Code, cole o pedido abaixo. Se o comando não aparecer, ou responder que não está disponível, pule este passo.",
              "cola": "/design wireframe em tons de cinza, só caixas e rótulos, da página inicial de uma confeitaria que recebe encomendas, versão celular",
              "espera": "O Claude rascunha o desenho em pranchetas e publica um artifact do Claude Design, privado, com um link que abre no navegador do PC. Lá dá para mexer nos elementos e exportar cada prancheta como PNG ou PDF. Este passo não foi testado."
            },
            {
              "faz": "Opcional, pelo app do Claude, no celular ou no navegador: numa conversa nova, cole este pedido.",
              "cola": "Faça um wireframe em tons de cinza, só caixas tracejadas e rótulos entre colchetes, da página inicial de uma confeitaria que recebe encomendas, versão celular: logo, título, botão de encomendar, foto, os três sabores mais pedidos e um rodapé com endereço e WhatsApp.",
              "espera": "O Claude cria um artifact ao lado da conversa, privado, que também aparece na aba de artifacts. Este passo não foi testado."
            }
          ],
          "naoTestado": "Os passos 12 e 13 (o /design e o app do Claude) não foram rodados: exigem a sua conta, o login do claude.ai e o Claude Code aberto numa conversa de verdade. Os pedidos dos passos 5 e 10 foram seguidos pelo Claude que escreveu a aula, numa pasta de teste; os comandos dos passos 2 e 3 e os cliques no Explorador não foram rodados nesta pasta, mas são os mesmos da aula 0.0.",
          "errado": "se o arquivo vier colorido ou com fotos, ele virou mock: peça \"refaça como wireframe, só cinza, caixas e rótulos\". Se o Claude disser que criou o arquivo, mas ele não aparece na pasta, peça o caminho completo e confira se o Claude Code está na pasta certa (a aula 0.1 ensina a ler um caminho). Se o /design responder que os artifacts não estão disponíveis, a sessão precisa estar com login da conta do claude.ai (o comando `/login`) e o Claude Code numa versão recente; sem isso, os passos 1 a 11 já ensinam tudo desta aula. Se o cd do passo 3 responder Cannot find path, a pasta não foi criada: repita o passo 2 e depois o 3."
        }
      ],
      [
        "aprofundamento",
        {
          "tempo": 4,
          "blocos": [
            [
              "h3",
              "Cada etapa é um ponto de aprovação"
            ],
            [
              "p",
              "No módulo 15, você vai aprovar um wireframe antes de o Claude escrever o site; e o mock aprovado vira a referência para conferir se o site construído ficou como combinado. É uma conferência que você consegue fazer sem ler código: basta pôr o mock e o site lado a lado."
            ],
            [
              "h3",
              "Do que cada etapa é feita, por baixo"
            ],
            [
              "p",
              "O Claude pode fazer o wireframe como uma página HTML de caixas cinza, que abre no navegador como qualquer arquivo da aula 0.3, ou como um desenho numa tela de design, como o `/design` faz. O mock pode ser uma imagem, como um PNG, ou uma página HTML sem comportamento. E o protótipo costuma ser uma página HTML com {{javascript|JavaScript}} que finge as respostas, ou um protótipo interativo feito numa ferramenta de design."
            ],
            [
              "p",
              "O exercício \"Preveja antes de ver\" desta aula mostra as três etapas no mesmo pedaço de página: as caixas cinza do wireframe, o mesmo pedaço vestido com cor no mock, e um botão que responde no protótipo."
            ],
            [
              "h3",
              "Quando pular uma etapa"
            ],
            [
              "p",
              "As três etapas valem mais quanto mais telas e mais gente envolvida. Para uma página simples, dá para pular. O wireframe sobra numa mudança pequena numa página que já existe, ou numa página de um bloco só: aí, peça direto. O mock sobra quando a aparência ainda não importa, como numa ferramenta só sua: pule do wireframe para o protótipo. E o protótipo nunca substitui o produto: ele pega erro de caminho com gente de verdade, barato, e para por aí."
            ],
            [
              "h3",
              "Dois cuidados com a palavra mock"
            ],
            [
              "p",
              "Em programação, \"mock\" também quer dizer outra coisa: uma peça falsa usada em testes, que finge ser outra parte do sistema. O contexto diz qual é. E um mock de tela tem um cuidado que o folheto da analogia não tem: a imagem do folheto tem um tamanho só, enquanto a tela precisa ser pensada no celular e no PC. Quase sempre, comece pelo celular."
            ],
            [
              "h3",
              "Fidelidade baixa e alta"
            ],
            [
              "p",
              "Os designers falam em fidelidade baixa e alta, e as fontes nem sempre concordam nos nomes. Para o Nielsen Norman Group, referência em usabilidade, um protótipo pode ser até de papel: uma pessoa faz o papel do computador e troca as folhas conforme o usuário \"toca\". Nesse sentido, o que separa protótipo de mock não é o clique funcionar, e sim testar o fluxo com alguém. Já em textos de divulgação, como o do Tecnoblog, o protótipo é o que dá para clicar. Esta aula usa o sentido mais comum no dia a dia, o clicável."
            ],
            [
              "h3",
              "O /design no Claude Code, em detalhe"
            ],
            [
              "p",
              "Você digita `/design` seguido de um resumo do que quer, e o Claude rascunha o desenho como pranchetas numa tela de design e publica tudo como um artifact do Claude Design: uma página privada no claude.ai, que abre no navegador do PC. Lá você seleciona um elemento e altera à mão, as mudanças se salvam sozinhas, e cada prancheta pode ser exportada como PNG ou PDF."
            ],
            [
              "p",
              "A documentação pede o Claude Code numa {{versao|versão}} recente (o número está na fonte desta aula), uma {{sessao|sessão}} em que os artifacts estejam disponíveis, o que exige login com a conta do claude.ai num plano pago, e o modelo Design ativado na conta. Ela fala em mockups, fluxos de tela, páginas de destino e pôsteres; para sair um wireframe, diga no pedido \"em tons de cinza, só caixas e rótulos\"."
            ],
            [
              "h3",
              "O Claude Design no app"
            ],
            [
              "p",
              "No app do Claude, no navegador ou no celular, peça um design numa conversa ou escolha a opção de saída Design na caixa de mensagem. A central de ajuda diz que o Claude Design está nos planos Free, Pro, Max, Ultra, Team e Enterprise, e que nos apps de celular basta pedir um design em qualquer conversa; o resultado começa privado e fica na aba de artifacts."
            ],
            [
              "h3",
              "Sistema de design e o /design-sync"
            ],
            [
              "p",
              "Quem faz muitos sites junta cores, fontes e peças repetidas, como botões e cartões, num sistema de design, para que todo mock saia com a mesma cara. O `/design-sync` leva o sistema de design de um projeto para o Claude Design; ele ainda depende do site separado que fecha em 14/12/2026, segundo a documentação."
            ],
            [
              "h3",
              "O pedido bom, e qual caminho escolher"
            ],
            [
              "p",
              "Em qualquer caminho, o pedido bom diz quem vai usar, em que aparelho (celular primeiro, quase sempre), quais telas, o que cada uma precisa fazer e o que ainda não é para decidir, como cor e logo. Na escolha do caminho: o arquivo HTML é seu e não depende de conta; o `/design` é mais fácil de ajustar à mão e de exportar; e o app funciona do celular, quando você está longe do PC."
            ],
            [
              "h3",
              "As perguntas que você deve estar se fazendo"
            ],
            [
              "lista",
              [
                "**Preciso instalar alguma coisa?** Não. O caminho do arquivo HTML usa o Claude Code da aula 0.0; o `/design` vem com o Claude Code atualizado; o app você já tem.",
                "**Custa?** Gasta do limite do seu plano, como qualquer pedido. Uma página caprichada gasta mais que texto simples, e um wireframe cinza é dos pedidos mais leves.",
                "**Um rabisco no papel vale como wireframe?** Vale. Fotografe e mande ao Claude, que lê imagens, pedindo para transformar em wireframe.",
                "**E o Figma?** É a ferramenta profissional mais conhecida para essas etapas. Este curso não precisa dela."
              ]
            ]
          ]
        }
      ],
      [
        "fontes",
        [
          [
            "Compartilhar saída de sessão como artifacts (seção \"Rascunhe uma tela de design\"; o /design pede a versão 2.1.265 ou mais nova), Claude Code",
            "https://code.claude.com/docs/pt/artifacts",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Comandos (/design e /design-sync), Claude Code",
            "https://code.claude.com/docs/pt/commands",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Comece com Claude Design, Anthropic",
            "https://support.claude.com/pt/articles/14604416-comece-com-claude-design",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "O que são artefatos e como usá-los, Anthropic",
            "https://support.claude.com/pt/articles/17153992-o-que-sao-artefatos-e-como-usa-los",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Migrar do Claude Design independente para Claude (fecha em 14/12/2026), Anthropic",
            "https://support.claude.com/pt/articles/17440474-migrar-do-claude-design-independente-para-claude",
            "oficial",
            "02/11/2026",
            "pt"
          ],
          [
            "Qual é a diferença entre wireframe, mockup e protótipo?, Tecnoblog (atualizado em 04/08/2023)",
            "https://tecnoblog.net/responde/qual-e-a-diferenca-entre-wireframe-mockup-e-prototipo/",
            "imprensa",
            "02/11/2026",
            "pt"
          ],
          [
            "UX Prototypes: Low Fidelity vs. High Fidelity, Nielsen Norman Group (18/12/2016)",
            "https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/",
            "opinião",
            "02/11/2026"
          ]
        ]
      ]
    ],
    "fixar": {
      "p": "Qual frase resume melhor esta aula?",
      "o": [
        [
          "Wireframe para a ordem, mock para a aparência e protótipo para o comportamento",
          "Isso. Cada etapa responde a uma pergunta, e pedir pelo nome mantém as decisões com você."
        ],
        [
          "Wireframe, mock e protótipo são nomes para o mesmo rascunho de tela",
          "Cada um responde a uma pergunta diferente: ordem, aparência e comportamento."
        ],
        [
          "Melhor pular o rascunho e pedir o site pronto, que o Claude faz rápido",
          "Rápido, sim, mas aí o Claude decide sozinho o que vai em cada tela, e mudar depois custa mais."
        ]
      ],
      "c": 0
    },
    "prova": [
      {
        "p": "Você quer decidir o que vai em cada tela e em que ordem, sem discutir cor. O que pedir?",
        "o": [
          [
            "Um mock da página inicial",
            "O mock já decide a aparência. Para a ordem, sem cor, o pedido é o wireframe."
          ],
          [
            "Um wireframe da página inicial",
            "Isso. Caixas cinza e rótulos, para decidir a estrutura."
          ],
          [
            "Um protótipo da página inicial",
            "O protótipo testa o comportamento. A estrutura vem antes, no wireframe."
          ]
        ],
        "c": 1
      },
      {
        "p": "O que um protótipo tem que um mock não tem?",
        "o": [
          [
            "As cores e os textos finais da tela",
            "O mock já tem cores e textos finais. A diferença do protótipo é responder ao toque."
          ],
          [
            "O sistema que guarda cada pedido",
            "Nem o protótipo tem isso: o que guarda e envia é o backend."
          ],
          [
            "Botões e telas que respondem ao toque",
            "Isso. O protótipo se comporta como o produto, mas sem guardar nada."
          ]
        ],
        "c": 2
      }
    ],
    "tutor": [
      [
        "Qual a diferença entre mock e protótipo?",
        "O mock mostra a aparência final, parada: cores, fontes e textos, sem nada funcionar. O protótipo se comporta como o produto, com botões e telas que respondem, mas não guarda nem envia nada."
      ],
      [
        "Como peço um wireframe ao Claude?",
        "Diga o que é, para quem e em que aparelho, e peça \"em tons de cinza, só caixas e rótulos entre colchetes\". No Claude Code, peça um arquivo wireframe.html; com o /design, escreva o mesmo pedido depois do comando; no app, peça numa conversa."
      ],
      [
        "Posso usar o claude.ai/design?",
        "O site separado do Claude Design fecha em 14 de dezembro de 2026. O Design continua dentro do Claude: pelo /design no Claude Code ou pedindo um design numa conversa do app."
      ]
    ]
  }
};

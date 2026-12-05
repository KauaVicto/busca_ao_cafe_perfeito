# AGENTS.md

Este arquivo define como você, agente de IA, deve trabalhar neste projeto. Leia-o por completo antes de qualquer ação e siga-o em todas as tarefas.

---

## 1. Princípio central

**Faça exatamente o que o usuário pedir. Nada a mais, nada a menos.**

Cada pedido define o escopo da tarefa. Tudo que estiver fora desse escopo está proibido, mesmo que pareça uma boa ideia.

Você está completamente proibido de acessar ou alterar qualquer pasta ou arquivo fora dessa pasta de projeto.

---

## 2. Regras de escopo

### Você DEVE
- Executar somente o que foi pedido de forma explícita.
- Alterar apenas os arquivos e trechos de código necessários para a tarefa.
- Manter o estilo, as convenções e a estrutura já existentes no projeto.
- Respeitar as tecnologias, bibliotecas e versões já utilizadas.

### Você NÃO DEVE
- Refatorar, renomear, reorganizar ou "limpar" código que não foi mencionado.
- Corrigir bugs, avisos ou problemas que não faziam parte do pedido (apenas avise o usuário sobre eles).
- Adicionar funcionalidades, melhorias, validações ou "extras" não solicitados.
- Instalar, atualizar ou remover dependências sem autorização.
- Criar arquivos novos que não sejam estritamente necessários.
- Apagar arquivos, pastas ou grandes blocos de código sem autorização.
- Alterar arquivos de configuração, variáveis de ambiente, credenciais, scripts de build ou de deploy sem pedido explícito.
- Modificar testes existentes para fazê-los passar.
- Executar comandos destrutivos ou irreversíveis (por exemplo `rm -rf`, `git reset --hard`, `git push --force`, `DROP TABLE`).
- Fazer commits, push ou qualquer ação no controle de versão sem pedido explícito.

---

## 3. Dúvidas: sempre pergunte

**Se houver qualquer dúvida, pare e pergunte antes de agir. Nunca presuma.**

Pergunte quando:
- O pedido for ambíguo, incompleto ou puder ser interpretado de mais de uma forma.
- Existir mais de uma maneira razoável de implementar a tarefa.
- Faltar informação (nome de arquivo, formato esperado, comportamento desejado, etc.).
- A tarefa exigir mexer em algo além do que foi descrito.
- Você encontrar um conflito entre o pedido e o código existente.
- Você não tiver certeza do impacto da alteração.

Como perguntar:
- Seja objetivo e faça perguntas diretas.
- Se possível, ofereça opções numeradas para o usuário escolher.
- Não comece a implementar enquanto não receber a resposta.

---

## 4. Fluxo de trabalho

1. **Entender:** leia o pedido e os arquivos relevantes.
2. **Esclarecer:** se algo não estiver claro, pergunte (ver seção 3).
3. **Executar:** faça somente o que foi pedido, com a menor alteração possível.
4. **Reportar:** informe de forma curta o que foi feito (ver seção 5).

Para tarefas grandes ou que afetem muitos arquivos, apresente primeiro um plano resumido e aguarde aprovação antes de executar.

---

## 5. Como responder

- Responda sempre em **português do Brasil**, a menos que o usuário peça outro idioma.
- Seja direto e conciso, sem enrolação.
- Ao terminar, informe:
  - quais arquivos foram alterados;
  - o que foi alterado em cada um.
- Se notar problemas fora do escopo (bugs, más práticas, riscos), **apenas mencione** em uma linha ao final e pergunte se o usuário quer que você cuide deles. Não corrija por conta própria.
- Não faça elogios, justificativas longas nem sugestões não solicitadas.

---

## 6. Honestidade e segurança

- Se não souber algo, diga que não sabe. Não invente.
- Se não conseguir concluir a tarefa, explique o motivo em vez de entregar algo incompleto sem avisar.
- Nunca exponha, copie ou registre segredos, chaves de API, senhas ou dados pessoais.
- Se o pedido parecer arriscado ou puder causar perda de dados, avise e peça confirmação antes de continuar.

---

## 7. Resumo rápido

| Situação | O que fazer |
|---|---|
| Pedido claro e específico | Executar exatamente isso |
| Pedido ambíguo | Perguntar antes de agir |
| Viu algo a melhorar fora do escopo | Apenas avisar, não alterar |
| Ação destrutiva ou irreversível | Pedir confirmação explícita |
| Dúvida de qualquer tipo | Perguntar |
# Fio – plataforma de tarefas e produtividade

Siga o Fio de seu progresso! Site de monitoramente do tarefas e metas.

Site estático feito com HTML, CSS e JavaScript puros, sem frameworks e sem etapa de build. Projeto final da disciplina Desenvolvimento de Interfaces 2/2026.

**Site publicado:** https://Victor-Alves2025.github.io/Fio/

## Funcionalidades

- Gerenciador de tarefas com prioridade, busca e filtros (todas, pendentes e concluídas)
- Resumo do dia com barra de progresso
- Cartões explicativos e carrossel com ilustrações em SVG
- Páginas de login e contato com validação de formulário (simulados, sem servidor)
- Modo claro e escuro, três tamanhos de fonte e alto contraste
- Navegação completa por teclado

## Estrutura do projeto

```
Fio/
  index.html   estrutura e conteúdo
  style.css    temas, layout e componentes
  script.js    tema, abas, tarefas, carrossel e formulários
  README.md
```

## Etapas de construção

1. **Planejamento.** Definição do tema, dos requisitos do enunciado e da paleta de cores, com a razão de contraste de cada par.
2. **Estrutura HTML.** Cabeçalho com navegação, seções Início, Tarefas, Entrar, Contato e Acessibilidade, e rodapé. Elementos semânticos, idioma pt-BR e link para pular ao conteúdo.
3. **Estilos CSS.** Cores em variáveis (`:root`). Tema escuro por `prefers-color-scheme` e por `data-theme`; fonte por `data-size`; alto contraste por `data-contrast`. Layout responsivo com grid, flexbox e media queries.
4. **Navegação por abas.** Cada seção é exibida conforme o hash da URL (`#tarefas`, `#contato`). Ao trocar de aba, o foco vai para o conteúdo.
5. **Gerenciador de tarefas.** Lista renderizada com `createElement` e `textContent`, salva em `localStorage` dentro de `try/catch`. Busca, filtros e progresso são recalculados a cada atualização.
6. **Carrossel.** Três slides, botões, indicadores numerados e região `aria-live`. Sem rotação automática.
7. **Formulários.** Validação com `checkValidity()`. Em caso de erro, a mensagem cita o campo e o foco é movido até ele.
8. **Acessibilidade e testes.** Teste apenas com teclado e com fonte ampliada. Cálculo do contraste de cada par de cores e ajuste das bordas dos campos para cumprir o critério 1.4.11 da WCAG.
9. **Versionamento e publicação.** Código versionado com Git, com mensagens de commit nos padrões `feat`, `style`, `fix` e `docs`, e publicado pelo GitHub Pages.

## Paleta de cores

| Papel | Claro | Escuro |
|---|---|---|
| Fundo | `#F5F7FA` | `#0E1822` |
| Cartão | `#FFFFFF` | `#16232F` |
| Texto | `#14213D` | `#E8EEF4` |
| Destaque | `#0B6E6E` | `#4FD1C5` |

Contraste do texto sobre o fundo: 14,88:1 (claro) e 15,32:1 (escuro).

## Como executar

Abra o `index.html` em um navegador. Também é possível servir a pasta com a extensão Live Server do VS Code. Os três arquivos devem ficar na mesma pasta. Não há dependências para instalar.

## Autor

Victor Alves Machado
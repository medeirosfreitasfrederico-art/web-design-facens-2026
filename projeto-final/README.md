# 💧 Projeto final — HydroCasa

⬅️ [Voltar ao início](../README.md)

| | |
|---|---|
| **Relatório da AF** | [📄 relatorio-af-hydrocasa.pdf](relatorio-af-hydrocasa.pdf) |
| **Código-fonte** | [github.com/medeirosfreitasfrederico-art/HydroCasa](https://github.com/medeirosfreitasfrederico-art/HydroCasa) |
| **Site publicado** | [hydrocasa.vercel.app](https://hydrocasa.vercel.app/) |
| **Tecnologias** | HTML · CSS · JavaScript · ESP32 (LittleFS) · GitHub · Vercel |

## O projeto

O **HydroCasa** é um sistema de monitoramento do consumo residencial de água: sensores de fluxo ligados a um **ESP32** medem a passagem da água, e uma interface web transforma essas leituras em informação fácil de entender — litros, custo estimado e alertas.

```
Medir → Processar → Visualizar → Interpretar → Agir
```

Em Web Design, o foco do relatório foi a **interface**: estrutura das páginas, hierarquia visual, navegação e a forma de apresentar as leituras para quem não é técnico.

## O que a interface oferece

- Painel "Hoje na sua casa" com consumo do dia em litros e em reais;
- Gráficos por hora, dos últimos 7 dias e por ponto de uso;
- Aviso de água correndo sem parar (possível vazamento);
- Calendário de consumo com dias coloridos por faixa;
- Previsão de gasto do mês e simulação de economia;
- Registro de atividades e geração de relatório em PDF;
- Simulador separado das medições reais, para demonstração;
- Ajuda contextual, tema escuro e layout para celular.

## Como os conteúdos da disciplina aparecem no projeto

| Conteúdo | Onde aparece |
|---|---|
| HTML semântico e formulários (Aulas 03–04) | Estrutura das páginas, boas-vindas guiada, configurações |
| SEO e acessibilidade (Aula 05) | Metadados, imagem de compartilhamento, rótulos e contraste |
| CSS, Box Model e Flexbox (Aulas 06–07) | Cards do painel, calendário, versão mobile e tema escuro |
| JavaScript (Aula 08) | Leituras em tempo real, alertas, gráficos, cálculos de custo e PDF |
| Git, GitHub e deploy (Aula 02) | Histórico de versões, CHANGELOG e publicação na Vercel |
| Gestão de projetos (Aula 07) | Requisitos, versões planejadas e cronograma |

## Estrutura do relatório

1. Introdução (problema, objetivos e metodologia)
2. Fundamentação teórica e soluções existentes
3. Requisitos e proposta da solução
4. Desenvolvimento (arquitetura, páginas, versões, desafios)
5. Testes e validação
6. Resultados, discussão e limitações
7. Considerações finais e reflexão sobre o processo

> O código completo, com documentação própria e histórico de commits, está no repositório do HydroCasa. Aqui fica o relatório entregue em Web Design e o resumo de como o projeto se conecta com a disciplina.

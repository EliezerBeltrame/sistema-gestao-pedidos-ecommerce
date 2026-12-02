<<<<<<< HEAD
# LojaFácil — Sistema de Gestão de Pedidos para E-commerce

Projeto front-end desenvolvido com React para a Atividade Desafiadora de Front-End.

## O que já está implementado

- Catálogo com busca e filtro por categoria.
- Detalhes de produto e indicação de estoque.
- Cadastro, edição e exclusão de produtos.
- Cadastro e listagem de clientes.
- Carrinho com alteração de quantidade e cálculo automático.
- Checkout com seleção de cliente e pagamento simulado (Pix, cartão ou boleto).
- Pedidos com filtro por status e atualização de status.
- Navegação por rotas, página 404 e mensagens de feedback.
- Dados de demonstração salvos no `localStorage`.
- Layout responsivo com Bootstrap.
- Camada de serviços separada para facilitar a futura integração com API.
- Teste automatizado inicial com Vitest e React Testing Library.

## Como executar

1. Instale o Node.js (versão LTS recomendada).
2. Abra esta pasta no VS Code.
3. Abra o terminal dentro da pasta do projeto.
4. Execute:

```bash
npm install
npm run dev
```

5. Abra o endereço mostrado no terminal (normalmente `http://localhost:5173`).

## Testes e build

```bash
npm test
npm run build
```

## Estrutura

```text
src/
  components/   Componentes reutilizáveis
  context/      Estado compartilhado do carrinho
  data/         Dados iniciais para demonstração
  pages/        Telas da aplicação
  services/     Camada de acesso aos dados/API
  test/         Configuração e testes
```

## Integração com o back-end

Por enquanto, o projeto usa dados simulados no navegador (`localStorage`). A camada `src/services/api.js` centraliza o acesso aos dados. Quando a API REST estiver disponível, essa camada poderá ser adaptada para consumir os endpoints reais de produtos, clientes, pedidos e pagamentos.

Configure `VITE_API_URL` no arquivo `.env` quando for iniciar essa integração. Não coloque senhas ou chaves secretas no front-end.

## Observação

O pagamento é apenas uma simulação acadêmica. Nenhuma cobrança real é realizada.
=======
# sistema-gestao-pedidos-ecommerce
>>>>>>> 03f8e8d13c31bb27e5b538356163733350c2891d

# E-Commerce Shopee Clone - Vue.js + Vite

E-commerce completo inspirado na Shopee, desenvolvido com Vue 3, TypeScript, Vite e Pinia.

## Funcionalidades Implementadas

### 1. Tela Inicial (Home)
- ✅ Banner rotativo de promoções com carrossel automático
- ✅ Menu de categorias (Moda, Tecnologia, Beleza, Casa, Esportes)
- ✅ Produtos em destaque com imagens da Pexels
- ✅ Filtros por categoria, preço (crescente/decrescente) e desconto
- ✅ Barra de busca funcional
- ✅ Grade responsiva de produtos

### 2. Página de Produto
- ✅ Galeria de imagens com thumbnails clicáveis
- ✅ Informações detalhadas (nome, descrição, preço)
- ✅ Preço com desconto e porcentagem de economia
- ✅ Seleção de variantes (cor e tamanho)
- ✅ Controle de quantidade
- ✅ Botões "Adicionar ao Carrinho" e "Comprar Agora"
- ✅ Sistema de avaliações com estrelas e comentários
- ✅ Cálculo de frete (grátis acima de R$ 199)

### 3. Carrinho de Compras
- ✅ Visualização de todos os itens
- ✅ Controle de quantidade por item
- ✅ Remoção de itens
- ✅ Resumo do pedido com subtotal, frete e total
- ✅ Persistência no localStorage
- ✅ Badge de contagem no ícone do carrinho

### 4. Checkout e Pagamento
- ✅ Formulário de dados de entrega
- ✅ Seleção de método de pagamento (Cartão, Pix, Boleto)
- ✅ Resumo visual do pedido
- ✅ Validação de campos obrigatórios
- ✅ Cálculo automático de frete

### 5. Autenticação
- ✅ Sistema de login e cadastro
- ✅ Proteção de rotas (checkout, perfil, pedidos)
- ✅ Persistência de sessão
- ✅ Logout funcional

### 6. Área do Usuário
- ✅ Página de perfil com informações da conta
- ✅ Histórico de pedidos
- ✅ Status de pedidos (Pendente, Processando, Enviado, Entregue)

### 7. Design Responsivo
- ✅ Layout adaptável para desktop e mobile
- ✅ Menu mobile-friendly
- ✅ Grid responsivo de produtos
- ✅ Formulários otimizados para telas pequenas

### 8. Funcionalidades Extras
- ✅ Barra superior com benefícios (frete grátis, entrega rápida)
- ✅ Footer completo com links institucionais
- ✅ Sistema de cores inspirado na Shopee (laranja #ee4d2d)
- ✅ Animações e transições suaves
- ✅ Estados de hover e active nos componentes

## Tecnologias Utilizadas

- **Vue.js 3** - Framework progressivo
- **TypeScript** - Tipagem estática
- **Vite** - Build tool rápido
- **Pinia** - Gerenciamento de estado
- **Vue Router** - Navegação entre páginas
- **Imagens Pexels** - Fotos de stock profissionais

## Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Navbar.vue      # Barra de navegação fixa
│   ├── Footer.vue      # Rodapé
│   ├── ProductCard.vue # Card de produto
│   └── PromoCarousel.vue # Carrossel de promoções
├── views/              # Páginas da aplicação
│   ├── Home.vue        # Página inicial
│   ├── Product.vue     # Detalhes do produto
│   ├── Cart.vue        # Carrinho
│   ├── Checkout.vue    # Finalização
│   ├── Login.vue       # Login
│   ├── Signup.vue      # Cadastro
│   ├── Profile.vue     # Perfil
│   └── Orders.vue      # Pedidos
├── stores/             # Gerenciamento de estado (Pinia)
│   ├── auth.ts         # Autenticação
│   ├── cart.ts         # Carrinho
│   └── products.ts     # Produtos
├── router/             # Rotas da aplicação
│   └── index.ts
├── App.vue             # Componente raiz
└── main.ts             # Ponto de entrada
```

## Como Executar

### Instalar dependências
```bash
npm install
```

### Executar em modo desenvolvimento
```bash
npm run dev
```

### Build para produção
```bash
npm run build
```

### Preview da build
```bash
npm run preview
```

## Recursos Implementados

### Gerenciamento de Estado (Pinia)

1. **Auth Store** - Autenticação de usuários
   - Login/logout
   - Persistência de token
   - Proteção de rotas

2. **Cart Store** - Carrinho de compras
   - Adicionar/remover produtos
   - Atualizar quantidades
   - Persistência em localStorage
   - Cálculo de totais

3. **Products Store** - Catálogo de produtos
   - 8 produtos com dados reais
   - Categorização
   - Imagens da Pexels
   - Sistema de avaliações

### Rotas e Navegação

- `/` - Página inicial
- `/product/:id` - Detalhes do produto
- `/cart` - Carrinho
- `/checkout` - Finalização (requer autenticação)
- `/login` - Login
- `/signup` - Cadastro
- `/profile` - Perfil (requer autenticação)
- `/orders` - Pedidos (requer autenticação)

### Guards de Rota

- Rotas protegidas redirecionam para login
- Usuários logados não acessam login/signup
- Validação automática de autenticação

## Próximos Passos (Sugestões)

Para transformar este projeto em uma aplicação completa:

1. **Backend Integration**
   - Conectar com API REST ou GraphQL
   - Implementar autenticação real (JWT)
   - Persistir pedidos no banco de dados

2. **Supabase Integration**
   - Configurar banco de dados
   - Implementar autenticação do Supabase
   - Criar Edge Functions para checkout

3. **Pagamento Real**
   - Integração com Stripe
   - Processamento de pagamentos
   - Webhooks de confirmação

4. **Funcionalidades Extras**
   - Sistema de favoritos/wishlist
   - Comparação de produtos
   - Chat de atendimento
   - Cupons de desconto funcionais
   - Sistema de fidelidade

## Observações

- Este é um projeto demonstrativo sem backend real
- Os dados são mockados e armazenados localmente
- As imagens são da Pexels (stock photos gratuitas)
- A autenticação é simulada (não use em produção)
- Perfeito para portfolio e aprendizado

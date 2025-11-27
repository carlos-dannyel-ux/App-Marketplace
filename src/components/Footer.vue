<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-section">
        <h4>Atendimento ao Cliente</h4>
        <ul>
          <li><a href="#">Central de Ajuda</a></li>
          <li><a href="#">Como Comprar</a></li>
          <li><a href="#">Métodos de Pagamento</a></li>
          <li><a href="#">Rastreamento de Pedido</a></li>
          <li><a href="#">Devolução e Reembolso</a></li>
        </ul>
      </div>

      <div class="footer-section">
        <h4>Sobre Nós</h4>
        <ul>
          <li><a href="#">Nossa História</a></li>
          <li><a href="#">Carreiras</a></li>
          <li><a href="#">Políticas</a></li>
          <li><a href="#">Privacidade</a></li>
          <li><a href="#">Termos e Condições</a></li>
        </ul>
      </div>

      <div class="footer-section">
        <h4>Pagamento</h4>
        <div class="payment-methods">
          💳 Cartão de Crédito<br>
          💰 Pix<br>
          🏦 Boleto Bancário
        </div>
      </div>

      <div class="footer-section">
        <h4>Siga-nos</h4>
        <div class="social-links">
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container">
        <p>&copy; 2025 Shopee Clone. Todos os direitos reservados.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #f5f5f5;
  margin-top: 60px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
}

.footer-section h4 {
  color: #333;
  margin-bottom: 16px;
  font-size: 1rem;
}

.footer-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-section li {
  margin-bottom: 8px;
}

.footer-section a {
  color: #666;
  text-decoration: none;
  font-size: 0.9rem;
}

.footer-section a:hover {
  color: #ee4d2d;
}

.payment-methods {
  color: #666;
  font-size: 0.9rem;
  line-height: 1.6;
}

.social-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-bottom {
  background: #e0e0e0;
  padding: 16px 0;
  text-align: center;
  color: #666;
  font-size: 0.85rem;
}

@media (max-width: 768px) {
  .container {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
</style>

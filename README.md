# Projeto Legacy – Refatoração com SOLID

## Estrutura Pós-Refatoração

```text
src/
├── controllers/
│ └── OrderController.ts
├── domain/
│ ├── IProduct.ts
│ ├── PhysicalProduct.ts
│ ├── DigitalProduct.ts
│ └── ProductFactory.ts
├── services/
│ ├── OrderService.ts
│ └── NotificationService.ts
├── payments/
│ ├── IPaymentMethod.ts
│ ├── CreditCardPayment.ts
│ └── PixPayment.ts
├── providers/
│ ├── IMailProvider.ts
│ └── EtherealMailProvider.ts
├── lib/
│ ├── mail.ts
│ └── logger.ts
├── app.ts
└── server.ts
```

---

## Princípios SOLID Aplicados

### SRP – Single Responsibility Principle

Cada classe passou a ter **uma única responsabilidade**:

- `OrderController`: apenas lida com HTTP (request/response)
- `OrderService`: orquestra o fluxo do pedido
- `NotificationService`: responsável apenas por notificações
- `EtherealMailProvider`: implementação concreta de envio de e-mail
- Classes de produto: responsáveis por regras específicas de produto

Isso torna o código mais legível e fácil de manter.

---

### OCP – Open/Closed Principle

O sistema foi projetado para estar **aberto para extensão e fechado para modificação**.

O processamento de pagamento foi abstraído pela interface `IPaymentMethod`.  
Atualmente existem duas implementações:
- `CreditCardPayment`
- `PixPayment`

Para adicionar um novo método de pagamento, basta criar uma nova classe implementando a interface, sem alterar o código existente do serviço de pedidos.

---

### LSP – Liskov Substitution Principle

O cálculo de frete não depende mais de condicionais baseadas no tipo do produto.

Foi criada a interface `Product`, com o método `calculateFreight()`.  
As classes concretas:
- `PhysicalProduct`: retorna valor de frete
- `DigitalProduct`: retorna frete zero

O `OrderService` trabalha apenas com a abstração `Product`, sem conhecer o tipo concreto, garantindo substituição correta entre objetos.

---

### DIP – Dependency Inversion Principle

Camadas de alto nível não dependem mais de implementações concretas.

Exemplo:
- `NotificationService` depende da interface `IMailProvider`
- A implementação concreta (`EtherealMailProvider`) é adicionada externamente

Isso reduz acoplamento e facilita testes e manutenção.

---

## Testes 

### Executar o projeto
```bash
npm install
npm run dev
```

### Servidor disponível em:
http://localhost:3000

### Exemplo de requisição (Livro Físico)
```bash
curl -X POST http://localhost:3000/orders \
-H "Content-Type: application/json" \
-d '{
  "customer": "teste@ethereal.email",
  "items": [{ "productId": 1, "quantity": 1 }],
  "paymentMethod": "credit_card"
}'
```
### Resposta esperada
```bash
{
  "message": "Pedido criado" 
}
```
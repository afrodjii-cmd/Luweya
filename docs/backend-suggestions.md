# Sugestões de Integração de Back-end para Luweya

Este documento descreve uma possível arquitetura de API RESTful e modelos de dados para suportar a aplicação front-end Luweya.

## Modelos de Dados (Schemas de Base de Dados)

### 1. `User`
Armazena informações sobre os usuários registados.

- `id`: UUID (Primary Key)
- `nome`: String
- `email`: String (Unique, Indexed)
- `telefone`: String (Unique, Indexed)
- `password_hash`: String
- `foto_url`: String (URL para um serviço de armazenamento de ficheiros como S3)
- `role`: Enum ('user', 'admin') - Default: 'user'
- `subscription_id`: UUID (Foreign Key para `Subscription`)
- `wallet_id`: UUID (Foreign Key para `Wallet`)
- `investment_profile_id`: UUID (Foreign Key para `InvestmentProfile`)
- `created_at`: Timestamp
- `updated_at`: Timestamp

### 2. `Wallet`
A carteira digital de cada usuário.

- `id`: UUID (Primary Key)
- `user_id`: UUID (Foreign Key para `User`, Unique)
- `balance`: Decimal (valor com precisão monetária)
- `personal_reference`: String (Unique, gerado para o usuário)
- `app_id`: String (Unique, gerado para o usuário)
- `created_at`: Timestamp
- `updated_at`: Timestamp

### 3. `Transaction`
Regista todos os movimentos na carteira do usuário.

- `id`: UUID (Primary Key)
- `wallet_id`: UUID (Foreign Key para `Wallet`)
- `amount`: Decimal (positivo para depósitos, negativo para gastos)
- `type`: Enum ('deposit', 'subscription_payment', 'service_payment')
- `description`: String
- `created_at`: Timestamp

### 4. `Subscription`
Controla o estado da subscrição de um usuário.

- `id`: UUID (Primary Key)
- `user_id`: UUID (Foreign Key para `User`)
- `plan_type`: Enum ('free_trial', 'semestral', 'anual')
- `start_date`: Timestamp
- `end_date`: Timestamp
- `status`: Enum ('active', 'expired', 'cancelled')
- `last_payment_reference`: String

### 5. `PaymentConfirmation`
Regista os comprovativos de depósito enviados pelos usuários para aprovação do admin.

- `id`: UUID (Primary Key)
- `user_id`: UUID (Foreign Key para `User`)
- `amount`: Decimal
- `payment_method`: String (ex: "Multicaixa Express")
- `external_reference`: String (código do comprovativo)
- `status`: Enum ('pending', 'approved', 'rejected') - Default: 'pending'
- `submitted_at`: Timestamp
- `reviewed_at`: Timestamp
- `reviewed_by`: UUID (Foreign Key para `User`, o admin que revisou)

### 6. `InvestmentProfile`
Armazena o perfil de investidor do usuário.

- `id`: UUID (Primary Key)
- `user_id`: UUID (Foreign Key para `User`, Unique)
- `risk_profile`: Enum ('Conservador', 'Moderado', 'Agressivo')
- `goals`: Array de Strings (ex: ['Crescimento de Capital', 'Renda Passiva'])
- `monthly_income_kz`: Integer
- `created_at`: Timestamp
- `updated_at`: Timestamp

### 7. `LocationOfInterest`
Armazena dados sobre hotéis, restaurantes, pontos turísticos, etc.

- `id`: UUID (Primary Key)
- `name`: String
- `type`: Enum ('hotel', 'restaurante', 'ponto_turistico', 'lazer')
- `province`: String (Indexed)
- `municipality`: String (Indexed)
- `address`: String
- `latitude`: Float
- `longitude`: Float
- `description`: Text
- `avg_price_range`: Enum ('economico', 'medio', 'premium')
- `rating`: Float (0-5)
- `tags`: Array de Strings (ex: ['praia', 'familia', 'luxo', 'seguro'])
- `image_urls`: Array de Strings

### 8. `ChatSession` e `ChatMessage`
Para o Chatbot IA.

- **`ChatSession`**
    - `id`: UUID (Primary Key)
    - `user_id`: UUID (Foreign Key para `User`)
    - `created_at`: Timestamp
    - `summary`: Text (Resumo da conversa, pode ser gerado pela IA)

- **`ChatMessage`**
    - `id`: UUID (Primary Key)
    - `session_id`: UUID (Foreign Key para `ChatSession`)
    - `sender`: Enum ('user', 'ai')
    - `text`: Text
    - `created_at`: Timestamp

### 9. `ATM` e `ATMStatusUpdate`
(Conforme definido anteriormente)

## Endpoints da API

**Base URL:** `/api/v1`

### Autenticação (`/auth`)
(Conforme definido anteriormente, mas a resposta de login deve incluir o `role` do usuário e se `investmentProfile` existe)

### Usuários (`/users`)
- `GET /users/me`: Retorna o perfil completo do usuário logado, incluindo `wallet` e `investmentProfile`.

### Carteira (`/wallet`) (Requer Autenticação de 'user')
- `GET /wallet`: Response: `{ "wallet": { ... }, "transactions": [ ... ] }`
- `POST /wallet/deposit-confirmations`: Body: `{ "amount": 5000, "payment_method": "IBAN", "external_reference": "123456" }`

### Investimentos (`/investments`) (Requer Autenticação de 'user')

- `GET /investments/profile`
  - Retorna o perfil de investidor do usuário.
- `POST /investments/profile`
  - Cria ou atualiza o perfil de investidor.
  - Body: `{ "riskProfile": "Moderado", "goals": ["Crescimento de Capital"], "monthlyIncomeKz": 500000 }`
- `GET /investments/recommendations`
  - Retorna uma lista de recomendações personalizadas com base no perfil do usuário.
- `GET /investments/portfolios`
  - Retorna as carteiras modelo (Conservadora, Moderada, Agressiva).
- `GET /investments/market-data`
  - Retorna dados de mercado para o ticker. Idealmente, deveria usar WebSocket para atualizações em tempo real.

### Chatbot IA (`/chat`) (Requer Autenticação)
- `GET /chat/sessions`: Retorna as sessões de chat anteriores do usuário.
- `POST /chat/sessions/:sessionId/messages`:
    - Envia uma nova mensagem para a IA.
    - O back-end deve:
        1.  Analisar a mensagem do usuário para extrair a **intenção** (ex: `find_hotel`), **entidades** (ex: `location: "Luanda"`, `preference: "barato"`).
        2.  Consultar a base de dados (`LocationOfInterest`) com base nas entidades extraídas.
        3.  Enviar a consulta e os resultados para um modelo de linguagem (como a API Gemini) com um *prompt* estruturado para gerar uma resposta em linguagem natural.
        4.  Guardar a mensagem do usuário e a resposta da IA na base de dados.
        5.  Retornar a resposta da IA.
    - Body: `{ "text": "Onde posso dormir barato no Lubango?" }`
    - Response: `{ "id": "...", "sender": "ai", "text": "No Lubango, para uma opção económica, pode considerar a Pousada ABC ou procurar por hospedarias na zona do mercado municipal. São seguras e com preços acessíveis." }`


### Administrador (`/admin`) (Requer Autenticação de 'admin')
- `GET /admin/dashboard-stats`
- `GET /admin/deposit-confirmations?status=pending`
- `POST /admin/deposit-confirmations/:id/approve`
- `POST /admin/deposit-confirmations/:id/reject`

### ATMs, Subscrições, Dados Estáticos
(Conforme definido anteriormente)
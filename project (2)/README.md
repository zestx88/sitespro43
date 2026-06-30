# SitesPro - Venda de Sites Sob Encomenda

Sistema completo em PHP + MySQL para vender sites personalizados, com autenticação, painel administrativo e fluxo de compra integrado ao WhatsApp.

## Estrutura de Pastas

```
/
├── index.php                  # Página inicial (vitrine de produtos)
├── login.php                  # Login de usuários
├── register.php               # Cadastro de usuários
├── logout.php                 # Encerrar sessão
├── product.php                # Detalhes de um produto
├── checkout.php               # Finalização de pedido
├── setup.php                  # Script de instalação inicial (deletar após usar)
├── database.sql               # SQL para criar as tabelas
│
├── includes/
│   ├── config.php             # Configurações de banco e funções utilitárias
│   ├── header.php             # Cabeçalho HTML (navbar)
│   └── footer.php             # Rodapé HTML
│
├── admin/
│   ├── index.php              # Listagem e exclusão de produtos (admin)
│   └── product_form.php       # Formulário de criação/edição de produtos
│
├── assets/
│   └── css/
│       └── style.css          # Estilos customizados
│
└── uploads/                   # Imagens de capa dos produtos (gerado automaticamente)
```

## Instalação

1. Copie todos os arquivos para o servidor PHP (Apache/Nginx com PHP 7.4+).
2. Crie um banco de dados MySQL chamado `site_vendas`.
3. Edite o arquivo `includes/config.php` e configure:
   - `DB_HOST` — host do banco (geralmente `localhost`)
   - `DB_USER` — usuário do MySQL
   - `DB_PASS` — senha do MySQL
   - `DB_NAME` — nome do banco (`site_vendas`)
4. Acesse `setup.php` pelo navegador para criar as tabelas e inserir dados de exemplo.
5. **Apague o arquivo `setup.php`** após a instalação.

## Acesso Admin Padrão

| Campo | Valor |
|-------|-------|
| Email | admin@seusite.com |
| Senha | admin123 |

> **Importante:** Altere a senha do admin imediatamente após o primeiro login.

## Funcionalidades

- Autenticação completa (login, cadastro, logout) com sessões seguras.
- Painel administrativo para gerenciar produtos (CRUD com upload de imagem).
- Vitrine pública com cards de produtos e página de detalhes.
- Checkout com coleta de dados e personalização do cliente.
- Geração automática de prompt para IA (Claude/GPT) baseado no template escolhido.
- Redirecionamento para WhatsApp com todas as informações do pedido.

## Segurança

- Senhas protegidas com `password_hash()` (bcrypt).
- Consultas com PDO e prepared statements (proteção contra SQL Injection).
- Saída de dados com `htmlspecialchars()` (proteção contra XSS).
- Controle de acesso por role (`user` / `admin`).

## Personalização

Para alterar o número de WhatsApp de destino (para onde os pedidos são enviados), edite `checkout.php` e substitua o número no link `wa.me/{$phone_clean}` pelo seu número fixo, se desejar.

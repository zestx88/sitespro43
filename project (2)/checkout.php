<?php
require_once 'includes/config.php';

if (!is_logged_in()) {
    set_alert('warning', 'Você precisa fazer login para continuar com a compra.');
    // Salvar o ID do produto para redirecionar de volta após login
    if (isset($_GET['id'])) {
        $_SESSION['redirect_after_login'] = 'checkout.php?id=' . $_GET['id'];
    }
    redirect('login.php');
}

$id = $_GET['id'] ?? 0;

$stmt = $pdo->prepare("SELECT * FROM products WHERE id = ?");
$stmt->execute([$id]);
$product = $stmt->fetch();

if (!$product) {
    set_alert('danger', 'Produto não encontrado.');
    redirect('index.php');
}

// Buscar dados do usuário logado
$stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
$stmt->execute([$_SESSION['user_id']]);
$user = $stmt->fetch();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $customer_name = trim($_POST['customer_name'] ?? '');
    $customer_phone = trim($_POST['customer_phone'] ?? '');
    $customer_email = trim($_POST['customer_email'] ?? '');
    $customizations = trim($_POST['customizations'] ?? '');
    
    if (empty($customer_name) || empty($customer_phone) || empty($customer_email)) {
        set_alert('danger', 'Por favor, preencha os dados de contato obrigatórios.');
    } else {
        // Gerar prompt para IA
        $prompt = "Aja como um desenvolvedor web experiente. Preciso que você crie um site baseado no template '{$product['title']}'.\n\n";
        $prompt .= "Descrição do template base: {$product['description']}\n\n";
        $prompt .= "O cliente solicitou as seguintes personalizações específicas:\n{$customizations}\n\n";
        $prompt .= "Por favor, gere a estrutura completa do projeto (HTML, CSS, JS), aplicando as personalizações solicitadas e mantendo um design moderno e responsivo. Use cores e elementos que combinem com a descrição.";
        
        // Salvar pedido no banco
        $stmt = $pdo->prepare("INSERT INTO orders (user_id, product_id, customer_name, customer_phone, customer_email, customizations, generated_prompt) VALUES (?, ?, ?, ?, ?, ?, ?)");
        
        if ($stmt->execute([$_SESSION['user_id'], $product['id'], $customer_name, $customer_phone, $customer_email, $customizations, $prompt])) {
            
            // Formatar número para WhatsApp (remover caracteres não numéricos)
            $phone_clean = preg_replace('/[^0-9]/', '', $customer_phone);
            // Adicionar DDI do Brasil se não tiver
            if (strlen($phone_clean) <= 11) {
                $phone_clean = '55' . $phone_clean;
            }
            
            // Link da imagem (simulado com domínio de exemplo, ajuste conforme necessário)
            $image_url = "https://seusite.com/uploads/" . $product['image'];
            
            // Montar mensagem para WhatsApp
            $message = "Olá! Acabei de fazer um pedido no site.\n\n";
            $message .= "*Detalhes do Pedido:*\n";
            $message .= "- Site: {$product['title']}\n";
            $message .= "- Preço: R$ " . number_format($product['price'], 2, ',', '.') . "\n";
            $message .= "- Cliente: {$customer_name}\n";
            $message .= "- Email: {$customer_email}\n\n";
            $message .= "*Personalizações Desejadas:*\n{$customizations}\n\n";
            $message .= "*Imagem de Referência:*\n{$image_url}\n\n";
            $message .= "*Prompt gerado para desenvolvimento:*\n```{$prompt}```";
            
            $whatsapp_url = "https://wa.me/{$phone_clean}?text=" . urlencode($message);
            
            set_alert('success', 'Pedido registrado! Redirecionando para o WhatsApp...');
            
            // Redirecionar para WhatsApp
            echo "<script>window.location.href = '{$whatsapp_url}';</script>";
            exit;
        } else {
            set_alert('danger', 'Erro ao processar pedido. Tente novamente.');
        }
    }
}

require_once 'includes/header.php';
?>

<div class="row">
    <div class="col-md-8">
        <div class="card shadow-sm mb-4">
            <div class="card-header bg-primary text-white">
                <h4 class="mb-0">Finalizar Pedido</h4>
            </div>
            <div class="card-body">
                <form action="checkout.php?id=<?= $product['id'] ?>" method="POST">
                    <h5 class="mb-3">Seus Dados de Contato</h5>
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="customer_name" class="form-label">Nome Completo</label>
                            <input type="text" class="form-control" id="customer_name" name="customer_name" value="<?= htmlspecialchars($user['name']) ?>" required>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="customer_email" class="form-label">Email</label>
                            <input type="email" class="form-control" id="customer_email" name="customer_email" value="<?= htmlspecialchars($user['email']) ?>" required>
                        </div>
                    </div>
                    
                    <div class="mb-3">
                        <label for="customer_phone" class="form-label">WhatsApp (com DDD)</label>
                        <input type="text" class="form-control" id="customer_phone" name="customer_phone" placeholder="Ex: 11999999999" required>
                    </div>
                    
                    <h5 class="mb-3 mt-4">Personalização</h5>
                    <div class="mb-3">
                        <label for="customizations" class="form-label">Descreva as alterações desejadas (cores, logotipo, seções específicas, etc)</label>
                        <textarea class="form-control" id="customizations" name="customizations" rows="5" placeholder="Ex: Quero o site com tons de verde escuro, preciso de uma seção extra para depoimentos de clientes e a logo deve ficar centralizada no topo."></textarea>
                        <div class="form-text">Seja o mais detalhista possível. Isso ajudará nossa IA a gerar a estrutura perfeita para você.</div>
                    </div>
                    
                    <div class="d-grid mt-4">
                        <button type="submit" class="btn btn-success btn-lg">Confirmar Pedido e Ir para o WhatsApp</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    
    <div class="col-md-4">
        <div class="card shadow-sm">
            <div class="card-header bg-light">
                <h5 class="mb-0">Resumo do Pedido</h5>
            </div>
            <div class="card-body">
                <div class="text-center mb-3">
                    <img src="uploads/<?= htmlspecialchars($product['image']) ?>" alt="<?= htmlspecialchars($product['title']) ?>" class="img-fluid rounded" style="max-height: 150px;">
                </div>
                <h6 class="fw-bold"><?= htmlspecialchars($product['title']) ?></h6>
                <p class="text-muted small"><?= htmlspecialchars($product['short_description']) ?></p>
                
                <hr>
                
                <div class="d-flex justify-content-between align-items-center">
                    <span class="fw-bold">Total:</span>
                    <span class="fs-4 fw-bold text-primary">R$ <?= number_format($product['price'], 2, ',', '.') ?></span>
                </div>
            </div>
        </div>
    </div>
</div>

<?php require_once 'includes/footer.php'; ?>

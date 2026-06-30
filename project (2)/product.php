<?php
require_once 'includes/config.php';

$id = $_GET['id'] ?? 0;

$stmt = $pdo->prepare("SELECT * FROM products WHERE id = ?");
$stmt->execute([$id]);
$product = $stmt->fetch();

if (!$product) {
    set_alert('danger', 'Produto não encontrado.');
    redirect('index.php');
}

require_once 'includes/header.php';
?>

<div class="row">
    <div class="col-md-7 mb-4">
        <img src="uploads/<?= htmlspecialchars($product['image']) ?>" class="img-fluid rounded shadow" alt="<?= htmlspecialchars($product['title']) ?>">
    </div>
    <div class="col-md-5">
        <h2 class="fw-bold"><?= htmlspecialchars($product['title']) ?></h2>
        
        <?php if (!empty($product['tags'])): ?>
            <div class="mb-3">
                <?php 
                $tags = explode(',', $product['tags']);
                foreach ($tags as $tag): 
                ?>
                    <span class="badge bg-secondary"><?= htmlspecialchars(trim($tag)) ?></span>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>
        
        <h3 class="text-primary mb-4">R$ <?= number_format($product['price'], 2, ',', '.') ?></h3>
        
        <div class="card bg-light mb-4">
            <div class="card-body">
                <p class="mb-0"><?= nl2br(htmlspecialchars($product['short_description'])) ?></p>
            </div>
        </div>
        
        <h5 class="mt-4">Descrição Completa</h5>
        <div class="mb-4">
            <?= nl2br(htmlspecialchars($product['description'])) ?>
        </div>
        
        <div class="d-grid gap-2">
            <a href="checkout.php?id=<?= $product['id'] ?>" class="btn btn-primary btn-lg">Quero este site</a>
            <a href="index.php" class="btn btn-outline-secondary">Voltar para a lista</a>
        </div>
    </div>
</div>

<?php require_once 'includes/footer.php'; ?>

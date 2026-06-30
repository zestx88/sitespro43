<?php
require_once 'includes/config.php';
require_once 'includes/header.php';

// Buscar produtos
$stmt = $pdo->query("SELECT * FROM products ORDER BY created_at DESC");
$products = $stmt->fetchAll();
?>

<div class="row mb-5">
    <div class="col-12 text-center">
        <h1 class="display-4 fw-bold text-primary mb-3">Sites Profissionais Sob Encomenda</h1>
        <p class="lead text-muted">Escolha um template incrível e nós o personalizamos para o seu negócio.</p>
    </div>
</div>

<div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
    <?php if (empty($products)): ?>
        <div class="col-12 text-center">
            <p class="text-muted">Nenhum site disponível no momento.</p>
        </div>
    <?php else: ?>
        <?php foreach ($products as $product): ?>
            <div class="col">
                <div class="card h-100 shadow-sm site-card">
                    <img src="uploads/<?= htmlspecialchars($product['image']) ?>" class="card-img-top" alt="<?= htmlspecialchars($product['title']) ?>" style="height: 200px; object-fit: cover;">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title"><?= htmlspecialchars($product['title']) ?></h5>
                        <p class="card-text text-muted flex-grow-1"><?= htmlspecialchars($product['short_description']) ?></p>
                        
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
                        
                        <div class="d-flex justify-content-between align-items-center mt-auto">
                            <span class="fs-5 fw-bold text-primary">R$ <?= number_format($product['price'], 2, ',', '.') ?></span>
                            <a href="product.php?id=<?= $product['id'] ?>" class="btn btn-outline-primary">Ver Detalhes</a>
                        </div>
                    </div>
                </div>
            </div>
        <?php endforeach; ?>
    <?php endif; ?>
</div>

<?php require_once 'includes/footer.php'; ?>

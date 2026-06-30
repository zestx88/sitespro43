<?php
require_once '../includes/config.php';

if (!is_logged_in() || !is_admin()) {
    set_alert('danger', 'Acesso negado. Apenas administradores podem acessar esta área.');
    redirect('../index.php');
}

// Excluir produto
if (isset($_GET['delete']) && is_numeric($_GET['delete'])) {
    $id = $_GET['delete'];
    
    // Buscar imagem para deletar
    $stmt = $pdo->prepare("SELECT image FROM products WHERE id = ?");
    $stmt->execute([$id]);
    $product = $stmt->fetch();
    
    if ($product) {
        $img_path = '../uploads/' . $product['image'];
        if (file_exists($img_path) && is_file($img_path)) {
            unlink($img_path);
        }
        
        $stmt = $pdo->prepare("DELETE FROM products WHERE id = ?");
        if ($stmt->execute([$id])) {
            set_alert('success', 'Produto excluído com sucesso.');
        } else {
            set_alert('danger', 'Erro ao excluir produto.');
        }
    }
    redirect('index.php');
}

// Buscar produtos
$stmt = $pdo->query("SELECT * FROM products ORDER BY created_at DESC");
$products = $stmt->fetchAll();

require_once '../includes/header.php';
?>

<div class="row mb-4">
    <div class="col-md-8">
        <h2>Painel Administrativo</h2>
        <p class="text-muted">Gerenciamento de sites/templates</p>
    </div>
    <div class="col-md-4 text-end">
        <a href="product_form.php" class="btn btn-primary">Adicionar Novo Site</a>
    </div>
</div>

<div class="card shadow-sm">
    <div class="card-body">
        <div class="table-responsive">
            <table class="table table-hover align-middle">
                <thead class="table-light">
                    <tr>
                        <th>ID</th>
                        <th>Imagem</th>
                        <th>Título</th>
                        <th>Preço</th>
                        <th>Data</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    <?php if (empty($products)): ?>
                        <tr>
                            <td colspan="6" class="text-center py-4">Nenhum produto cadastrado.</td>
                        </tr>
                    <?php else: ?>
                        <?php foreach ($products as $product): ?>
                            <tr>
                                <td><?= $product['id'] ?></td>
                                <td>
                                    <img src="../uploads/<?= htmlspecialchars($product['image']) ?>" alt="<?= htmlspecialchars($product['title']) ?>" style="width: 50px; height: 50px; object-fit: cover;" class="rounded">
                                </td>
                                <td><?= htmlspecialchars($product['title']) ?></td>
                                <td>R$ <?= number_format($product['price'], 2, ',', '.') ?></td>
                                <td><?= date('d/m/Y', strtotime($product['created_at'])) ?></td>
                                <td>
                                    <a href="product_form.php?id=<?= $product['id'] ?>" class="btn btn-sm btn-outline-primary">Editar</a>
                                    <a href="index.php?delete=<?= $product['id'] ?>" class="btn btn-sm btn-outline-danger" onclick="return confirm('Tem certeza que deseja excluir este site?');">Excluir</a>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    <?php endif; ?>
                </tbody>
            </table>
        </div>
    </div>
</div>

<?php require_once '../includes/footer.php'; ?>

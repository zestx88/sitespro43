<?php
require_once '../includes/config.php';

if (!is_logged_in() || !is_admin()) {
    set_alert('danger', 'Acesso negado.');
    redirect('../index.php');
}

$id = $_GET['id'] ?? 0;
$is_edit = $id > 0;
$product = [
    'title' => '',
    'short_description' => '',
    'description' => '',
    'price' => '',
    'tags' => '',
    'image' => ''
];

if ($is_edit) {
    $stmt = $pdo->prepare("SELECT * FROM products WHERE id = ?");
    $stmt->execute([$id]);
    $product = $stmt->fetch();
    
    if (!$product) {
        set_alert('danger', 'Produto não encontrado.');
        redirect('index.php');
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $title = trim($_POST['title'] ?? '');
    $short_description = trim($_POST['short_description'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $price = str_replace(',', '.', $_POST['price'] ?? '0');
    $tags = trim($_POST['tags'] ?? '');
    
    $image = $product['image'];
    $upload_ok = true;
    
    // Processar upload de imagem
    if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
        $file_tmp = $_FILES['image']['tmp_name'];
        $file_name = $_FILES['image']['name'];
        $file_ext = strtolower(pathinfo($file_name, PATHINFO_EXTENSION));
        
        $allowed = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
        
        if (in_array($file_ext, $allowed)) {
            $new_name = uniqid() . '.' . $file_ext;
            $dest_path = '../uploads/' . $new_name;
            
            if (move_uploaded_file($file_tmp, $dest_path)) {
                // Se for edição e tiver imagem antiga, deletar
                if ($is_edit && !empty($product['image']) && file_exists('../uploads/' . $product['image'])) {
                    unlink('../uploads/' . $product['image']);
                }
                $image = $new_name;
            } else {
                $upload_ok = false;
                set_alert('danger', 'Erro ao fazer upload da imagem.');
            }
        } else {
            $upload_ok = false;
            set_alert('danger', 'Formato de imagem inválido. Use JPG, PNG, GIF ou WEBP.');
        }
    } elseif (!$is_edit) {
        $upload_ok = false;
        set_alert('danger', 'A imagem de capa é obrigatória.');
    }
    
    if ($upload_ok) {
        if ($is_edit) {
            $stmt = $pdo->prepare("UPDATE products SET title=?, short_description=?, description=?, price=?, tags=?, image=? WHERE id=?");
            if ($stmt->execute([$title, $short_description, $description, $price, $tags, $image, $id])) {
                set_alert('success', 'Produto atualizado com sucesso.');
                redirect('index.php');
            }
        } else {
            $stmt = $pdo->prepare("INSERT INTO products (title, short_description, description, price, tags, image) VALUES (?, ?, ?, ?, ?, ?)");
            if ($stmt->execute([$title, $short_description, $description, $price, $tags, $image])) {
                set_alert('success', 'Produto adicionado com sucesso.');
                redirect('index.php');
            }
        }
    }
}

require_once '../includes/header.php';
?>

<div class="row mb-4">
    <div class="col-12">
        <h2><?= $is_edit ? 'Editar Site' : 'Adicionar Novo Site' ?></h2>
        <a href="index.php" class="btn btn-outline-secondary btn-sm">&larr; Voltar</a>
    </div>
</div>

<div class="card shadow-sm">
    <div class="card-body">
        <form action="product_form.php<?= $is_edit ? '?id='.$id : '' ?>" method="POST" enctype="multipart/form-data">
            <div class="row">
                <div class="col-md-8">
                    <div class="mb-3">
                        <label for="title" class="form-label">Título do Site</label>
                        <input type="text" class="form-control" id="title" name="title" value="<?= htmlspecialchars($product['title']) ?>" required>
                    </div>
                    
                    <div class="mb-3">
                        <label for="short_description" class="form-label">Descrição Curta (para os cards)</label>
                        <input type="text" class="form-control" id="short_description" name="short_description" value="<?= htmlspecialchars($product['short_description']) ?>" required maxlength="255">
                    </div>
                    
                    <div class="mb-3">
                        <label for="description" class="form-label">Descrição Completa</label>
                        <textarea class="form-control" id="description" name="description" rows="6" required><?= htmlspecialchars($product['description']) ?></textarea>
                    </div>
                </div>
                
                <div class="col-md-4">
                    <div class="mb-3">
                        <label for="price" class="form-label">Preço (R$)</label>
                        <input type="number" step="0.01" class="form-control" id="price" name="price" value="<?= $product['price'] ?>" required>
                    </div>
                    
                    <div class="mb-3">
                        <label for="tags" class="form-label">Tags (separadas por vírgula)</label>
                        <input type="text" class="form-control" id="tags" name="tags" value="<?= htmlspecialchars($product['tags']) ?>" placeholder="ex: e-commerce, moderno, responsivo">
                    </div>
                    
                    <div class="mb-3">
                        <label for="image" class="form-label">Imagem de Capa</label>
                        <input type="file" class="form-control" id="image" name="image" accept="image/*" <?= $is_edit ? '' : 'required' ?>>
                        
                        <?php if ($is_edit && !empty($product['image'])): ?>
                            <div class="mt-2">
                                <p class="text-muted small mb-1">Imagem atual:</p>
                                <img src="../uploads/<?= htmlspecialchars($product['image']) ?>" alt="Capa" class="img-thumbnail" style="max-height: 150px;">
                            </div>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
            
            <div class="mt-4 text-end">
                <button type="submit" class="btn btn-primary btn-lg"><?= $is_edit ? 'Salvar Alterações' : 'Adicionar Site' ?></button>
            </div>
        </form>
    </div>
</div>

<?php require_once '../includes/footer.php'; ?>

<?php
// Script temporário para popular o banco de dados inicial
require_once 'includes/config.php';

echo "<h2>Setup do Banco de Dados</h2>";

try {
    // Ler o arquivo SQL
    $sql = file_get_contents('database.sql');
    
    // Executar os comandos
    $pdo->exec($sql);
    echo "<p style='color:green'>Tabelas criadas com sucesso!</p>";
    
    // Inserir alguns produtos de exemplo
    $stmt = $pdo->query("SELECT COUNT(*) FROM products");
    if ($stmt->fetchColumn() == 0) {
        $products = [
            [
                'title' => 'E-commerce Premium',
                'short_description' => 'Loja virtual completa com carrinho, checkout e painel.',
                'description' => 'Um template de e-commerce robusto construído para alta conversão. Inclui galeria de produtos, carrinho dinâmico, página de checkout otimizada e painel para gerenciamento básico.',
                'price' => 1499.90,
                'image' => 'template1.jpg',
                'tags' => 'loja,e-commerce,vendas'
            ],
            [
                'title' => 'Landing Page Conversão',
                'short_description' => 'Página única focada em capturar leads e vender um produto.',
                'description' => 'Landing page moderna com seções de hero, benefícios, depoimentos, faq e formulário de captura. Ideal para infoprodutos ou serviços específicos.',
                'price' => 599.00,
                'image' => 'template1.jpg',
                'tags' => 'landing page,leads,marketing'
            ],
            [
                'title' => 'Site Institucional Corporate',
                'short_description' => 'Site profissional para empresas com múltiplas páginas.',
                'description' => 'Site completo para empresas contendo Home, Sobre Nós, Serviços, Portfólio, Blog e Contato. Design sóbrio e transmite confiança.',
                'price' => 1200.00,
                'image' => 'template1.jpg',
                'tags' => 'institucional,empresa,corporativo'
            ]
        ];
        
        $stmt = $pdo->prepare("INSERT INTO products (title, short_description, description, price, image, tags) VALUES (?, ?, ?, ?, ?, ?)");
        
        foreach ($products as $p) {
            $stmt->execute([$p['title'], $p['short_description'], $p['description'], $p['price'], $p['image'], $p['tags']]);
        }
        echo "<p style='color:green'>Produtos de exemplo inseridos com sucesso!</p>";
    }
    
    echo "<p>Setup concluído. <a href='index.php'>Ir para o site</a></p>";
    echo "<p><small>Lembre-se de deletar este arquivo (setup.php) em produção!</small></p>";
    
} catch (PDOException $e) {
    echo "<p style='color:red'>Erro: " . $e->getMessage() . "</p>";
}
?>

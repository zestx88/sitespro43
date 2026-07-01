import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useProducts, Product } from "@/contexts/ProductContext";
import { ChevronRight, ShoppingCart, Code2, Zap, X } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();
  const { user, logout, isLoggedIn, isAdmin } = useAuth();
  const { products, cart, addToCart, removeFromCart, clearCart, getCartTotal } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const handleBuyNow = (product: Product) => {
    setSelectedProduct(product);
    setShowCheckout(true);
  };

  const handleBackToGrid = () => {
    setSelectedProduct(null);
    setShowCheckout(false);
  };

  if (selectedProduct && showCheckout) {
    return <CheckoutFlow product={selectedProduct} onBack={handleBackToGrid} />;
  }

  if (selectedProduct && !showCheckout) {
    return <ProductDetails product={selectedProduct} onBack={handleBackToGrid} onBuy={() => handleBuyNow(selectedProduct)} />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border/50 backdrop-blur-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <img src="/manus-storage/siteforge-logo_92d097a5.png" alt="SiteForge" className="h-8 w-8" />
            <span className="text-xl font-bold text-foreground">SiteForge</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-foreground/70 hover:text-foreground transition">
              Início
            </a>
            <a href="#" className="text-sm font-medium text-foreground/70 hover:text-foreground transition">
              Templates
            </a>
            <a href="#" className="text-sm font-medium text-foreground/70 hover:text-foreground transition">
              Sobre
            </a>
          </div>
          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <>
                <div className="relative">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowCart(!showCart)}
                    className="relative"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    {cart.length > 0 && (
                      <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {cart.length}
                      </span>
                    )}
                  </Button>
                </div>
                <span className="text-sm text-foreground/60 hidden sm:inline">
                  {user?.name}
                </span>
                {isAdmin && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setLocation("/admin")}
                  >
                    Admin
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    logout();
                    setShowCart(false);
                  }}
                >
                  Sair
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" size="sm" onClick={() => setLocation("/login")}>
                  Login
                </Button>
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary/90"
                  onClick={() => setLocation("/register")}
                >
                  Cadastrar
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Cart Dropdown */}
        {showCart && isLoggedIn && (
          <div className="absolute top-full right-4 mt-2 w-80 bg-white border border-border rounded-lg shadow-lg z-50">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Carrinho</h3>
                <button onClick={() => setShowCart(false)}>
                  <X className="h-4 w-4" />
                </button>
              </div>

              {cart.length === 0 ? (
                <p className="text-sm text-foreground/60 text-center py-4">Carrinho vazio</p>
              ) : (
                <>
                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                    {cart.map((item) => {
                      const product = products.find((p) => p.id === item.productId);
                      return (
                        <div key={item.productId} className="flex items-center justify-between p-2 bg-blue-50 rounded">
                          <div className="flex-1">
                            <p className="text-sm font-medium text-foreground">{product?.title}</p>
                            <p className="text-xs text-foreground/60">
                              R$ {(product?.price || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => removeFromCart(item.productId)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t border-border/50 pt-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground/60">Total:</span>
                      <span className="font-semibold text-primary">
                        R$ {getCartTotal().toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white text-sm" onClick={() => setLocation("/checkout")}>
                      Ir para Checkout
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full text-sm"
                      onClick={() => {
                        clearCart();
                        setShowCart(false);
                      }}
                    >
                      Limpar Carrinho
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="container py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="space-y-6 fade-in">
              <div className="space-y-3">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  Seu site profissional, entregue em dias
                </h1>
                <p className="text-xl text-foreground/70">
                  Escolha um template incrível. Nós personalizamos para você. Sem complicações, sem esperas.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white btn-premium">
                  Explorar Templates
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="btn-premium">
                  Ver Demonstração
                </Button>
              </div>

              {/* Trust badges */}
              <div className="flex flex-col sm:flex-row gap-6 pt-8 text-sm text-foreground/60">
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <span>Entrega rápida</span>
                </div>
                <div className="flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-primary" />
                  <span>Código limpo</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5 text-primary" />
                  <span>Suporte incluído</span>
                </div>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/manus-storage/hero-background_7e6a982d.png"
                alt="Hero"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
        </div>

        {/* Diagonal divider */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-white" style={{
          clipPath: "polygon(0 40%, 100% 0, 100% 100%, 0 100%)"
        }} />
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Por que escolher SiteForge?
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Combinamos templates profissionais com personalização IA para criar o site perfeito para seu negócio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "⚡",
                title: "Rápido",
                description: "De dias para horas. Nossos templates são otimizados para velocidade e performance.",
              },
              {
                icon: "🎨",
                title: "Personalizado",
                description: "Cada detalhe é ajustado para sua marca. Cores, fontes, layout - tudo sob seu controle.",
              },
              {
                icon: "💰",
                title: "Acessível",
                description: "Qualidade de agência por uma fração do preço. Sem taxas ocultas ou surpresas.",
              },
            ].map((feature, i) => (
              <Card key={i} className="card-premium p-8 space-y-4">
                <div className="text-4xl">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-foreground/60">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Escolha seu template
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Cada template é projetado por profissionais e pronto para ser personalizado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={product.id} className="card-premium overflow-hidden flex flex-col">
                {/* Product Image */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Product Info */}
                <div className="p-6 flex flex-col flex-grow space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{product.title}</h3>
                    <p className="text-sm text-foreground/60">{product.shortDescription}</p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span key={tag} className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-primary rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-border/50 mt-auto">
                    <span className="text-2xl font-bold text-primary">
                      R$ {product.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => setSelectedProduct(product)}
                    >
                      Detalhes
                    </Button>
                    <Button
                      className="flex-1 bg-primary hover:bg-primary/90"
                      onClick={() => handleBuyNow(product)}
                    >
                      Comprar
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="container text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Pronto para começar?
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Escolha um template, personalize e lance seu site em dias, não meses.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 btn-premium">
            Explorar Templates Agora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border/50 py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/manus-storage/siteforge-logo_92d097a5.png" alt="SiteForge" className="h-6 w-6" />
                <span className="font-bold text-foreground">SiteForge</span>
              </div>
              <p className="text-sm text-foreground/60">
                Websites profissionais sob encomenda, entregues rápido.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Produto</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-foreground transition">Templates</a></li>
                <li><a href="#" className="hover:text-foreground transition">Preços</a></li>
                <li><a href="#" className="hover:text-foreground transition">Documentação</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-foreground transition">Sobre</a></li>
                <li><a href="#" className="hover:text-foreground transition">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-foreground transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-foreground transition">Termos</a></li>
                <li><a href="#" className="hover:text-foreground transition">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 pt-8 text-center text-sm text-foreground/60">
            <p>&copy; 2026 SiteForge. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* Product Details Component */
function ProductDetails({ product, onBack, onBuy }: { product: Product; onBack: () => void; onBuy: () => void }) {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border/50 backdrop-blur-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <img src="/manus-storage/siteforge-logo_92d097a5.png" alt="SiteForge" className="h-8 w-8" />
            <span className="text-xl font-bold text-foreground">SiteForge</span>
          </div>
          <Button variant="ghost" onClick={onBack}>
            ← Voltar
          </Button>
        </div>
      </nav>

      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="rounded-xl overflow-hidden shadow-lg h-96 md:h-full min-h-96">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-4">{product.title}</h1>
              <div className="flex flex-wrap gap-2 mb-6">
                {product.tags.map((tag) => (
                  <span key={tag} className="inline-block px-3 py-1 text-sm font-medium bg-blue-100 text-primary rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <p className="text-lg text-foreground/70 mb-4">{product.shortDescription}</p>
              <p className="text-foreground/60">
                Este template inclui todas as funcionalidades necessárias para um site profissional e responsivo. Personalizamos cores, fontes, imagens e conteúdo conforme suas necessidades.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Características Incluídas</h3>
              <ul className="space-y-3">
                {[
                  "Design responsivo para todos os dispositivos",
                  "Otimizado para SEO",
                  "Rápido carregamento",
                  "Fácil manutenção",
                  "Suporte técnico",
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span className="text-foreground/70">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border/50 pt-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-lg text-foreground/60">Preço:</span>
                <span className="text-4xl font-bold text-primary">
                  R$ {product.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </span>
              </div>
              <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white btn-premium" onClick={onBuy}>
                Quero este site
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Checkout Component */
function CheckoutFlow({ product, onBack }: { product: Product; onBack: () => void }) {
  const { user } = useAuth();
  const { addToCart, clearCart } = useProducts();
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    customizations: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    // Simulate WhatsApp redirect
    const message = `Olá! Acabei de fazer um pedido no site.\n\nDetalhes do Pedido:\n- Site: ${product.title}\n- Preço: R$ ${product.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}\n- Cliente: ${formData.name}\n- Email: ${formData.email}\n\nPersonalizações Desejadas:\n${formData.customizations}`;

    alert("Pedido confirmado! Em uma aplicação real, você seria redirecionado para o WhatsApp agora.\n\nMensagem que seria enviada:\n\n" + message);
    
    // Add to cart and clear checkout
    addToCart(product.id, formData.customizations);
    clearCart();
    onBack();
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border/50 backdrop-blur-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <img src="/manus-storage/siteforge-logo_92d097a5.png" alt="SiteForge" className="h-8 w-8" />
            <span className="text-xl font-bold text-foreground">SiteForge</span>
          </div>
          <Button variant="ghost" onClick={onBack}>
            ← Voltar
          </Button>
        </div>
      </nav>

      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Form */}
          <div className="md:col-span-2">
            <div className="space-y-8">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Finalizar Pedido</h1>
                <p className="text-foreground/60">Preencha os dados abaixo para continuar</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Nome Completo</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="João Silva"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="joao@exemplo.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">WhatsApp (com DDD)</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="11999999999"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Personalizações Desejadas</label>
                  <textarea
                    name="customizations"
                    value={formData.customizations}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Descreva as alterações desejadas (cores, logotipo, seções específicas, etc)"
                  />
                  <p className="text-xs text-foreground/60 mt-2">Seja o mais detalhista possível para melhor personalização</p>
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-white btn-premium">
                  Confirmar Pedido e Ir para WhatsApp
                </Button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="card-premium p-6 sticky top-24 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Resumo do Pedido</h3>
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-32 object-cover rounded-lg mb-4"
                />
                <h4 className="font-semibold text-foreground mb-2">{product.title}</h4>
                <p className="text-sm text-foreground/60">{product.shortDescription}</p>
              </div>

              <div className="border-t border-border/50 pt-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-foreground/60">Subtotal</span>
                  <span className="font-medium text-foreground">R$ {product.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/60">Personalização</span>
                  <span className="font-medium text-foreground">Incluída</span>
                </div>
                <div className="border-t border-border/50 pt-3 flex justify-between">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-primary">R$ {product.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-xs text-foreground/60">
                  ✓ Pagamento via WhatsApp<br />
                  ✓ Suporte incluído<br />
                  ✓ Garantia de satisfação
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

window.SUPABASE_URL = 'https://dmijkrnrxfqlnpaodply.supabase.co';
if (window.supabase?.createClient) {
  window.supabaseClient = window.supabase.createClient(
    window.SUPABASE_URL,
    'sb_publishable_qCSq54qg7rT9IKBucTt7GA_oQR8mesO'
  );
} else {
  console.error('Le client JavaScript Supabase n’a pas pu être chargé.');
}

// ===== SYSTEM DATA MANAGEMENT =====
const interfacePhrases = [
  ['Accueil', 'Home', 'Inicio', 'Главная', 'Início', 'Startseite', '首页'],
  ['Catégories', 'Categories', 'Categorías', 'Категории', 'Categorias', 'Kategorien', '分类'],
  ['Vidéos', 'Videos', 'Vídeos', 'Видео', 'Vídeos', 'Videos', '视频'],
  ['Messages', 'Messages', 'Mensajes', 'Сообщения', 'Mensagens', 'Nachrichten', '消息'],
  ['Paramètres', 'Settings', 'Configuración', 'Настройки', 'Configurações', 'Einstellungen', '设置'],
  ['Panier', 'Cart', 'Carrito', 'Корзина', 'Carrinho', 'Warenkorb', '购物车'],
  ['Réel', 'Reels', 'Reels', 'Видео', 'Reels', 'Reels', '短视频'],
  ['Navigation principale', 'Main navigation', 'Navegación principal', 'Главная навигация', 'Navegação principal', 'Hauptnavigation', '主导航'],
  ['Connexion', 'Sign in', 'Iniciar sesión', 'Войти', 'Entrar', 'Anmelden', '登录'],
  ['Se connecter', 'Sign in', 'Iniciar sesión', 'Войти', 'Entrar', 'Anmelden', '登录'],
  ['Déconnexion', 'Sign out', 'Cerrar sesión', 'Выйти', 'Sair', 'Abmelden', '退出登录'],
  ['S’inscrire', 'Sign up', 'Registrarse', 'Зарегистрироваться', 'Cadastrar-se', 'Registrieren', '注册'],
  ['Nos catégories', 'Our categories', 'Nuestras categorías', 'Наши категории', 'Nossas categorias', 'Unsere Kategorien', '商品分类'],
  ['Parcourez nos produits par catégorie', 'Browse products by category', 'Explora nuestros productos por categoría', 'Просматривайте товары по категориям', 'Explore nossos produtos por categoria', 'Produkte nach Kategorie durchsuchen', '按类别浏览商品'],
  ['Tous les produits', 'All products', 'Todos los productos', 'Все товары', 'Todos os produtos', 'Alle Produkte', '所有商品'],
  ['Voitures', 'Cars', 'Coches', 'Автомобили', 'Carros', 'Autos', '汽车'],
  ['Animaux', 'Pets', 'Mascotas', 'Животные', 'Animais', 'Tiere', '宠物'],
  ['Esthétique', 'Beauty', 'Belleza', 'Красота', 'Beleza', 'Schönheit', '美容'],
  ['Cosmétiques', 'Cosmetics', 'Cosméticos', 'Косметика', 'Cosméticos', 'Kosmetik', '化妆品'],
  ['Accessoires de beauté', 'Beauty accessories', 'Accesorios de belleza', 'Аксессуары для красоты', 'Acessórios de beleza', 'Beauty-Accessoires', '美容配件'],
  ['Fashion', 'Fashion', 'Moda', 'Мода', 'Moda', 'Mode', '时尚'],
  ['Vêtements', 'Clothing', 'Ropa', 'Одежда', 'Roupas', 'Kleidung', '服装'],
  ['Chaussures', 'Shoes', 'Zapatos', 'Обувь', 'Calçados', 'Schuhe', '鞋'],
  ['Électronique', 'Electronics', 'Electrónica', 'Электроника', 'Eletrônicos', 'Elektronik', '电子产品'],
  ['Aucun produit trouvé dans cette catégorie pour le moment.', 'No products found in this category yet.', 'Aún no hay productos en esta categoría.', 'В этой категории пока нет товаров.', 'Ainda não há produtos nesta categoria.', 'In dieser Kategorie wurden noch keine Produkte gefunden.', '此分类暂无商品。'],
  ['La marketplace qui vous rapproche', 'The marketplace that brings you closer', 'El mercado que te acerca', 'Маркетплейс, который сближает', 'O marketplace que aproxima você', 'Der Marktplatz, der verbindet', '让你更亲近的购物平台'],
  ['Trouvez votre prochain coup de cœur.', 'Find your next favorite thing.', 'Encuentra tu próximo favorito.', 'Найдите то, что вам понравится.', 'Encontre seu próximo favorito.', 'Finde deinen nächsten Favoriten.', '发现你的心仪好物。'],
  ['Des articles sélectionnés près de chez vous, des vendeurs passionnés et de nouvelles trouvailles chaque jour.', 'Curated items near you, passionate sellers, and new finds every day.', 'Artículos seleccionados cerca de ti, vendedores apasionados y nuevos descubrimientos cada día.', 'Товары рядом с вами, увлечённые продавцы и новые находки каждый день.', 'Produtos selecionados perto de você, vendedores apaixonados e novas descobertas todos os dias.', 'Ausgewählte Artikel in deiner Nähe, engagierte Verkäufer und täglich neue Entdeckungen.', '精选附近好物、热情卖家，每天都有新发现。'],
  ['Pays ou ville', 'Country or city', 'País o ciudad', 'Страна или город', 'País ou cidade', 'Land oder Stadt', '国家或城市'],
  ['Rechercher un pays ou une ville', 'Search for a country or city', 'Buscar un país o ciudad', 'Поиск страны или города', 'Buscar país ou cidade', 'Land oder Stadt suchen', '搜索国家或城市'],
  ['Que recherchez-vous ?', 'What are you looking for?', '¿Qué estás buscando?', 'Что вы ищете?', 'O que você está procurando?', 'Wonach suchst du?', '你在寻找什么？'],
  ['Rechercher un article', 'Search for an item', 'Buscar un artículo', 'Поиск товара', 'Buscar um produto', 'Artikel suchen', '搜索商品'],
  ['Sélection B&G', 'B&G picks', 'Selección B&G', 'Выбор B&G', 'Seleção B&G', 'B&G-Auswahl', 'B&G精选'],
  ['Articles tendances', 'Trending items', 'Productos populares', 'Популярные товары', 'Produtos em alta', 'Beliebte Artikel', '热门商品'],
  ['Résultats de recherche', 'Search results', 'Resultados de búsqueda', 'Результаты поиска', 'Resultados da pesquisa', 'Suchergebnisse', '搜索结果'],
  ['Aucun article tendance pour le moment.', 'No trending items yet.', 'Aún no hay artículos populares.', 'Популярных товаров пока нет.', 'Ainda não há artigos em alta.', 'Noch keine Trendartikel.', '暂无热门商品。'],
  ['article', 'item', 'artículo', 'товар', 'produto', 'Artikel', '件商品'],
  ['articles', 'items', 'artículos', 'товаров', 'produtos', 'Artikel', '件商品'],
  ['Ajouter', 'Add', 'Añadir', 'Добавить', 'Adicionar', 'Hinzufügen', '添加'],
  ['Aucun article ne correspond à votre recherche.', 'No items match your search.', 'Ningún artículo coincide con tu búsqueda.', 'По вашему запросу ничего не найдено.', 'Nenhum produto corresponde à sua busca.', 'Keine Artikel für deine Suche gefunden.', '没有符合搜索条件的商品。'],
  ['Explorer', 'Explore', 'Explorar', 'Обзор', 'Explorar', 'Entdecken', '探索'],
  ['Votre espace', 'Your account', 'Tu espacio', 'Ваш профиль', 'Sua área', 'Dein Bereich', '个人中心'],
  ['Toutes les catégories', 'All categories', 'Todas las categorías', 'Все категории', 'Todas as categorias', 'Alle Kategorien', '所有分类'],
  ['Mon panier', 'My cart', 'Mi carrito', 'Моя корзина', 'Meu carrinho', 'Mein Warenkorb', '我的购物车'],
  ['Tous droits réservés.', 'All rights reserved.', 'Todos los derechos reservados.', 'Все права защищены.', 'Todos os direitos reservados.', 'Alle Rechte vorbehalten.', '版权所有。'],
  ['Nos vidéos', 'Our videos', 'Nuestros vídeos', 'Наши видео', 'Nossos vídeos', 'Unsere Videos', '精选视频'],
  ['Découvrez les dernières vidéos publiées par B&G Shop.', 'Discover the latest videos published by B&G Shop.', 'Descubre los últimos vídeos publicados por B&G Shop.', 'Смотрите последние видео B&G Shop.', 'Confira os vídeos mais recentes publicados pela B&G Shop.', 'Entdecke die neuesten Videos von B&G Shop.', '查看 B&G Shop 最新发布的视频。'],
  ['Aucune vidéo publiée pour le moment.', 'No videos published yet.', 'Aún no se han publicado vídeos.', 'Видео пока не опубликованы.', 'Nenhum vídeo publicado ainda.', 'Noch keine Videos veröffentlicht.', '暂时没有发布视频。'],
  ['Commentaires', 'Comments', 'Comentarios', 'Комментарии', 'Comentários', 'Kommentare', '评论'],
  ['J’aime', 'Like', 'Me gusta', 'Нравится', 'Curtir', 'Gefällt mir', '喜欢'],
  ['Ajouter aux favoris', 'Add to favorites', 'Añadir a favoritos', 'В избранное', 'Adicionar aos favoritos', 'Zu Favoriten hinzufügen', '加入收藏'],
  ['Passer la commande', 'Place order', 'Hacer el pedido', 'Оформить заказ', 'Fazer pedido', 'Bestellen', '下单'],
  ['Ajouter un commentaire...', 'Add a comment...', 'Añadir un comentario...', 'Добавить комментарий...', 'Adicionar um comentário...', 'Kommentar hinzufügen...', '添加评论...'],
  ['Publier', 'Post', 'Publicar', 'Опубликовать', 'Publicar', 'Veröffentlichen', '发布'],
  ['Aucun commentaire pour le moment.', 'No comments yet.', 'Aún no hay comentarios.', 'Комментариев пока нет.', 'Ainda não há comentários.', 'Noch keine Kommentare.', '暂无评论。'],
  ['Messagerie', 'Messages', 'Mensajería', 'Сообщения', 'Mensagens', 'Nachrichten', '消息'],
  ['Échangez directement avec l’équipe B&G Shop.', 'Chat directly with the B&G Shop team.', 'Habla directamente con el equipo de B&G Shop.', 'Общайтесь напрямую с командой B&G Shop.', 'Converse diretamente com a equipe B&G Shop.', 'Schreibe direkt mit dem B&G-Shop-Team.', '与 B&G Shop 团队直接交流。'],
  ['Discussions', 'Conversations', 'Conversaciones', 'Диалоги', 'Conversas', 'Unterhaltungen', '对话'],
  ['Vous devez être connecté pour accéder à votre messagerie.', 'You must be signed in to access your messages.', 'Debes iniciar sesión para acceder a tus mensajes.', 'Войдите, чтобы просматривать сообщения.', 'Entre na sua conta para acessar suas mensagens.', 'Melde dich an, um deine Nachrichten aufzurufen.', '登录后即可查看消息。'],
  ['Écrivez votre message...', 'Write your message...', 'Escribe tu mensaje...', 'Введите сообщение...', 'Escreva sua mensagem...', 'Nachricht schreiben...', '输入消息...'],
  ['Envoyer', 'Send', 'Enviar', 'Отправить', 'Enviar', 'Senden', '发送'],
  ['Aucune discussion pour le moment.', 'No conversations yet.', 'Aún no hay conversaciones.', 'Диалогов пока нет.', 'Ainda não há conversas.', 'Noch keine Unterhaltungen.', '暂无对话。'],
  ['Aucun message envoyé', 'No messages sent', 'No se han enviado mensajes', 'Сообщений пока нет', 'Nenhuma mensagem enviada', 'Noch keine Nachrichten gesendet', '尚未发送消息'],
  ['Discussion avec B&G Shop', 'Conversation with B&G Shop', 'Conversación con B&G Shop', 'Диалог с B&G Shop', 'Conversa com a B&G Shop', 'Unterhaltung mit B&G Shop', '与 B&G Shop 对话'],
  ['Support client interne', 'Customer support', 'Atención al cliente', 'Поддержка клиентов', 'Atendimento ao cliente', 'Kundenservice', '客户支持'],
  ['Bienvenue dans la messagerie', 'Welcome to messages', 'Te damos la bienvenida a mensajería', 'Добро пожаловать в сообщения', 'Bem-vindo às mensagens', 'Willkommen bei den Nachrichten', '欢迎使用消息功能'],
  ['Sélectionnez une discussion à gauche pour répondre.', 'Select a conversation on the left to reply.', 'Selecciona una conversación a la izquierda para responder.', 'Выберите диалог слева, чтобы ответить.', 'Selecione uma conversa à esquerda para responder.', 'Wähle links eine Unterhaltung aus, um zu antworten.', '选择左侧对话并回复。'],
  ['Aucune discussion sélectionnée.', 'No conversation selected.', 'No hay ninguna conversación seleccionada.', 'Диалог не выбран.', 'Nenhuma conversa selecionada.', 'Keine Unterhaltung ausgewählt.', '未选择对话。'],
  ['Votre sélection', 'Your selection', 'Tu selección', 'Ваша подборка', 'Sua seleção', 'Deine Auswahl', '你的选择'],
  ['Total', 'Total', 'Total', 'Итого', 'Total', 'Gesamt', '合计'],
  ['Confirmer l’achat', 'Confirm purchase', 'Confirmar compra', 'Подтвердить покупку', 'Confirmar compra', 'Kauf bestätigen', '确认购买'],
  ['Votre panier est vide.', 'Your cart is empty.', 'Tu carrito está vacío.', 'Корзина пуста.', 'Seu carrinho está vazio.', 'Dein Warenkorb ist leer.', '购物车为空。'],
  ['Retirer', 'Remove', 'Quitar', 'Удалить', 'Remover', 'Entfernen', '移除'],
  ['Détails du produit', 'Product details', 'Detalles del producto', 'Информация о товаре', 'Detalhes do produto', 'Produktdetails', '商品详情'],
  ['Articles similaires', 'Similar items', 'Artículos similares', 'Похожие товары', 'Produtos semelhantes', 'Ähnliche Artikel', '相似商品'],
  ['Nom complet *', 'Full name *', 'Nombre completo *', 'Полное имя *', 'Nome completo *', 'Vollständiger Name *', '姓名 *'],
  ['Numéro de téléphone *', 'Phone number *', 'Número de teléfono *', 'Номер телефона *', 'Número de telefone *', 'Telefonnummer *', '电话号码 *'],
  ['Adresse de livraison *', 'Delivery address *', 'Dirección de entrega *', 'Адрес доставки *', 'Endereço de entrega *', 'Lieferadresse *', '收货地址 *'],
  ['Mode de paiement *', 'Payment method *', 'Método de pago *', 'Способ оплаты *', 'Forma de pagamento *', 'Zahlungsart *', '付款方式 *'],
  ['Paiement à la livraison', 'Cash on delivery', 'Pago contra entrega', 'Оплата при получении', 'Pagamento na entrega', 'Barzahlung bei Lieferung', '货到付款'],
  ['Vous payerez à la livraison', 'You will pay upon delivery', 'Pagarás al recibirlo', 'Оплата при доставке', 'Você pagará na entrega', 'Du zahlst bei Lieferung', '送货时付款'],
  ['Envoyer la commande', 'Submit order', 'Enviar pedido', 'Отправить заказ', 'Enviar pedido', 'Bestellung senden', '提交订单'],
  ['Annuler', 'Cancel', 'Cancelar', 'Отмена', 'Cancelar', 'Abbrechen', '取消'],
  ['Produit non trouvé', 'Product not found', 'Producto no encontrado', 'Товар не найден', 'Produto não encontrado', 'Produkt nicht gefunden', '未找到商品'],
  ['Aucun article similaire', 'No similar items', 'No hay artículos similares', 'Похожих товаров нет', 'Nenhum produto semelhante', 'Keine ähnlichen Artikel', '没有相似商品'],
  ['Appeler le support', 'Call support', 'Llamar a soporte', 'Позвонить в поддержку', 'Ligar para o suporte', 'Support anrufen', '联系支持'],
  ['Contacter via WhatsApp', 'Contact via WhatsApp', 'Contactar por WhatsApp', 'Связаться через WhatsApp', 'Falar pelo WhatsApp', 'Per WhatsApp kontaktieren', '通过 WhatsApp 联系'],
  ['Vous devez être connecté pour passer une commande.', 'You must be signed in to place an order.', 'Debes iniciar sesión para hacer un pedido.', 'Войдите, чтобы оформить заказ.', 'Entre na sua conta para fazer um pedido.', 'Melde dich an, um eine Bestellung aufzugeben.', '登录后即可下单。'],
  ['Nom complet', 'Full name', 'Nombre completo', 'Полное имя', 'Nome completo', 'Vollständiger Name', '姓名'],
  ['Téléphone', 'Phone', 'Teléfono', 'Телефон', 'Telefone', 'Telefon', '电话'],
  ['Adresse de livraison', 'Delivery address', 'Dirección de entrega', 'Адрес доставки', 'Endereço de entrega', 'Lieferadresse', '收货地址'],
  ['Afficher le mot de passe', 'Show password', 'Mostrar contraseña', 'Показать пароль', 'Mostrar senha', 'Passwort anzeigen', '显示密码'],
  ['Mot de passe', 'Password', 'Contraseña', 'Пароль', 'Senha', 'Passwort', '密码'],
  ['Photo de profil (facultatif)', 'Profile photo (optional)', 'Foto de perfil (opcional)', 'Фото профиля (необязательно)', 'Foto de perfil (opcional)', 'Profilbild (optional)', '头像（可选）'],
  ['S\'inscrire', 'Sign up', 'Registrarse', 'Зарегистрироваться', 'Cadastrar-se', 'Registrieren', '注册'],
  ['Pas encore de compte?', 'Don’t have an account yet?', '¿Aún no tienes una cuenta?', 'Ещё нет аккаунта?', 'Ainda não tem uma conta?', 'Noch kein Konto?', '还没有账户？'],
  ['Déjà inscrit?', 'Already registered?', '¿Ya tienes una cuenta?', 'Уже зарегистрированы?', 'Já tem uma conta?', 'Bereits registriert?', '已经注册？'],
  ['Votre nom complet', 'Your full name', 'Tu nombre completo', 'Ваше полное имя', 'Seu nome completo', 'Dein vollständiger Name', '你的全名'],
  ['exemple@email.com', 'example@email.com', 'ejemplo@email.com', 'пример@email.com', 'exemplo@email.com', 'beispiel@email.com', '示例@email.com'],
  ['Veuillez remplir tous les champs', 'Please fill in all fields', 'Completa todos los campos', 'Заполните все поля', 'Preencha todos os campos', 'Bitte alle Felder ausfüllen', '请填写所有字段'],
  ['L\'adresse mail invalide', 'Invalid email address', 'La dirección de correo no es válida', 'Неверный адрес электронной почты', 'Endereço de e-mail inválido', 'Ungültige E-Mail-Adresse', '邮箱地址无效'],
  ['Le nom est requis', 'Name is required', 'El nombre es obligatorio', 'Требуется имя', 'O nome é obrigatório', 'Name ist erforderlich', '姓名为必填项'],
  ['L\'email est requis', 'Email is required', 'El correo electrónico es obligatorio', 'Требуется электронная почта', 'O e-mail é obrigatório', 'E-Mail ist erforderlich', '邮箱为必填项'],
  ['Le mot de passe doit contenir au moins 6 caractères', 'Password must be at least 6 characters', 'La contraseña debe tener al menos 6 caracteres', 'Пароль должен содержать не менее 6 символов', 'A senha deve ter pelo menos 6 caracteres', 'Das Passwort muss mindestens 6 Zeichen lang sein', '密码至少需要 6 个字符'],
  ['Les mots de passe ne correspondent pas', 'Passwords do not match', 'Las contraseñas no coinciden', 'Пароли не совпадают', 'As senhas não coincidem', 'Passwörter stimmen nicht überein', '两次输入的密码不一致'],
  ['Création du compte...', 'Creating account...', 'Creando cuenta...', 'Создание аккаунта...', 'Criando conta...', 'Konto wird erstellt...', '正在创建账户...'],
  ['Email ou mot de passe incorrect', 'Incorrect email or password', 'Correo o contraseña incorrectos', 'Неверный адрес или пароль', 'E-mail ou senha incorretos', 'E-Mail oder Passwort falsch', '邮箱或密码错误'],
  ['Vérifiez votre adresse email pour activer le compte.', 'Check your email to activate your account.', 'Revisa tu correo para activar la cuenta.', 'Проверьте почту, чтобы активировать аккаунт.', 'Verifique seu e-mail para ativar a conta.', 'Prüfe deine E-Mail, um dein Konto zu aktivieren.', '请查收邮件以激活账户。'],
  ['Compte créé. Consultez votre boîte mail et confirmez votre adresse avant de vous connecter.', 'Account created. Check your inbox and confirm your address before signing in.', 'Cuenta creada. Revisa tu correo y confirma tu dirección antes de iniciar sesión.', 'Аккаунт создан. Подтвердите адрес в письме перед входом.', 'Conta criada. Confirme seu endereço pelo e-mail antes de entrar.', 'Konto erstellt. Bestätige deine E-Mail-Adresse vor der Anmeldung.', '账户已创建。请先查收邮件并确认地址，然后登录。'],
  ['Email déjà utilisé', 'Email already in use', 'Correo electrónico ya utilizado', 'Электронная почта уже используется', 'E-mail já está em uso', 'E-Mail bereits vergeben', '邮箱已被使用'],
  ['Enregistrer', 'Save', 'Guardar', 'Сохранить', 'Guardar', 'Speichern', '保存'],
  ['Préférences enregistrées.', 'Preferences saved.', 'Preferencias guardadas.', 'Настройки сохранены.', 'Preferências salvas.', 'Einstellungen gespeichert.', '偏好设置已保存。'],
  ['Votre panier est vide.', 'Your cart is empty.', 'Tu carrito está vacío.', 'Корзина пуста.', 'Seu carrinho está vazio.', 'Dein Warenkorb ist leer.', '购物车为空。'],
  ['Aucun message pour le moment. Envoyez votre premier message ci-dessous.', 'No messages yet. Send your first message below.', 'Aún no hay mensajes. Envía el primero a continuación.', 'Сообщений пока нет. Отправьте первое сообщение ниже.', 'Ainda não há mensagens. Envie a primeira abaixo.', 'Noch keine Nachrichten. Sende unten deine erste Nachricht.', '暂无消息，请在下方发送第一条消息。'],
  ['Aucun numéro MTN n\'est disponible pour le moment. Choisissez le paiement à la livraison.', 'No MTN number is available right now. Choose cash on delivery.', 'No hay ningún número MTN disponible. Elige pagar contra entrega.', 'Номер MTN пока недоступен. Выберите оплату при получении.', 'Nenhum número MTN disponível. Escolha pagamento na entrega.', 'Derzeit ist keine MTN-Nummer verfügbar. Wähle Barzahlung bei Lieferung.', '目前没有可用的 MTN 号码，请选择货到付款。'],
  ['Numéro de dépôt en cours de chargement...', 'Loading deposit number...', 'Cargando número de depósito...', 'Загрузка номера для перевода...', 'Carregando número para depósito...', 'Einzahlungsnummer wird geladen...', '正在加载存款号码...'],
  ['Aucune notification.', 'No notifications.', 'No hay notificaciones.', 'Нет уведомлений.', 'Nenhuma notificação.', 'Keine Benachrichtigungen.', '暂无通知。'],
  ['Aucune commande.', 'No orders.', 'No hay pedidos.', 'Заказов нет.', 'Nenhum pedido.', 'Keine Bestellungen.', '暂无订单。'],
  ['Aucun contenu pour le moment.', 'No content yet.', 'Aún no hay contenido.', 'Пока нет содержимого.', 'Ainda não há conteúdo.', 'Noch keine Inhalte.', '暂无内容。'],
  ['Gestion de la barre de publicité', 'Manage ad banner', 'Administrar la barra publicitaria', 'Управление рекламной панелью', 'Gerenciar a faixa de anúncios', 'Werbebanner verwalten', '管理广告栏'],
  ['Sélectionnez plusieurs vidéos. Elles seront lues automatiquement l\'une après l\'autre, sans son.', 'Select multiple videos. They will play automatically one after another, without sound.', 'Selecciona varios vídeos. Se reproducirán automáticamente uno tras otro, sin sonido.', 'Выберите несколько видео. Они будут воспроизводиться по очереди без звука.', 'Selecione vários vídeos. Eles serão reproduzidos em sequência, sem som.', 'Wähle mehrere Videos aus. Sie werden nacheinander ohne Ton abgespielt.', '选择多个视频，它们将自动依次播放且不带声音。'],
  ['Importer des vidéos publicitaires', 'Import ad videos', 'Importar vídeos publicitarios', 'Загрузить рекламные видео', 'Importar vídeos publicitários', 'Werbevideos importieren', '导入广告视频'],
  ['Importer les vidéos', 'Import videos', 'Importar vídeos', 'Загрузить видео', 'Importar vídeos', 'Videos importieren', '导入视频'],
  ['Enregistrer la sélection publicitaire', 'Save ad selection', 'Guardar selección publicitaria', 'Сохранить выбор рекламы', 'Salvar seleção de anúncios', 'Werbeauswahl speichern', '保存广告选择'],
  ['Changer le mot de passe admin', 'Change admin password', 'Cambiar contraseña de administrador', 'Изменить пароль администратора', 'Alterar senha do administrador', 'Admin-Passwort ändern', '更改管理员密码'],
  ['Notifier tous les utilisateurs', 'Notify all users', 'Notificar a todos los usuarios', 'Уведомить всех пользователей', 'Notificar todos os usuários', 'Alle Benutzer benachrichtigen', '通知所有用户'],
  ['Envoyer la notification', 'Send notification', 'Enviar notificación', 'Отправить уведомление', 'Enviar notificação', 'Benachrichtigung senden', '发送通知'],
  ['Demandes envoyées par les utilisateurs.', 'Requests sent by users.', 'Solicitudes enviadas por los usuarios.', 'Запросы пользователей.', 'Solicitações enviadas pelos usuários.', 'Anfragen von Benutzern.', '用户提交的请求。'],
  ['Arrière-plan du site', 'Site background', 'Fondo del sitio', 'Фон сайта', 'Fundo do site', 'Website-Hintergrund', '网站背景'],
  ['Arrière-plan de la messagerie', 'Messaging background', 'Fondo de mensajes', 'Фон сообщений', 'Fundo das mensagens', 'Nachrichtenhintergrund', '消息背景'],
  ['Langue du site', 'Site language', 'Idioma del sitio', 'Язык сайта', 'Idioma do site', 'Website-Sprache', '网站语言'],
  ['Tableau de bord', 'Dashboard', 'Panel de control', 'Панель управления', 'Painel', 'Dashboard', '管理面板'],
  ['Ajouter un article', 'Add an item', 'Añadir un artículo', 'Добавить товар', 'Adicionar produto', 'Artikel hinzufügen', '添加商品'],
  ['Gérer les articles', 'Manage items', 'Gestionar artículos', 'Управление товарами', 'Gerenciar produtos', 'Artikel verwalten', '管理商品'],
  ['Commandes', 'Orders', 'Pedidos', 'Заказы', 'Pedidos', 'Bestellungen', '订单'],
  ['Ajouter un nouvel article', 'Add a new item', 'Añadir un artículo nuevo', 'Добавить новый товар', 'Adicionar novo produto', 'Neuen Artikel hinzufügen', '添加新商品'],
  ['Catégorie *', 'Category *', 'Categoría *', 'Категория *', 'Categoria *', 'Kategorie *', '分类 *'],
  ['Prix (FCFA) *', 'Price (FCFA) *', 'Precio (FCFA) *', 'Цена (FCFA) *', 'Preço (FCFA) *', 'Preis (FCFA) *', '价格 (FCFA) *'],
  ['Description *', 'Description *', 'Descripción *', 'Описание *', 'Descrição *', 'Beschreibung *', '商品描述 *'],
  ['Réinitialiser', 'Reset', 'Restablecer', 'Сбросить', 'Redefinir', 'Zurücksetzen', '重置'],
  ['Vidéos courtes', 'Short videos', 'Vídeos cortos', 'Короткие видео', 'Vídeos curtos', 'Kurzvideos', '短视频'],
  ['Fichier vidéo *', 'Video file *', 'Archivo de vídeo *', 'Видеофайл *', 'Arquivo de vídeo *', 'Videodatei *', '视频文件 *'],
  ['Publier la vidéo', 'Publish video', 'Publicar vídeo', 'Опубликовать видео', 'Publicar vídeo', 'Video veröffentlichen', '发布视频'],
  ['Accès réservé aux administrateurs', 'Administrator access only', 'Acceso solo para administradores', 'Доступ только для администратора', 'Acesso restrito a administradores', 'Nur für Administratoren', '仅限管理员访问'],
  ['Voir', 'View', 'Ver', 'Посмотреть', 'Ver', 'Ansehen', '查看'],
  ['Modifier', 'Edit', 'Editar', 'Изменить', 'Editar', 'Bearbeiten', '编辑'],
  ['Supprimer', 'Delete', 'Eliminar', 'Удалить', 'Excluir', 'Löschen', '删除']
];
const languageIndexes = { en: 1, es: 2, ru: 3, pt: 4, de: 5, zh: 6 };
const interfaceTranslations = Object.fromEntries(Object.entries(languageIndexes).map(([language, index]) => [
  language,
  Object.fromEntries(interfacePhrases.map((phrase) => [phrase[0], phrase[index]]))
]));
let interfaceLanguage = 'fr';
const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();

function translateTextNode(node) {
  if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
  const source = originalTextNodes.get(node);
  const phrase = source.trim();
  const count = phrase.match(/^(\d+)\s+(articles?)$/);
  const translated = count
    ? `${count[1]} ${interfaceTranslations[interfaceLanguage]?.[count[2]] || count[2]}`
    : interfaceTranslations[interfaceLanguage]?.[phrase];
  const localizedValue = translated ? source.replace(phrase, translated) : interfaceLanguage === 'fr' ? source : node.nodeValue;
  if (node.nodeValue !== localizedValue) node.nodeValue = localizedValue;
}

function translateElement(element) {
  if (element.nodeType !== Node.ELEMENT_NODE || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(element.tagName)) return;
  const translateAttributes = (target) => {
    let originals = originalAttributes.get(target);
    if (!originals) {
      originals = new Map();
      originalAttributes.set(target, originals);
    }
    for (const attribute of ['placeholder', 'title', 'aria-label', 'alt']) {
      if (!target.hasAttribute(attribute)) continue;
      if (!originals.has(attribute)) originals.set(attribute, target.getAttribute(attribute));
      const source = originals.get(attribute);
      const translated = interfaceTranslations[interfaceLanguage]?.[source.trim()];
      const localizedValue = translated ? source.replace(source.trim(), translated) : interfaceLanguage === 'fr' ? source : target.getAttribute(attribute);
      if (target.getAttribute(attribute) !== localizedValue) target.setAttribute(attribute, localizedValue);
    }
  };
  translateAttributes(element);
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    if (walker.currentNode.nodeType === Node.ELEMENT_NODE) translateAttributes(walker.currentNode);
    else translateTextNode(walker.currentNode);
  }
}

function applySiteLanguage(language) {
  interfaceLanguage = languageIndexes[language] ? language : 'fr';
  document.documentElement.lang = interfaceLanguage;
  translateElement(document.body);
}

const app = {
  pendingVideoViews: new Set(),
  productLoadError: null,
  authLoadError: null,

  // Initialize app data
  init() {
    this.ensureDefaultData();
    this.requestNotificationPermissionOnInteraction();
    if (!this.ready) {
      this.ready = (async () => {
        try {
          await this.restoreSupabaseUser();
          this.authLoadError = null;
        } catch (error) {
          this.authLoadError = error instanceof Error ? error.message : String(error);
          localStorage.removeItem('bgshop_currentUser');
          console.error('Impossible de restaurer la session Supabase.', error);
        }
        await this.loadProductsFromSupabase();
      })();
    }
    return this.ready;
  },

  async restoreSupabaseUser() {
    if (!window.supabaseClient) {
      localStorage.removeItem('bgshop_currentUser');
      return null;
    }

    const { data: { user }, error } = await window.supabaseClient.auth.getUser();
    if (error) throw error;
    if (!user) {
      localStorage.removeItem('bgshop_currentUser');
      return null;
    }

    return this.loadProfile(user.id);
  },

  async loadProfile(userId) {
    const { data: profile, error } = await window.supabaseClient
      .from('profiles')
      .select('id, email, name, profile_image, role')
      .eq('id', userId)
      .single();
    if (error) throw error;

    const user = {
      id: profile.id,
      email: profile.email,
      name: profile.name,
      profileImage: profile.profile_image || '',
      role: profile.role
    };
    localStorage.setItem('bgshop_currentUser', JSON.stringify(user));
    return user;
  },

  async loadProductsFromSupabase() {
    if (!window.supabaseClient) return;

    try {
      const { data, error } = await window.supabaseClient
        .from('products')
        .select('id, seller_id, title, category, price, image, description, location, trending, created_at')
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (!Array.isArray(data)) throw new Error('Supabase a renvoyé une liste de produits invalide.');

      const products = data.map((product) => ({
        ...product,
        id: Number(product.id),
        price: Number(product.price),
        trending: Boolean(product.trending),
        postedDate: product.created_at,
        views: []
      }));
      localStorage.setItem('bgshop_products', JSON.stringify(products));
      this.productLoadError = null;
    } catch (error) {
      this.productLoadError = error instanceof Error ? error.message : String(error);
      console.error('Impossible de charger les produits depuis Supabase. Les données locales sont conservées.', error);
    }
  },

  // Ensure default data exists in localStorage
  ensureDefaultData() {
    const localUsers = JSON.parse(localStorage.getItem('bgshop_users') || '[]');
    localStorage.setItem('bgshop_users', JSON.stringify(localUsers.filter((user) => user.email !== 'admin@bgshop.com')));

    if (localStorage.getItem('bgshop_products')) {
      const products = JSON.parse(localStorage.getItem('bgshop_products'));
      const demoProductTitles = new Set([
        'iPhone 15 Pro',
        'Chien Golden Retriever',
        'Robe de Soirée Noire',
        'Montre Rolex Submariner',
        'Toyota Corolla Location'
      ]);
      const legacyCategoryNames = {
        fashion: 'Vêtements',
        Fashion: 'Vêtements'
      };
      const normalizedProducts = products.filter((product) => !demoProductTitles.has(product.title)).map((product) => ({
        ...product,
        category: legacyCategoryNames[product.category] || product.category,
        views: Array.isArray(product.views) ? product.views : []
      }));
      localStorage.setItem('bgshop_products', JSON.stringify(normalizedProducts));
    }

    if (!localStorage.getItem('bgshop_orders')) {
      localStorage.setItem('bgshop_orders', JSON.stringify([]));
    }

    if (!localStorage.getItem('bgshop_messages')) {
      localStorage.setItem('bgshop_messages', JSON.stringify([]));
    }

    if (!localStorage.getItem('bgshop_videos')) {
      localStorage.setItem('bgshop_videos', JSON.stringify([]));
    }

    if (!localStorage.getItem('bgshop_notifications')) {
      localStorage.setItem('bgshop_notifications', JSON.stringify([]));
    }

    if (!localStorage.getItem('bgshop_promo_codes')) {
      localStorage.setItem('bgshop_promo_codes', JSON.stringify([
        {
          id: 1,
          code: 'MAYA10',
          partner_name: 'Maya',
          partnerName: 'Maya',
          discount_percent: 10,
          discountPercent: 10,
          description: 'Code promo de Maya pour la promotion du site.',
          active: true,
          expires_at: null,
          expiresAt: null,
          created_at: new Date().toISOString(),
          createdAt: new Date().toISOString()
        },
        {
          id: 2,
          code: 'BANDG5',
          partner_name: 'Réseau B&G',
          partnerName: 'Réseau B&G',
          discount_percent: 5,
          discountPercent: 5,
          description: 'Code promo de lancement B&G Shop.',
          active: true,
          expires_at: null,
          expiresAt: null,
          created_at: new Date().toISOString(),
          createdAt: new Date().toISOString()
        }
      ]));
    }
    const videos = JSON.parse(localStorage.getItem('bgshop_videos') || '[]');
    const storedAds = JSON.parse(localStorage.getItem('bgshop_ad_videos') || '[]');
    if (storedAds.length && storedAds.every((ad) => typeof ad !== 'object')) {
      const adIds = new Set(storedAds);
      const legacyAds = videos.filter((video) => adIds.has(video.id));
      localStorage.setItem('bgshop_ad_videos', JSON.stringify(legacyAds));
      localStorage.setItem('bgshop_videos', JSON.stringify(videos.filter((video) => !adIds.has(video.id))));
    } else if (!localStorage.getItem('bgshop_ad_videos')) {
      localStorage.setItem('bgshop_ad_videos', JSON.stringify([]));
    }
  },

  // Authentication management
  checkAuth() {
    const user = localStorage.getItem('bgshop_currentUser');
    return user ? JSON.parse(user) : null;
  },

  async getAuthenticatedUser() {
    if (!window.supabaseClient) return null;
    const { data: { user }, error } = await window.supabaseClient.auth.getUser();
    if (error) throw error;
    if (!user) {
      localStorage.removeItem('bgshop_currentUser');
      return null;
    }
    return this.loadProfile(user.id);
  },

  async login(email, password) {
    if (!window.supabaseClient) throw new Error('Le service Supabase est indisponible.');
    const { data, error } = await window.supabaseClient.auth.signInWithPassword({ email, password });
    if (error) throw error;
    const user = await this.loadProfile(data.user.id);
    return { success: true, user };
  },

  async register(email, password, name, profileImage = '') {
    if (!window.supabaseClient) throw new Error('Le service Supabase est indisponible.');
    const { data, error } = await window.supabaseClient.auth.signUp({
      email,
      password,
      options: { data: { name } }
    });
    if (error) throw error;
    if (!data.session) return { success: true, requiresEmailConfirmation: true };

    if (profileImage) {
      const { error: profileError } = await window.supabaseClient
        .from('profiles')
        .update({ profile_image: profileImage })
        .eq('id', data.user.id);
      if (profileError) throw profileError;
    }
    const user = await this.loadProfile(data.user.id);
    return { success: true, user };
  },

  async logout() {
    if (window.supabaseClient) {
      const { error } = await window.supabaseClient.auth.signOut();
      if (error) throw error;
    }
    localStorage.removeItem('bgshop_currentUser');
  },

  // Product management
  getProducts() {
    const products = JSON.parse(localStorage.getItem('bgshop_products') || '[]');
    return Array.isArray(products) ? products : [];
  },

  getTrendingProducts() {
    const products = this.getProducts();
    return products.filter(p => p.trending).slice(0, 6);
  },

  getProductsByCategory(category) {
    const products = this.getProducts();
    const categoryGroups = {
      Esthétique: ['Cosmétiques', 'Accessoires de beauté'],
      Fashion: ['Vêtements', 'Chaussures']
    };
    const categories = categoryGroups[category] || [category];
    return products.filter(p => categories.includes(p.category));
  },

  getProduct(id) {
    return this.getProducts().find((product) => String(product.id) === String(id));
  },

  async recordProductView(productId, user) {
    if (!user) return null;
    const products = this.getProducts();
    const product = products.find((item) => item.id === productId);
    if (!product) return null;
    product.views = Array.isArray(product.views) ? product.views : [];
    if (!product.views.some((view) =>
      (user.id && String(view.userId) === String(user.id)) || view.userEmail === user.email
    )) {
      product.views.push({
        userId: user.id,
        userEmail: user.email,
        name: user.name,
        date: new Date().toISOString()
      });
      localStorage.setItem('bgshop_products', JSON.stringify(products));
    }
    return product;
  },

  getCart() {
    return JSON.parse(localStorage.getItem('bgshop_cart') || '[]');
  },

  normalizePromoCode(code) {
    return String(code || '').trim().toUpperCase();
  },

  async getPromoCodes() {
    return JSON.parse(localStorage.getItem('bgshop_promo_codes') || '[]');
  },

  async getValidPromoCode(code) {
    const normalizedCode = this.normalizePromoCode(code);
    if (!normalizedCode) return null;
    const now = new Date();
    const codes = await this.getPromoCodes();
    return codes.find((promo) => {
      const expiresAt = promo.expires_at || promo.expiresAt;
      const isActive = promo.active !== false;
      const isNotExpired = !expiresAt || new Date(expiresAt) >= now;
      return promo.code === normalizedCode && isActive && isNotExpired;
    }) || null;
  },

  calculateDiscount(amount, promo) {
    const baseAmount = Number(amount || 0);
    const discountPercent = Number(promo?.discount_percent ?? promo?.discountPercent ?? 0);
    const discountAmount = Math.max(0, Math.min(baseAmount, Number(((baseAmount * discountPercent) / 100).toFixed(2))));
    return {
      discountPercent,
      discountAmount,
      finalAmount: Number((baseAmount - discountAmount).toFixed(2))
    };
  },

  async applyPromoToAmount(amount, code) {
    const promo = await this.getValidPromoCode(code);
    if (!promo) {
      return {
        valid: false,
        message: 'Code promo introuvable ou expiré.'
      };
    }
    const discount = this.calculateDiscount(amount, promo);
    if (!discount.discountPercent) {
      return {
        valid: false,
        message: 'Ce code promo ne contient pas de réduction valide.'
      };
    }
    return {
      valid: true,
      code: promo.code,
      partnerName: promo.partner_name || promo.partnerName || 'Partenaire B&G',
      discountPercent: discount.discountPercent,
      discountAmount: discount.discountAmount,
      finalAmount: discount.finalAmount,
      message: `${promo.code} appliqué : ${discount.discountPercent}% de réduction pour ${promo.partner_name || promo.partnerName || 'notre partenaire'}.`
    };
  },

  addToCart(productId) {
    const cart = this.getCart();
    if (!cart.includes(productId)) cart.push(productId);
    localStorage.setItem('bgshop_cart', JSON.stringify(cart));
  },

  removeFromCart(productId) {
    localStorage.setItem('bgshop_cart', JSON.stringify(this.getCart().filter((id) => id !== productId)));
  },

  getUserSettings(userEmail) {
    const defaults = {
      language: 'fr',
      siteBackground: { type: 'default', value: '' },
      messageBackground: { type: 'default', value: '' }
    };
    if (!userEmail) return defaults;
    return { ...defaults, ...(JSON.parse(localStorage.getItem(`bgshop_settings_${userEmail}`) || '{}')) };
  },

  async saveUserSettings(userEmail, settings) {
    if (!userEmail) return;
    localStorage.setItem(`bgshop_settings_${userEmail}`, JSON.stringify(settings));
    localStorage.setItem('bgshop_language', settings.language || 'fr');
    this.applyUserSettings(settings);
    applySiteLanguage(settings.language || 'fr');
  },

  applyUserSettings(settings) {
    const site = settings?.siteBackground || {};
    const message = settings?.messageBackground || {};
    const deviceColor = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? '#241b27' : '#fff2ea';
    document.body.dataset.siteBackground = site.type || 'default';
    document.body.style.setProperty('--user-site-background', site.type === 'color' ? site.value : deviceColor);
    document.body.style.setProperty('--user-site-image', site.type === 'image' ? `url(${site.value})` : '');
    document.body.style.setProperty('--user-message-background', message.type === 'color' ? message.value : '');
    document.body.style.setProperty('--user-message-image', message.type === 'image' ? `url(${message.value})` : '');
  },

  getUserProductIds(userEmail, key) {
    return JSON.parse(localStorage.getItem(`bgshop_product_${key}_${userEmail}`) || '[]')
      .map((id) => String(id));
  },

  async toggleProductCollection(productId, userEmail, key) {
    if (!userEmail) return false;
    const normalizedProductId = String(productId);
    const ids = this.getUserProductIds(userEmail, key);
    const index = ids.indexOf(normalizedProductId);
    const isAdding = index === -1;
    if (isAdding) ids.push(normalizedProductId);
    else ids.splice(index, 1);

    localStorage.setItem(`bgshop_product_${key}_${userEmail}`, JSON.stringify(ids));
    return isAdding;
  },

  async addProduct(product, imageFile) {
    const user = await this.getAuthenticatedUser();
    if (!user || user.role !== 'admin') throw new Error('Seul un administrateur Supabase peut ajouter un article.');

    let uploadedImagePath = null;
    let image = product.image || null;
    if (imageFile) {
      const extension = imageFile.type.split('/')[1]?.replace('jpeg', 'jpg').replace(/[^a-z0-9]/gi, '') || 'img';
      uploadedImagePath = `${user.id}/${crypto.randomUUID()}.${extension}`;
      const { error: uploadError } = await window.supabaseClient.storage
        .from('product-images')
        .upload(uploadedImagePath, imageFile, { contentType: imageFile.type, upsert: false });
      if (uploadError) throw uploadError;
      image = window.supabaseClient.storage.from('product-images').getPublicUrl(uploadedImagePath).data.publicUrl;
    }

    const { data, error } = await window.supabaseClient
      .from('products')
      .insert({
        seller_id: user.id,
        title: product.title,
        category: product.category,
        price: product.price,
        image,
        description: product.description,
        location: product.location || '',
        trending: Boolean(product.trending)
      })
      .select('id, seller_id, title, category, price, image, description, location, trending, created_at')
      .single();

    if (error) {
      if (uploadedImagePath) {
        const { error: cleanupError } = await window.supabaseClient.storage
          .from('product-images')
          .remove([uploadedImagePath]);
        if (cleanupError) console.error('Impossible de supprimer l’image après l’échec de la création du produit.', cleanupError);
      }
      throw error;
    }

    const savedProduct = {
      ...data,
      id: Number(data.id),
      price: Number(data.price),
      trending: Boolean(data.trending),
      postedDate: data.created_at,
      views: []
    };
    localStorage.setItem('bgshop_products', JSON.stringify([savedProduct, ...this.getProducts()]));
    return savedProduct;
  },

  async deleteProduct(productId) {
    const user = await this.getAuthenticatedUser();
    if (!user || user.role !== 'admin') throw new Error('Seul un administrateur Supabase peut supprimer un article.');

    const product = this.getProducts().find((item) => String(item.id) === String(productId));
    const { data, error } = await window.supabaseClient
      .from('products')
      .delete()
      .eq('id', productId)
      .select('id');
    if (error) throw error;
    if (!data?.length) throw new Error('Article introuvable ou suppression non autorisée.');

    const products = this.getProducts().filter((item) => String(item.id) !== String(productId));
    localStorage.setItem('bgshop_products', JSON.stringify(products));

    const imagePrefix = `${window.SUPABASE_URL}/storage/v1/object/public/product-images/`;
    if (product?.image?.startsWith(imagePrefix)) {
      const imagePath = decodeURIComponent(product.image.slice(imagePrefix.length));
      const { error: cleanupError } = await window.supabaseClient.storage
        .from('product-images')
        .remove([imagePath]);
      if (cleanupError) return { storageCleanupError: cleanupError.message };
    }
    return { storageCleanupError: null };
  },

  getCategories() {
    return [
      { name: 'Voitures' },
      { name: 'Animaux' },
      { name: 'Esthétique', subcategories: ['Cosmétiques', 'Accessoires de beauté'] },
      { name: 'Fashion', subcategories: ['Vêtements', 'Chaussures'] },
      { name: 'Électronique' }
    ];
  },

  // Order management
  async addOrder(order) {
    const orders = JSON.parse(localStorage.getItem('bgshop_orders') || '[]');
    order.status = 'pending';
    order.createdDate = new Date().toISOString();
    const items = Array.isArray(order.items) && order.items.length
      ? order.items
      : [{
        productId: order.productId || null,
        productTitle: order.productTitle,
        productPrice: Number(order.productPrice || 0),
        quantity: 1
      }];
    let total = Number(order.finalTotal ?? items.reduce(
      (sum, item) => sum + Number(item.productPrice || 0) * Number(item.quantity || 1),
      0
    ));
    order.id = Math.max(...orders.map((item) => Number(item.id) || 0), 0) + 1;
    order.items = items;
    order.finalTotal = total;
    order.productTitle = items.map((item) => `${item.productTitle}${item.quantity > 1 ? ` × ${item.quantity}` : ''}`).join(', ');
    orders.push(order);
    localStorage.setItem('bgshop_orders', JSON.stringify(orders));
    return order;
  },

  async getPaymentNumbers() {
    return JSON.parse(localStorage.getItem('bgshop_payment_numbers') || '[]');
  },

  async savePaymentNumber(number) {
    number = { ...number, id: Date.now(), created_at: new Date().toISOString() };
    const numbers = JSON.parse(localStorage.getItem('bgshop_payment_numbers') || '[]');
    numbers.push(number);
    localStorage.setItem('bgshop_payment_numbers', JSON.stringify(numbers));
    return number;
  },

  async deletePaymentNumber(numberId) {
    localStorage.setItem('bgshop_payment_numbers', JSON.stringify(
      JSON.parse(localStorage.getItem('bgshop_payment_numbers') || '[]').filter((number) => number.id !== numberId)
    ));
  },

  async updatePaymentNumber(numberId, changes) {
    const numbers = JSON.parse(localStorage.getItem('bgshop_payment_numbers') || '[]');
    localStorage.setItem('bgshop_payment_numbers', JSON.stringify(numbers.map((number) => number.id === numberId ? { ...number, ...changes } : number)));
  },

  getOrders() {
    return JSON.parse(localStorage.getItem('bgshop_orders'));
  },

  async getAdminOrders() {
    if (!window.supabaseClient) throw new Error('Le service Supabase est indisponible.');

    const { data, error } = await window.supabaseClient
      .from('orders')
      .select(`
        id,
        customer_name,
        customer_phone,
        customer_address,
        payment_method,
        payment_proof,
        final_total,
        status,
        created_at,
        order_items (product_title, quantity)
      `)
      .order('created_at', { ascending: false });
    if (error) throw error;

    return data.map((order) => ({
      id: order.id,
      customerName: order.customer_name,
      customerPhone: order.customer_phone,
      customerAddress: order.customer_address,
      productTitle: order.order_items
        .map((item) => `${item.product_title}${item.quantity > 1 ? ` × ${item.quantity}` : ''}`)
        .join(', '),
      paymentMethod: order.payment_method,
      paymentProof: order.payment_proof,
      finalTotal: order.final_total,
      status: order.status,
      createdDate: order.created_at
    }));
  },

  getVideos() {
    return JSON.parse(localStorage.getItem('bgshop_videos'));
  },

  getAdVideoIds() {
    return this.getAdVideos().map((video) => video.id);
  },

  getAdManagementVideos() {
    const uploadedAds = this.getVideos().filter((video) =>
      ['Vidéo publicitaire B&G Shop', 'Publicité B&G Shop'].includes(video.description)
    );
    return [...new Map([...this.getAdVideos(), ...uploadedAds].map((video) => [String(video.id), video])).values()];
  },

  getAdMediaType(media) {
    if (media.mediaType === 'image' || media.mediaType === 'video') return media.mediaType;
    const mediaUrl = String(media.videoUrl || '').toLowerCase().split(/[?#]/, 1)[0];
    return mediaUrl.startsWith('data:image/') || /\.(avif|gif|jpe?g|png|webp)$/.test(mediaUrl)
      ? 'image'
      : 'video';
  },

  async setAdVideoIds(videoIds) {
    const selectedIds = new Set(videoIds);
    const ads = this.getAdManagementVideos().filter((video) => selectedIds.has(video.id));
    localStorage.setItem('bgshop_ad_videos', JSON.stringify(ads));
  },

  getAdVideos() {
    return JSON.parse(localStorage.getItem('bgshop_ad_videos') || '[]');
  },

  async addAdVideo(video) {
    const ads = this.getAdVideos();
    if (video.videoFile) video.videoUrl = await this.getVideoDataURL(video.videoFile);
    video.id = Math.max(...ads.map((ad) => Number(ad.id) || 0), 0) + 1;
    video.postedDate = new Date().toISOString();
    video.mediaType = this.getAdMediaType(video);
    delete video.videoFile;
    ads.push(video);
    localStorage.setItem('bgshop_ad_videos', JSON.stringify(ads));
    return video;
  },

  getVideoById(videoId) {
    return this.getVideos().find((video) => video.id === videoId);
  },

  getFavoriteVideoIds(userEmail) {
    if (!userEmail) return [];
    return JSON.parse(localStorage.getItem(`bgshop_favorites_${userEmail}`) || '[]').map(String);
  },

  async toggleVideoFavorite(videoId, userEmail) {
    const favorites = this.getFavoriteVideoIds(userEmail);
    const normalizedVideoId = String(videoId);
    const favoriteIndex = favorites.indexOf(normalizedVideoId);
    if (favoriteIndex >= 0) favorites.splice(favoriteIndex, 1);
    else favorites.push(normalizedVideoId);
    localStorage.setItem(`bgshop_favorites_${userEmail}`, JSON.stringify(favorites));
    return favoriteIndex < 0;
  },

  async addVideo(video) {
    const price = Number(video.price);
    if (!video.title?.trim() || !video.description?.trim() || video.price == null || video.price === ''
      || !Number.isFinite(price) || price < 0) {
      throw new Error('Le nom, la description et un prix valide sont requis pour publier une vidéo.');
    }
    video.price = price;
    const videos = this.getVideos();
    video.views = [];
    video.likes = [];
    video.viewCount = 0;
    video.likeCount = 0;
    video.comments = [];
    const user = this.checkAuth();
    if (user?.role !== 'admin') throw new Error('Seul un administrateur peut publier une vidéo.');
    if (video.videoFile) video.videoUrl = await this.getVideoDataURL(video.videoFile);
    video.id = Math.max(...videos.map((item) => Number(item.id) || 0), 0) + 1;
    video.postedDate = new Date().toISOString();

    delete video.videoFile;
    videos.push(video);
    localStorage.setItem('bgshop_videos', JSON.stringify(videos));
    return video;
  },

  async addVideoView(videoId, user) {
    const videos = this.getVideos();
    const video = videos.find((v) => v.id === videoId);
    if (!video) return null;
    video.views = Array.isArray(video.views) ? video.views : [];
    const existing = video.views.find((view) => String(view.userId) === String(user.id) || view.userEmail === user.email);
    if (!existing) {
      const viewKey = `${videoId}:${user.id || user.email}`;
      if (this.pendingVideoViews.has(viewKey)) return video;
      this.pendingVideoViews.add(viewKey);
      try {
        video.views.push({
          userId: user.id,
          userEmail: user.email,
          name: user.name,
          date: new Date().toISOString(),
        });
        video.viewCount = Number.isFinite(Number(video.viewCount))
          ? Number(video.viewCount) + 1
          : video.views.length;
        localStorage.setItem('bgshop_videos', JSON.stringify(videos));
      } finally {
        this.pendingVideoViews.delete(viewKey);
      }
    }
    return video;
  },

  async toggleVideoLike(videoId, user) {
    const videos = this.getVideos();
    const video = videos.find((v) => v.id === videoId);
    if (!video) return null;
    video.likes = Array.isArray(video.likes) ? video.likes : [];
    const likeCount = Number.isFinite(Number(video.likeCount)) ? Number(video.likeCount) : video.likes.length;
    const likedIndex = video.likes.findIndex((like) => String(like.userId) === String(user.id) || like.userEmail === user.email);
    if (likedIndex >= 0) {
      video.likes.splice(likedIndex, 1);
      video.likeCount = Math.max(0, likeCount - 1);
    } else {
      video.likes.push({
        userId: user.id,
        userEmail: user.email,
        name: user.name,
        date: new Date().toISOString(),
      });
      video.likeCount = likeCount + 1;
    }
    localStorage.setItem('bgshop_videos', JSON.stringify(videos));
    return video;
  },

  async addVideoComment(videoId, comment) {
    const videos = this.getVideos();
    const video = videos.find((v) => v.id === videoId);
    if (!video) return null;
    video.comments = Array.isArray(video.comments) ? video.comments : [];
    comment.id = Math.max(...video.comments.map((item) => Number(item.id) || 0), 0) + 1;
    comment.date = new Date().toISOString();
    video.comments.push(comment);
    localStorage.setItem('bgshop_videos', JSON.stringify(videos));
    return comment;
  },

  async compressVideoFile(file) {
    if (!file || !file.type.startsWith('video/')) return file;
    if (file.size <= 1024 * 1024) return file;
    if (!window.MediaRecorder || !HTMLVideoElement.prototype.captureStream) {
      return file;
    }

    const url = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.src = url;
    video.preload = 'metadata';
    video.muted = true;
    video.playsInline = true;
    video.style.position = 'fixed';
    video.style.left = '-9999px';
    document.body.appendChild(video);

    await new Promise((resolve) => {
      video.onloadedmetadata = resolve;
    });

    if (video.duration > 60) {
      URL.revokeObjectURL(url);
      document.body.removeChild(video);
      throw new Error('La vidéo dépasse 60 secondes.');
    }

    const stream = video.captureStream();
    const options = {
      mimeType: 'video/webm; codecs=vp8',
      videoBitsPerSecond: 800000,
      audioBitsPerSecond: 96000,
    };

    const chunks = [];
    let recorder;
    try {
      recorder = new MediaRecorder(stream, options);
    } catch (error) {
      URL.revokeObjectURL(url);
      document.body.removeChild(video);
      return file;
    }

    recorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        chunks.push(event.data);
      }
    };

    const stopPromise = new Promise((resolve) => {
      recorder.onstop = resolve;
      recorder.onerror = resolve;
    });

    recorder.start();
    await video.play().catch(() => { });

    await new Promise((resolve) => {
      let ended = false;
      video.onended = () => {
        ended = true;
        resolve();
      };
      setTimeout(() => {
        if (!ended) resolve();
      }, Math.min(video.duration * 1000 + 300, 61000));
    });

    recorder.stop();
    await stopPromise;

    URL.revokeObjectURL(url);
    document.body.removeChild(video);

    const compressedBlob = new Blob(chunks, { type: 'video/webm' });
    if (compressedBlob.size > 0 && compressedBlob.size < file.size) {
      return new File([compressedBlob], file.name.replace(/\.[^\.]+$/, '.webm'), {
        type: 'video/webm',
      });
    }

    return file;
  },

  async compressImageFile(file, maxDimension = 1600, quality = 0.82) {
    if (!file?.type?.startsWith('image/')) throw new Error('Le fichier sélectionné doit être une image.');

    const loadImageElement = async () => {
      const objectUrl = URL.createObjectURL(file);
      return new Promise((resolve, reject) => {
        const imageElement = new Image();
        imageElement.onload = () => resolve(imageElement);
        imageElement.onerror = () => reject(new Error('Impossible de lire l’image sélectionnée.'));
        imageElement.src = objectUrl;
      }).finally(() => URL.revokeObjectURL(objectUrl));
    };
    let image;
    try {
      image = typeof createImageBitmap === 'function'
        ? await createImageBitmap(file)
        : await loadImageElement();
    } catch (error) {
      if (typeof createImageBitmap !== 'function') throw error;
      image = await loadImageElement();
    }

    try {
      const width = image.width || image.naturalWidth;
      const height = image.height || image.naturalHeight;
      const scale = Math.min(1, maxDimension / Math.max(width, height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      const context = canvas.getContext('2d');
      if (!context) throw new Error('La compression d’image n’est pas disponible sur cet appareil.');
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const compressed = await new Promise((resolve, reject) => {
        canvas.toBlob(
          (blob) => blob ? resolve(blob) : reject(new Error('Impossible de compresser l’image.')),
          'image/jpeg',
          quality
        );
      });
      if (compressed.size >= file.size && scale === 1) return file;
      return new File([compressed], file.name.replace(/\.[^.]+$/, '.jpg'), {
        type: 'image/jpeg',
        lastModified: file.lastModified
      });
    } finally {
      image.close?.();
    }
  },

  async getVideoDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  },

  async getAdminDashboardData() {
    if (!window.supabaseClient) throw new Error('Le service Supabase est indisponible.');

    const { data: orders, error } = await window.supabaseClient
      .from('orders')
      .select('status');
    if (error) throw error;

    return {
      totalOrders: orders.length,
      pendingOrders: orders.filter(o => o.status === 'pending').length,
      completedOrders: orders.filter(o => o.status === 'completed').length
    };
  },

  getUserByEmail(email) {
    const users = JSON.parse(localStorage.getItem('bgshop_users') || '[]');
    return users.find((u) => u.email === email);
  },

  async addMessage(message) {
    const messages = JSON.parse(localStorage.getItem('bgshop_messages'));
    message.createdDate = new Date().toISOString();
    message.isReadByAdmin = message.receiver === 'admin' ? false : true;
    message.isReadByUser = message.receiver === 'admin' ? true : false;
    message.id = Math.max(...messages.map((item) => Number(item.id) || 0), 0) + 1;
    messages.push(message);
    localStorage.setItem('bgshop_messages', JSON.stringify(messages));
    return message;
  },

  getMessages() {
    return JSON.parse(localStorage.getItem('bgshop_messages'));
  },

  getMessagesForUser(userEmail) {
    return this.getMessages()
      .filter((m) => m.userEmail === userEmail)
      .sort((a, b) => new Date(a.createdDate) - new Date(b.createdDate));
  },

  getAdminMessageThreads() {
    const messages = this.getMessages();
    const users = [...new Set(messages.map((m) => m.userEmail))];
    return users.map((userEmail) => {
      const thread = messages.filter((m) => m.userEmail === userEmail);
      const lastMessage = thread.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate))[0];
      return {
        userEmail,
        userName: (this.getUserByEmail(userEmail) || {}).name || userEmail,
        lastMessage,
        unreadCount: thread.filter((m) => m.receiver === 'admin' && !m.isReadByAdmin).length,
      };
    });
  },

  markThreadReadByAdmin(userEmail) {
    const messages = this.getMessages();
    messages.forEach((m) => {
      if (m.userEmail === userEmail && m.receiver === 'admin') {
        m.isReadByAdmin = true;
      }
    });
    localStorage.setItem('bgshop_messages', JSON.stringify(messages));
  },

  markThreadReadByUser(userEmail) {
    const messages = this.getMessages();
    messages.forEach((m) => {
      if (m.userEmail === userEmail && m.receiver === userEmail) {
        m.isReadByUser = true;
      }
    });
    localStorage.setItem('bgshop_messages', JSON.stringify(messages));
  },

  getUnreadMessagesCountForUser(userEmail) {
    return this.getMessages().filter((m) => m.userEmail === userEmail && m.receiver === userEmail && !m.isReadByUser).length;
  },

  getNotifications() {
    return JSON.parse(localStorage.getItem('bgshop_notifications') || '[]');
  },

  requestNotificationPermissionOnInteraction() {
    if (!('Notification' in window) || Notification.permission !== 'default') return;
    const requestPermission = async () => {
      document.removeEventListener('pointerup', requestPermission);
      try {
        await Notification.requestPermission();
      } catch (error) {
        console.warn('La permission de notification n’a pas pu être demandée.', error);
      }
    };
    document.addEventListener('pointerup', requestPermission, { once: true });
  },

  showBrowserNotification(notification) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    try {
      new Notification(notification.title, {
        body: notification.text,
        icon: 'images/bglogo.jpeg'
      });
    } catch (error) {
      console.warn('Impossible d’afficher la notification navigateur.', error);
    }
  },

  async addNotification(notification) {
    const notifications = this.getNotifications();
    const localNotification = { ...notification, id: Date.now(), createdDate: new Date().toISOString() };
    const user = this.checkAuth();
    if (!user || user.role !== 'admin') throw new Error('Seul un administrateur peut envoyer une notification.');
    notifications.unshift(localNotification);
    localStorage.setItem('bgshop_notifications', JSON.stringify(notifications));
    return localNotification;
  },

  async updateOrderStatus(orderId, status) {
    const orders = this.getOrders();
    const order = orders.find((item) => item.id === orderId);
    if (!order) return;
    order.status = status;
    localStorage.setItem('bgshop_orders', JSON.stringify(orders));
  },

  async deleteCompletedOrder(orderId) {
    const orders = this.getOrders();
    const order = orders.find((item) => String(item.id) === String(orderId));
    if (!order || order.status !== 'completed') {
      throw new Error('Seules les commandes complétées peuvent être supprimées.');
    }

    const user = this.checkAuth();
    if (!user || user.role !== 'admin') throw new Error('Seul un administrateur peut supprimer une commande.');

    localStorage.setItem('bgshop_orders', JSON.stringify(orders.filter((item) => String(item.id) !== String(orderId))));
  },

  async changeAdminPassword(email, currentPassword, newPassword) {
    const users = JSON.parse(localStorage.getItem('bgshop_users') || '[]');
    const admin = users.find((user) => user.email === email && user.role === 'admin');
    if (!admin || admin.password !== currentPassword) return false;
    admin.password = newPassword;
    localStorage.setItem('bgshop_users', JSON.stringify(users));
    localStorage.setItem('bgshop_currentUser', JSON.stringify(admin));
    return true;
  }
};

// Initialize app on page load
document.addEventListener('DOMContentLoaded', () => {
  const ready = app.init();
  const user = app.checkAuth();
  if (user) app.applyUserSettings(app.getUserSettings(user.email));
  applySiteLanguage(user ? app.getUserSettings(user.email).language : localStorage.getItem('bgshop_language') || 'fr');
  ready.then(() => {
    const authenticatedUser = app.checkAuth();
    if (authenticatedUser) app.applyUserSettings(app.getUserSettings(authenticatedUser.email));
    applySiteLanguage(authenticatedUser
      ? app.getUserSettings(authenticatedUser.email).language
      : localStorage.getItem('bgshop_language') || 'fr');
    updateAuthUI();
  }).catch((error) => console.error('Échec de l’initialisation du site :', error));
  const languageObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'characterData') translateTextNode(mutation.target);
      for (const node of mutation.addedNodes || []) {
        if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
        else if (node.nodeType === Node.ELEMENT_NODE) translateElement(node);
      }
      if (mutation.type === 'attributes') translateElement(mutation.target);
    }
  });
  languageObserver.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title', 'aria-label', 'alt'] });
  enhanceNavigation();
  renderAdvertisingBar();
  updateAuthUI();
  renderGlobalTaskbar();
});

function enhanceNavigation() {
  return;
}

function renderAdvertisingBar() {
  return;
}

function renderGlobalTaskbar() {
  if (!document.querySelector('.navbar') || document.querySelector('.global-taskbar') || document.body.classList.contains('market-page')) return;
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const taskbar = document.createElement('nav');
  taskbar.className = 'global-taskbar';
  taskbar.setAttribute('aria-label', 'Navigation principale');
  taskbar.innerHTML = `<a class="${currentPage === 'index.html' ? 'active' : ''}" href="index.html"><strong>⌂</strong><span>Accueil</span></a>
    <a class="${currentPage === 'videos.html' ? 'active' : ''}" href="videos.html"><strong>▶</strong><span>Réel</span></a>
    <a class="${currentPage === 'panier.html' ? 'active' : ''}" href="panier.html"><strong>▢</strong><span>Panier</span></a>
    <a class="${currentPage === 'messages.html' ? 'active' : ''}" href="messages.html"><strong>◌</strong><span>Messages</span></a>
    <a class="${currentPage === 'settings.html' ? 'active' : ''}" href="settings.html"><strong>⚙</strong><span>Paramètres</span></a>`;
  document.body.appendChild(taskbar);
  document.body.classList.add('has-global-taskbar');
}

function productActionsMarkup(productId) {
  const user = app.checkAuth();
  const liked = user && app.getUserProductIds(user.email, 'liked').includes(String(productId));
  const favorite = user && app.getUserProductIds(user.email, 'favorites').includes(String(productId));
  return `<div class="product-actions">
    <button class="product-action ${liked ? 'active' : ''}" aria-label="J'aime" aria-pressed="${Boolean(liked)}" onclick="event.stopPropagation(); toggleProductCardCollection(${productId}, 'liked', this)">👍</button>
    <button class="product-action ${favorite ? 'active' : ''}" aria-label="Ajouter aux favoris" aria-pressed="${Boolean(favorite)}" onclick="event.stopPropagation(); toggleProductCardCollection(${productId}, 'favorites', this)">♡</button>
  </div>`;
}

async function toggleProductCardCollection(productId, key, button) {
  const user = app.checkAuth();
  if (!user) { window.location.href = 'login.html'; return; }
  button.disabled = true;
  try {
    const active = await app.toggleProductCollection(productId, user.email, key);
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
    button.textContent = key === 'liked' ? '👍' : (active ? '♥' : '♡');
  } catch (error) {
    alert(error.message || 'Impossible de mettre à jour ce produit.');
  } finally {
    button.disabled = false;
  }
}

// Update auth UI
function updateAuthUI() {
  const user = app.checkAuth();
  const authContainer = document.getElementById('auth-container');

  if (authContainer) {
    if (user) {
      if (user.role === 'admin') {
        authContainer.innerHTML = '<a href="admin.html" class="admin-space-button">Espace admin</a>';
      } else {
        const profileLink = document.createElement('a');
        profileLink.className = 'profile-chip';
        profileLink.href = 'settings.html';

        const avatar = document.createElement('span');
        avatar.className = 'profile-avatar';
        const profileImage = String(user.profileImage || '');
        if (/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(profileImage)) {
          const image = document.createElement('img');
          image.src = profileImage;
          image.alt = `Photo de ${String(user.name || '')}`;
          avatar.appendChild(image);
        } else {
          avatar.textContent = '♙';
        }

        const name = document.createElement('span');
        name.textContent = String(user.name || user.email || '').trim().split(/\s+/)[0];
        profileLink.append(avatar, name);
        authContainer.replaceChildren(profileLink);
      }
    } else {
      authContainer.innerHTML = `
        <span class="profile-avatar">♙</span>
        <a href="login.html" class="login-link">Se connecter</a>
      `;
    }
  }
}

async function handleLogout() {
  try {
    await app.logout();
    updateAuthUI();
    window.location.href = 'index.html';
  } catch (error) {
    alert(error.message || 'Impossible de vous déconnecter.');
  }
}

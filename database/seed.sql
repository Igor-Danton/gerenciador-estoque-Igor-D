USE controle_estoque;

INSERT INTO usuarios (nome, email, senha_hash) VALUES
('Administrador', 'admin@estoque.com',
'$2a$10$Pzk56Ifp9RBmCo/YWXezOu13s92v50WGsoHeX/RUwBo7YKNOmvEQ.');

INSERT INTO categorias (nome, descricao) VALUES
('Consoles', 'Video games de mesa e portateis'),
('Placas de Video', 'GPUs para montagem e upgrade de PCs gamer'),
('Perifericos', 'Controles, headsets, teclados e mouses gamer'),
('Jogos', 'Jogos em midia fisica para console e PC');

INSERT INTO produtos (nome, descricao, preco, quantidade, estoque_minimo, categoria_id) VALUES
('PlayStack 5 Slim', 'Console de nova geracao, 1TB SSD', 3899.90, 15, 3, 1),
('Xtreme Series X', 'Console 4K nativo, 1TB SSD', 4199.00, 10, 3, 1),
('Nomad Switch OLED', 'Console hibrido portatil, tela OLED 7"', 2599.90, 18, 4, 1),
('RTX 4070 Ti 12GB', 'Placa de video para jogos em 1440p/4K', 3799.90, 8, 2, 2),
('RX 7800 XT 16GB', 'Placa de video com 16GB de memoria GDDR6', 3299.90, 6, 2, 2),
('RTX 4060 8GB', 'Placa de video de entrada para gamers', 2199.90, 20, 5, 2),
('Controle Sem Fio DualStrike', 'Controle wireless com resposta hapica', 349.90, 40, 10, 3),
('Headset Gamer 7.1 Surround', 'Headset com som surround e microfone retratil', 279.90, 25, 5, 3),
('Teclado Mecanico RGB Switch Red', 'Teclado mecanico gamer com iluminacao RGB', 459.90, 22, 5, 3),
('Mouse Gamer 26000 DPI', 'Mouse otico gamer com sensor de alta precisao', 189.90, 35, 8, 3),
('Corrida Extrema 2026', 'Jogo de corrida em midia fisica', 249.90, 50, 10, 4),
('Guerra das Galaxias: Origem', 'Jogo de RPG espacial em midia fisica', 299.90, 30, 8, 4);

INSERT INTO movimentacoes (produto_id, usuario_id, tipo, quantidade, observacao) VALUES
(1, 1, 'ENTRADA', 20, 'Compra inicial do fornecedor'),
(1, 1, 'SAIDA', 5, 'Venda loja fisica'),
(4, 1, 'ENTRADA', 10, 'Reposicao de placas de video'),
(4, 1, 'SAIDA', 2, 'Venda online'),
(7, 1, 'ENTRADA', 50, 'Compra de controles para o lancamento'),
(11, 1, 'SAIDA', 8, 'Pre-venda do lancamento do jogo');

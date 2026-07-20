-- Registros de demostracion para la cuenta:
-- raquel.silva15@videojuegos.com
--
-- Todos los registros se guardan con el user_id de Raquel, pero cada fila
-- representa a un jugador distinto para tener mejores graficas y analisis.
--
-- Este script evita duplicar los mismos nombres si lo corres mas de una vez.

with raquel as (
  select id
  from public.perfiles
  where usuario_generado = 'raquel.silva15@videojuegos.com'
  limit 1
),
datos (
  nombre_completo,
  edad_actual,
  edad_inicio,
  genero,
  pais,
  provincia,
  ciudad,
  ocupacion,
  nivel_estudios,
  primer_videojuego,
  videojuego_favorito,
  videojuego_recomendado,
  videojuego_no_recomendado,
  saga_favorita,
  personaje_favorito,
  empresa_desarrolladora_favorita,
  tipo_jugador,
  nivel_experiencia,
  frecuencia_juego,
  horas_juego_semana,
  plataforma_principal,
  plataforma_secundaria,
  genero_favorito,
  mejor_epoca,
  gasto_mensual,
  formato_preferido,
  servicio_suscripcion
) as (
  values
  ('Mateo Alejandro Andrade Ruiz', 18, 7, 'Hombre', 'Ecuador', 'Chimborazo', 'Riobamba', 'Estudiante', 'Bachillerato', 'Super Mario Bros', 'Minecraft', 'Minecraft', 'Free Fire', 'Minecraft', 'Steve', 'Mojang', 'Creativo', 'Intermedio', 'Todos los dias', '11 a 20 horas', 'PC', 'Celular', 'Sandbox', '2010 a 2020', '$0 a $10', 'Digital', 'Xbox Game Pass'),
  ('Camila Valentina Torres Mora', 20, 9, 'Mujer', 'Ecuador', 'Pichincha', 'Quito', 'Estudiante', 'Universidad', 'Mario Kart', 'The Legend of Zelda: Breath of the Wild', 'Stardew Valley', 'FIFA', 'The Legend of Zelda', 'Link', 'Nintendo', 'Exploradora', 'Avanzado', 'Varias veces por semana', '6 a 10 horas', 'Nintendo Switch', 'PC', 'Aventura', '2010 a 2020', '$10 a $30', 'Digital', 'Nintendo Switch Online'),
  ('Diego Fernando Herrera Paredes', 24, 10, 'Hombre', 'Ecuador', 'Guayas', 'Guayaquil', 'Empleado', 'Universidad', 'Crash Bandicoot', 'God of War', 'God of War', 'Candy Crush', 'God of War', 'Kratos', 'Santa Monica Studio', 'Competitivo', 'Avanzado', 'Todos los dias', '11 a 20 horas', 'PlayStation', 'PC', 'Accion', '2005 a 2015', '$30 a $60', 'Fisico y digital', 'PlayStation Plus'),
  ('Sofia Daniela Lema Cando', 17, 8, 'Mujer', 'Ecuador', 'Chimborazo', 'Riobamba', 'Estudiante', 'Bachillerato', 'Roblox', 'Roblox', 'Roblox', 'League of Legends', 'Roblox', 'Avatar personalizado', 'Roblox Corporation', 'Social', 'Principiante', 'Varias veces por semana', '3 a 5 horas', 'Celular', 'PC', 'Simulacion', '2015 a 2025', '$0 a $10', 'Digital', 'Ninguno'),
  ('Andres Sebastian Paredes Lopez', 27, 12, 'Hombre', 'Ecuador', 'Azuay', 'Cuenca', 'Empleado', 'Universidad', 'Halo', 'Halo Infinite', 'Halo Infinite', 'Genshin Impact', 'Halo', 'Master Chief', '343 Industries', 'Competitivo', 'Avanzado', 'Todos los dias', '11 a 20 horas', 'Xbox', 'PC', 'Disparos', '2000 a 2010', '$30 a $60', 'Digital', 'Xbox Game Pass'),
  ('Valeria Carolina Molina Rios', 22, 11, 'Mujer', 'Ecuador', 'Pichincha', 'Quito', 'Estudiante', 'Universidad', 'The Sims', 'The Sims 4', 'The Sims 4', 'Call of Duty', 'The Sims', 'Bella Goth', 'Maxis', 'Casual', 'Intermedio', 'Una vez por semana', '3 a 5 horas', 'PC', 'Celular', 'Simulacion', '2010 a 2020', '$10 a $30', 'Digital', 'Ninguno'),
  ('Luis Miguel Cardenas Vera', 31, 6, 'Hombre', 'Ecuador', 'Manabi', 'Manta', 'Empleado', 'Universidad', 'Contra', 'Elden Ring', 'Elden Ring', 'Roblox', 'Dark Souls', 'Ranni', 'FromSoftware', 'Hardcore', 'Experto', 'Todos los dias', '21 a 30 horas', 'PC', 'PlayStation', 'RPG', '2015 a 2025', 'Mas de $60', 'Digital', 'Steam'),
  ('Daniela Alejandra Ruiz Salazar', 19, 13, 'Mujer', 'Ecuador', 'Tungurahua', 'Ambato', 'Estudiante', 'Universidad', 'Just Dance', 'Just Dance', 'Mario Kart 8 Deluxe', 'Dark Souls', 'Just Dance', 'Coach', 'Ubisoft', 'Casual', 'Principiante', 'Fines de semana', '1 a 2 horas', 'Nintendo Switch', 'Celular', 'Musica', '2010 a 2020', '$0 a $10', 'Fisico', 'Nintendo Switch Online'),
  ('Kevin Andres Zambrano Castro', 23, 9, 'Hombre', 'Ecuador', 'Guayas', 'Guayaquil', 'Empleado', 'Tecnico', 'Need for Speed', 'Forza Horizon 5', 'Forza Horizon 5', 'Minecraft', 'Forza', 'Conductor personalizado', 'Playground Games', 'Competitivo', 'Intermedio', 'Varias veces por semana', '6 a 10 horas', 'Xbox', 'PC', 'Carreras', '2010 a 2020', '$10 a $30', 'Digital', 'Xbox Game Pass'),
  ('Paula Andrea Benitez Mora', 21, 14, 'Mujer', 'Ecuador', 'Loja', 'Loja', 'Estudiante', 'Universidad', 'Animal Crossing', 'Animal Crossing: New Horizons', 'Animal Crossing: New Horizons', 'Valorant', 'Animal Crossing', 'Isabelle', 'Nintendo', 'Relajada', 'Intermedio', 'Varias veces por semana', '3 a 5 horas', 'Nintendo Switch', 'Celular', 'Simulacion', '2015 a 2025', '$10 a $30', 'Digital', 'Nintendo Switch Online'),
  ('Nicolas Gabriel Vega Torres', 16, 6, 'Hombre', 'Ecuador', 'Chimborazo', 'Riobamba', 'Estudiante', 'Bachillerato', 'Fortnite', 'Fortnite', 'Fortnite', 'The Sims 4', 'Fortnite', 'Peely', 'Epic Games', 'Competitivo', 'Intermedio', 'Todos los dias', '11 a 20 horas', 'Celular', 'PlayStation', 'Battle royale', '2015 a 2025', '$0 a $10', 'Digital', 'Ninguno'),
  ('Gabriela Fernanda Salazar Leon', 25, 10, 'Mujer', 'Ecuador', 'Pichincha', 'Quito', 'Empleado', 'Universidad', 'Pokemon Rojo', 'Pokemon Scarlet', 'Pokemon Legends: Arceus', 'FIFA', 'Pokemon', 'Pikachu', 'Game Freak', 'Coleccionista', 'Avanzado', 'Varias veces por semana', '6 a 10 horas', 'Nintendo Switch', 'Celular', 'RPG', '2000 a 2010', '$30 a $60', 'Fisico y digital', 'Nintendo Switch Online'),
  ('Jorge Luis Mena Cevallos', 29, 8, 'Hombre', 'Ecuador', 'El Oro', 'Machala', 'Empleado', 'Universidad', 'Winning Eleven', 'EA Sports FC 24', 'EA Sports FC 24', 'Candy Crush', 'FIFA', 'Mbappe', 'EA Sports', 'Competitivo', 'Intermedio', 'Fines de semana', '3 a 5 horas', 'PlayStation', 'Celular', 'Deportes', '2000 a 2010', '$10 a $30', 'Fisico', 'PlayStation Plus'),
  ('Micaela Isabel Ortiz Flores', 18, 12, 'Mujer', 'Ecuador', 'Azuay', 'Cuenca', 'Estudiante', 'Bachillerato', 'Among Us', 'Valorant', 'Valorant', 'Roblox', 'Valorant', 'Jett', 'Riot Games', 'Competitiva', 'Avanzado', 'Todos los dias', '11 a 20 horas', 'PC', 'Celular', 'Disparos', '2015 a 2025', '$10 a $30', 'Digital', 'Ninguno'),
  ('Sebastian David Castro Molina', 26, 9, 'Hombre', 'Ecuador', 'Imbabura', 'Ibarra', 'Empleado', 'Universidad', 'GTA San Andreas', 'Grand Theft Auto V', 'Red Dead Redemption 2', 'Free Fire', 'Grand Theft Auto', 'CJ', 'Rockstar Games', 'Explorador', 'Avanzado', 'Varias veces por semana', '6 a 10 horas', 'PC', 'PlayStation', 'Mundo abierto', '2005 a 2015', '$30 a $60', 'Digital', 'Steam'),
  ('Carolina Elizabeth Rios Padilla', 32, 15, 'Mujer', 'Ecuador', 'Tungurahua', 'Ambato', 'Docente', 'Posgrado', 'Tetris', 'Stardew Valley', 'Stardew Valley', 'Call of Duty', 'Stardew Valley', 'Abigail', 'ConcernedApe', 'Casual', 'Intermedio', 'Una vez por semana', '1 a 2 horas', 'PC', 'Nintendo Switch', 'Gestion', '1990 a 2005', '$0 a $10', 'Digital', 'Ninguno'),
  ('Anthony Javier Narvaez Ponce', 20, 11, 'Hombre', 'Ecuador', 'Santo Domingo', 'Santo Domingo', 'Estudiante', 'Universidad', 'Call of Duty', 'Call of Duty: Warzone', 'Call of Duty: Warzone', 'The Sims 4', 'Call of Duty', 'Ghost', 'Activision', 'Competitivo', 'Avanzado', 'Todos los dias', '21 a 30 horas', 'PC', 'PlayStation', 'Disparos', '2010 a 2020', '$30 a $60', 'Digital', 'PlayStation Plus'),
  ('Emilia Valentina Guerrero Arias', 15, 7, 'Mujer', 'Ecuador', 'Chimborazo', 'Riobamba', 'Estudiante', 'Bachillerato', 'Minecraft', 'Genshin Impact', 'Genshin Impact', 'Dark Souls', 'Genshin Impact', 'Nahida', 'Hoyoverse', 'Exploradora', 'Intermedio', 'Todos los dias', '11 a 20 horas', 'Celular', 'PC', 'RPG', '2015 a 2025', '$0 a $10', 'Digital', 'Ninguno'),
  ('Bryan Alexander Chicaiza Pilco', 28, 10, 'Hombre', 'Ecuador', 'Cotopaxi', 'Latacunga', 'Empleado', 'Tecnico', 'Resident Evil 4', 'Resident Evil 4 Remake', 'Resident Evil 2 Remake', 'Roblox', 'Resident Evil', 'Leon Kennedy', 'Capcom', 'Narrativo', 'Avanzado', 'Fines de semana', '3 a 5 horas', 'PlayStation', 'PC', 'Terror', '2005 a 2015', '$10 a $30', 'Fisico y digital', 'PlayStation Plus'),
  ('Renata Gabriela Flores Cardenas', 24, 16, 'Mujer', 'Ecuador', 'Pichincha', 'Quito', 'Empleado', 'Universidad', 'Life is Strange', 'Life is Strange', 'The Last of Us', 'FIFA', 'Life is Strange', 'Max Caulfield', 'Dontnod', 'Narrativa', 'Intermedio', 'Una vez por semana', '1 a 2 horas', 'PC', 'Nintendo Switch', 'Aventura narrativa', '2010 a 2020', '$0 a $10', 'Digital', 'Steam'),
  ('Pablo Esteban Segovia Almeida', 22, 6, 'Hombre', 'Ecuador', 'Chimborazo', 'Riobamba', 'Estudiante', 'Universidad', 'Sonic', 'Sonic Mania', 'Sonic Frontiers', 'Candy Crush', 'Sonic', 'Sonic', 'Sega', 'Retro', 'Intermedio', 'Varias veces por semana', '3 a 5 horas', 'PC', 'Nintendo Switch', 'Plataformas', '1990 a 2005', '$0 a $10', 'Digital', 'Steam'),
  ('Ana Belen Mora Quishpe', 27, 12, 'Mujer', 'Ecuador', 'Guayas', 'Guayaquil', 'Empleado', 'Universidad', 'Kingdom Hearts', 'Kingdom Hearts II', 'Kingdom Hearts III', 'League of Legends', 'Kingdom Hearts', 'Sora', 'Square Enix', 'Narrativa', 'Avanzado', 'Varias veces por semana', '6 a 10 horas', 'PlayStation', 'Nintendo Switch', 'RPG', '2005 a 2015', '$30 a $60', 'Fisico y digital', 'PlayStation Plus'),
  ('Marco Antonio Pilco Herrera', 19, 10, 'Hombre', 'Ecuador', 'Bolivar', 'Guaranda', 'Estudiante', 'Universidad', 'Clash Royale', 'Clash Royale', 'Brawl Stars', 'The Sims 4', 'Clash Royale', 'Rey', 'Supercell', 'Competitivo', 'Intermedio', 'Todos los dias', '6 a 10 horas', 'Celular', 'PC', 'Estrategia', '2015 a 2025', '$10 a $30', 'Digital', 'Ninguno'),
  ('Lucia Fernanda Vasquez Ruiz', 30, 14, 'Mujer', 'Ecuador', 'Loja', 'Loja', 'Empleado', 'Universidad', 'Professor Layton', 'Portal 2', 'Portal 2', 'Fortnite', 'Portal', 'GLaDOS', 'Valve', 'Puzzle', 'Avanzado', 'Fines de semana', '3 a 5 horas', 'PC', 'Nintendo Switch', 'Puzzle', '2005 a 2015', '$0 a $10', 'Digital', 'Steam'),
  ('Cristian Mateo Tapia Salinas', 17, 9, 'Hombre', 'Ecuador', 'Chimborazo', 'Riobamba', 'Estudiante', 'Bachillerato', 'Brawl Stars', 'Brawl Stars', 'Brawl Stars', 'Animal Crossing', 'Brawl Stars', 'Shelly', 'Supercell', 'Competitivo', 'Intermedio', 'Todos los dias', '11 a 20 horas', 'Celular', 'PC', 'Accion', '2015 a 2025', '$0 a $10', 'Digital', 'Ninguno'),
  ('Fernanda Camila Leon Zamora', 23, 15, 'Mujer', 'Ecuador', 'Pichincha', 'Quito', 'Estudiante', 'Universidad', 'Undertale', 'Undertale', 'Celeste', 'Call of Duty', 'Undertale', 'Sans', 'Toby Fox', 'Indie', 'Avanzado', 'Varias veces por semana', '3 a 5 horas', 'PC', 'Nintendo Switch', 'Indie', '2010 a 2020', '$0 a $10', 'Digital', 'Steam'),
  ('Esteban Alejandro Arias Robles', 35, 9, 'Hombre', 'Ecuador', 'Azuay', 'Cuenca', 'Ingeniero', 'Posgrado', 'Doom', 'Doom Eternal', 'Doom Eternal', 'Roblox', 'Doom', 'Doom Slayer', 'id Software', 'Hardcore', 'Experto', 'Fines de semana', '6 a 10 horas', 'PC', 'Xbox', 'Disparos', '1990 a 2005', '$30 a $60', 'Digital', 'Xbox Game Pass'),
  ('Jazmin Alexandra Cevallos Bravo', 16, 10, 'Mujer', 'Ecuador', 'Manabi', 'Portoviejo', 'Estudiante', 'Bachillerato', 'Roblox', 'Adopt Me', 'Roblox', 'Dark Souls', 'Roblox', 'Avatar personalizado', 'Roblox Corporation', 'Social', 'Principiante', 'Todos los dias', '6 a 10 horas', 'Celular', 'Tablet', 'Simulacion', '2015 a 2025', '$0 a $10', 'Digital', 'Ninguno'),
  ('Hugo Patricio Salinas Mejia', 41, 18, 'Hombre', 'Ecuador', 'Guayas', 'Guayaquil', 'Docente', 'Posgrado', 'Pac-Man', 'Age of Empires II', 'Age of Empires II', 'Free Fire', 'Age of Empires', 'Juana de Arco', 'Ensemble Studios', 'Estratega', 'Avanzado', 'Una vez por semana', '3 a 5 horas', 'PC', 'Laptop', 'Estrategia', '1990 a 2005', '$0 a $10', 'Digital', 'Steam'),
  ('Natalia Andrea Espinoza Cordero', 26, 13, 'Mujer', 'Ecuador', 'Tungurahua', 'Ambato', 'Disenadora', 'Universidad', 'Okami', 'Hades', 'Hades', 'FIFA', 'Hades', 'Zagreus', 'Supergiant Games', 'Indie', 'Avanzado', 'Varias veces por semana', '6 a 10 horas', 'Nintendo Switch', 'PC', 'Roguelike', '2015 a 2025', '$10 a $30', 'Digital', 'Steam'),
  ('Ricardo Javier Molina Freire', 33, 8, 'Hombre', 'Ecuador', 'Pichincha', 'Quito', 'Empleado', 'Universidad', 'Metal Slug', 'Red Dead Redemption 2', 'Red Dead Redemption 2', 'Candy Crush', 'Red Dead Redemption', 'Arthur Morgan', 'Rockstar Games', 'Narrativo', 'Avanzado', 'Fines de semana', '6 a 10 horas', 'PlayStation', 'PC', 'Mundo abierto', '2010 a 2020', '$30 a $60', 'Fisico y digital', 'PlayStation Plus'),
  ('Domenica Carolina Zamora Poma', 18, 12, 'Mujer', 'Ecuador', 'Chimborazo', 'Riobamba', 'Estudiante', 'Bachillerato', 'Geometry Dash', 'Celeste', 'Celeste', 'League of Legends', 'Celeste', 'Madeline', 'Maddy Makes Games', 'Retadora', 'Intermedio', 'Varias veces por semana', '3 a 5 horas', 'PC', 'Celular', 'Plataformas', '2010 a 2020', '$0 a $10', 'Digital', 'Steam'),
  ('Oscar Daniel Ponce Garces', 21, 14, 'Hombre', 'Ecuador', 'Santo Domingo', 'Santo Domingo', 'Estudiante', 'Universidad', 'League of Legends', 'League of Legends', 'Valorant', 'The Sims 4', 'League of Legends', 'Yasuo', 'Riot Games', 'Competitivo', 'Avanzado', 'Todos los dias', '21 a 30 horas', 'PC', 'Celular', 'MOBA', '2010 a 2020', '$10 a $30', 'Digital', 'Ninguno'),
  ('Melanie Valeria Bravo Almeida', 29, 17, 'Mujer', 'Ecuador', 'El Oro', 'Machala', 'Emprendedora', 'Universidad', 'Cooking Mama', 'Overcooked 2', 'Overcooked 2', 'Call of Duty', 'Overcooked', 'Chef', 'Team17', 'Cooperativa', 'Intermedio', 'Fines de semana', '3 a 5 horas', 'Nintendo Switch', 'PC', 'Cooperativo', '2010 a 2020', '$0 a $10', 'Digital', 'Nintendo Switch Online'),
  ('Adrian Nicolas Lopez Recalde', 25, 8, 'Hombre', 'Ecuador', 'Imbabura', 'Ibarra', 'Empleado', 'Tecnico', 'Mortal Kombat', 'Tekken 8', 'Tekken 8', 'Animal Crossing', 'Tekken', 'Jin Kazama', 'Bandai Namco', 'Competitivo', 'Avanzado', 'Varias veces por semana', '6 a 10 horas', 'PlayStation', 'PC', 'Pelea', '2005 a 2015', '$30 a $60', 'Digital', 'PlayStation Plus'),
  ('Karla Vanessa Padilla Villacis', 20, 10, 'Mujer', 'Ecuador', 'Cotopaxi', 'Latacunga', 'Estudiante', 'Universidad', 'Plant vs Zombies', 'Plants vs Zombies', 'Plants vs Zombies', 'Free Fire', 'Plants vs Zombies', 'Girasol', 'PopCap Games', 'Casual', 'Intermedio', 'Una vez por semana', '1 a 2 horas', 'Celular', 'PC', 'Estrategia', '2005 a 2015', '$0 a $10', 'Digital', 'Ninguno'),
  ('Samuel David Garces Naranjo', 14, 6, 'Hombre', 'Ecuador', 'Chimborazo', 'Riobamba', 'Estudiante', 'Basica', 'Minecraft', 'Fortnite', 'Fortnite', 'The Last of Us', 'Fortnite', 'Jonesy', 'Epic Games', 'Competitivo', 'Principiante', 'Todos los dias', '11 a 20 horas', 'Celular', 'PlayStation', 'Battle royale', '2015 a 2025', '$0 a $10', 'Digital', 'Ninguno'),
  ('Victoria Isabel Almeida Torres', 22, 16, 'Mujer', 'Ecuador', 'Pichincha', 'Quito', 'Estudiante', 'Universidad', 'Journey', 'Journey', 'Gris', 'Call of Duty', 'Journey', 'Viajero', 'Thatgamecompany', 'Artistica', 'Intermedio', 'Una vez por semana', '1 a 2 horas', 'PlayStation', 'PC', 'Aventura', '2010 a 2020', '$0 a $10', 'Digital', 'PlayStation Plus'),
  ('Mauricio Andres Recalde Soria', 37, 12, 'Hombre', 'Ecuador', 'Azuay', 'Cuenca', 'Arquitecto', 'Universidad', 'SimCity', 'Cities: Skylines', 'Cities: Skylines', 'Roblox', 'Cities: Skylines', 'Alcalde', 'Colossal Order', 'Estratega', 'Avanzado', 'Fines de semana', '6 a 10 horas', 'PC', 'Laptop', 'Gestion', '2010 a 2020', '$10 a $30', 'Digital', 'Steam'),
  ('Elena Gabriela Poma Cando', 19, 13, 'Mujer', 'Ecuador', 'Loja', 'Loja', 'Estudiante', 'Universidad', 'Doki Doki Literature Club', 'Persona 5 Royal', 'Persona 5 Royal', 'FIFA', 'Persona', 'Joker', 'Atlus', 'Narrativa', 'Avanzado', 'Varias veces por semana', '6 a 10 horas', 'PlayStation', 'Nintendo Switch', 'JRPG', '2010 a 2020', '$30 a $60', 'Digital', 'PlayStation Plus'),
  ('Felipe Alejandro Coronel Mena', 28, 9, 'Hombre', 'Ecuador', 'Manabi', 'Manta', 'Empleado', 'Universidad', 'Guitar Hero', 'Hi-Fi Rush', 'Hi-Fi Rush', 'Candy Crush', 'Hi-Fi Rush', 'Chai', 'Tango Gameworks', 'Casual', 'Intermedio', 'Fines de semana', '3 a 5 horas', 'Xbox', 'PC', 'Musica', '2015 a 2025', '$10 a $30', 'Digital', 'Xbox Game Pass'),
  ('Marlene Xiomara Quishpe Leon', 34, 20, 'Mujer', 'Ecuador', 'Chimborazo', 'Riobamba', 'Docente', 'Posgrado', 'Brain Age', 'Professor Layton', 'Professor Layton', 'Fortnite', 'Professor Layton', 'Layton', 'Level-5', 'Puzzle', 'Intermedio', 'Una vez por semana', '1 a 2 horas', 'Nintendo DS', 'Celular', 'Puzzle', '2005 a 2015', '$0 a $10', 'Fisico', 'Ninguno'),
  ('Ivan Ricardo Robles Cevallos', 23, 7, 'Hombre', 'Ecuador', 'Guayas', 'Guayaquil', 'Estudiante', 'Universidad', 'Pokemon Esmeralda', 'Pokemon Unite', 'Pokemon Unite', 'The Sims 4', 'Pokemon', 'Lucario', 'TiMi Studio', 'Competitivo', 'Intermedio', 'Todos los dias', '6 a 10 horas', 'Celular', 'Nintendo Switch', 'MOBA', '2015 a 2025', '$10 a $30', 'Digital', 'Nintendo Switch Online'),
  ('Bianca Daniela Calderon Vega', 21, 12, 'Mujer', 'Ecuador', 'Pichincha', 'Quito', 'Estudiante', 'Universidad', 'Tomb Raider', 'Tomb Raider', 'Uncharted 4', 'Free Fire', 'Tomb Raider', 'Lara Croft', 'Crystal Dynamics', 'Exploradora', 'Intermedio', 'Varias veces por semana', '3 a 5 horas', 'PC', 'PlayStation', 'Aventura', '2010 a 2020', '$10 a $30', 'Digital', 'Steam'),
  ('Gustavo Adolfo Naranjo Salazar', 45, 11, 'Hombre', 'Ecuador', 'Tungurahua', 'Ambato', 'Comerciante', 'Bachillerato', 'Street Fighter II', 'Street Fighter 6', 'Street Fighter 6', 'Roblox', 'Street Fighter', 'Ryu', 'Capcom', 'Competitivo', 'Avanzado', 'Fines de semana', '3 a 5 horas', 'PlayStation', 'PC', 'Pelea', '1990 a 2005', '$10 a $30', 'Fisico y digital', 'PlayStation Plus'),
  ('Ariana Nicole Cordero Ruiz', 18, 9, 'Mujer', 'Ecuador', 'Chimborazo', 'Riobamba', 'Estudiante', 'Bachillerato', 'Subway Surfers', 'Honkai: Star Rail', 'Honkai: Star Rail', 'Call of Duty', 'Honkai', 'March 7th', 'Hoyoverse', 'Coleccionista', 'Intermedio', 'Todos los dias', '6 a 10 horas', 'Celular', 'PC', 'RPG', '2015 a 2025', '$10 a $30', 'Digital', 'Ninguno'),
  ('Patricio Eduardo Mejia Castro', 52, 16, 'Hombre', 'Ecuador', 'Pichincha', 'Quito', 'Ingeniero', 'Universidad', 'Pong', 'Microsoft Flight Simulator', 'Microsoft Flight Simulator', 'Free Fire', 'Flight Simulator', 'Piloto', 'Asobo Studio', 'Simulador', 'Avanzado', 'Una vez por semana', '3 a 5 horas', 'PC', 'Xbox', 'Simulacion', '1990 a 2005', 'Mas de $60', 'Digital', 'Xbox Game Pass'),
  ('Noelia Camila Santillan Mora', 13, 6, 'Mujer', 'Ecuador', 'Chimborazo', 'Riobamba', 'Estudiante', 'Basica', 'Roblox', 'Roblox', 'Minecraft', 'Resident Evil', 'Roblox', 'Avatar personalizado', 'Roblox Corporation', 'Social', 'Principiante', 'Todos los dias', '6 a 10 horas', 'Tablet', 'Celular', 'Simulacion', '2015 a 2025', '$0 a $10', 'Digital', 'Ninguno'),
  ('Tomas Alejandro Galarza Paredes', 20, 8, 'Hombre', 'Ecuador', 'Santo Domingo', 'Santo Domingo', 'Estudiante', 'Universidad', 'Clash of Clans', 'Valorant', 'Valorant', 'Candy Crush', 'Valorant', 'Phoenix', 'Riot Games', 'Competitivo', 'Avanzado', 'Todos los dias', '21 a 30 horas', 'PC', 'Celular', 'Disparos', '2015 a 2025', '$10 a $30', 'Digital', 'Ninguno'),
  ('Diana Carolina Villacis Herrera', 26, 18, 'Mujer', 'Ecuador', 'Azuay', 'Cuenca', 'Psicologa', 'Universidad', 'Gris', 'Gris', 'Journey', 'FIFA', 'Gris', 'Gris', 'Nomada Studio', 'Artistica', 'Intermedio', 'Una vez por semana', '1 a 2 horas', 'Nintendo Switch', 'PC', 'Indie', '2010 a 2020', '$0 a $10', 'Digital', 'Steam'),
  ('Leonardo Andres Freire Molina', 30, 15, 'Hombre', 'Ecuador', 'Guayas', 'Guayaquil', 'Empleado', 'Universidad', 'Warcraft III', 'World of Warcraft', 'World of Warcraft', 'Candy Crush', 'Warcraft', 'Arthas', 'Blizzard', 'Rolero', 'Experto', 'Varias veces por semana', '11 a 20 horas', 'PC', 'Laptop', 'MMORPG', '2000 a 2010', 'Mas de $60', 'Digital', 'Battle.net'),
  ('Isabel Fernanda Cando Zambrano', 24, 11, 'Mujer', 'Ecuador', 'Chimborazo', 'Riobamba', 'Estudiante', 'Universidad', 'LittleBigPlanet', 'Sackboy: A Big Adventure', 'Sackboy: A Big Adventure', 'League of Legends', 'LittleBigPlanet', 'Sackboy', 'Media Molecule', 'Creativa', 'Intermedio', 'Fines de semana', '3 a 5 horas', 'PlayStation', 'Nintendo Switch', 'Plataformas', '2010 a 2020', '$10 a $30', 'Digital', 'PlayStation Plus'),
  ('Henry Alexander Soria Benitez', 39, 10, 'Hombre', 'Ecuador', 'Manabi', 'Portoviejo', 'Empleado', 'Tecnico', 'Gran Turismo', 'Gran Turismo 7', 'Gran Turismo 7', 'Roblox', 'Gran Turismo', 'Piloto', 'Polyphony Digital', 'Simulador', 'Avanzado', 'Fines de semana', '6 a 10 horas', 'PlayStation', 'PC', 'Carreras', '1990 a 2005', '$30 a $60', 'Fisico y digital', 'PlayStation Plus')
)
insert into public.registros_videojuegos (
  user_id,
  nombre_completo,
  edad_actual,
  edad_inicio,
  genero,
  pais,
  provincia,
  ciudad,
  ocupacion,
  nivel_estudios,
  primer_videojuego,
  videojuego_favorito,
  videojuego_recomendado,
  videojuego_no_recomendado,
  saga_favorita,
  personaje_favorito,
  empresa_desarrolladora_favorita,
  tipo_jugador,
  nivel_experiencia,
  frecuencia_juego,
  horas_juego_semana,
  plataforma_principal,
  plataforma_secundaria,
  genero_favorito,
  mejor_epoca,
  gasto_mensual,
  formato_preferido,
  servicio_suscripcion
)
select
  raquel.id,
  datos.nombre_completo,
  datos.edad_actual,
  datos.edad_inicio,
  datos.genero,
  datos.pais,
  datos.provincia,
  datos.ciudad,
  datos.ocupacion,
  datos.nivel_estudios,
  datos.primer_videojuego,
  datos.videojuego_favorito,
  datos.videojuego_recomendado,
  datos.videojuego_no_recomendado,
  datos.saga_favorita,
  datos.personaje_favorito,
  datos.empresa_desarrolladora_favorita,
  datos.tipo_jugador,
  datos.nivel_experiencia,
  datos.frecuencia_juego,
  datos.horas_juego_semana,
  datos.plataforma_principal,
  datos.plataforma_secundaria,
  datos.genero_favorito,
  datos.mejor_epoca,
  datos.gasto_mensual,
  datos.formato_preferido,
  datos.servicio_suscripcion
from raquel
cross join datos
where not exists (
  select 1
  from public.registros_videojuegos r
  where r.user_id = raquel.id
    and r.nombre_completo = datos.nombre_completo
);


-- Seed awal kategori dan soal MVP Kuvka (idempoten, hanya mengisi kategori yang masih kosong).

-- 1. Seed 9 kategori utama Kuvka.
insert into public.categories (slug, name, mode_group)
values
  ('general-knowledge', 'General Knowledge', 'KEYED'),
  ('guess-the-country', 'Guess the Country', 'KEYED'),
  ('relationship', 'Relationship', 'PARTNER'),
  ('partners-family', 'Partner''s Family', 'PARTNER'),
  ('daily-vibes', 'Daily Vibes', 'PREFERENCE'),
  ('date-travel', 'Date & Travel', 'PREFERENCE'),
  ('animals', 'Animals', 'DRAW'),
  ('plants', 'Plants', 'DRAW'),
  ('objects', 'Objects', 'DRAW')
on conflict (slug) do nothing;

-- 2. Seed General Knowledge (Quick & Study Case, Easy/Medium/Hard) bila kategori masih kosong.
do $$
declare
  v_cat uuid;
  v_q uuid;
  v_item record;
begin
  select id into v_cat from public.categories where slug = 'general-knowledge';
  if v_cat is null or exists (select 1 from public.questions where category_id = v_cat) then
    return;
  end if;

  for v_item in
    select * from (values
      ('EASY', 'QUICK', null::text, 'Planet terdekat dari Matahari?', 'Merkurius', 'Venus', 'Mars', 'Bumi'),
      ('EASY', 'QUICK', null::text, 'Berapa jumlah hari dalam satu minggu?', '7 hari', '5 hari', '6 hari', '8 hari'),
      ('EASY', 'QUICK', null::text, 'Warna primer berikut yang benar adalah?', 'Merah', 'Hijau', 'Ungu', 'Oranye'),
      ('EASY', 'QUICK', null::text, 'Alat musik angklung berasal dari provinsi mana?', 'Jawa Barat', 'Bali', 'Aceh', 'Papua'),
      ('EASY', 'QUICK', null::text, 'Hewan apa yang dikenal sebagai mamalia laut terbesar?', 'Paus biru', 'Hiu putih', 'Lumba-lumba', 'Singa laut'),
      ('MEDIUM', 'QUICK', null::text, 'Candi Borobudur ada di provinsi mana?', 'Jawa Tengah', 'DI Yogyakarta', 'Jawa Timur', 'Bali'),
      ('MEDIUM', 'QUICK', null::text, 'Gas apa yang paling banyak di atmosfer Bumi?', 'Nitrogen', 'Oksigen', 'Karbon dioksida', 'Argon'),
      ('MEDIUM', 'QUICK', null::text, 'Pulau terbesar di Indonesia adalah?', 'Kalimantan', 'Sumatra', 'Sulawesi', 'Jawa'),
      ('MEDIUM', 'QUICK', null::text, 'Siapa penulis novel Laskar Pelangi?', 'Andrea Hirata', 'Tere Liye', 'Dee Lestari', 'Pramoedya'),
      ('MEDIUM', 'QUICK', null::text, 'Satuan internasional untuk gaya adalah?', 'Newton', 'Joule', 'Watt', 'Pascal'),
      ('HARD', 'QUICK', null::text, 'Unsur kimia dengan simbol Au adalah?', 'Emas', 'Perak', 'Aluminium', 'Tembaga'),
      ('HARD', 'QUICK', null::text, 'Gunung tertinggi di Pulau Jawa adalah?', 'Semeru', 'Slamet', 'Merapi', 'Sumbing'),
      ('HARD', 'QUICK', null::text, 'Vitamin apa yang membantu pembekuan darah?', 'Vitamin K', 'Vitamin A', 'Vitamin C', 'Vitamin D'),
      ('HARD', 'QUICK', null::text, 'Berapa jumlah tulang pada tubuh manusia dewasa?', '206 tulang', '186 tulang', '226 tulang', '246 tulang'),
      ('HARD', 'QUICK', null::text, 'Lapisan atmosfer tempat terjadinya hujan disebut?', 'Troposfer', 'Stratosfer', 'Mesosfer', 'Termosfer'),
      ('EASY', 'STUDY_CASE', 'Kamu lagi masak mie rebus di gunung yang tinggi, tapi airnya cepat mendidih dan mie terasa lama matang.', 'Penyebab utamanya apa?', 'Tekanan udara lebih rendah membuat titik didih air turun', 'Suhu api kompor berubah menjadi lebih dingin di gunung', 'Air pegunungan mengandung mineral yang menghambat panas', 'Panci logam menyerap seluruh panas sebelum air mendidih'),
      ('MEDIUM', 'STUDY_CASE', 'Dua gelas berisi air panas diletakkan di meja: satu di gelas keramik putih dan satu di gelas kaca bening setebal sama.', 'Mana yang lebih lambat dingin?', 'Gelas keramik putih karena meradiasikan panas lebih sedikit', 'Gelas kaca bening karena memantulkan semua panas keluar', 'Keduanya dingin bersamaan tanpa dipengaruhi bahan gelas', 'Gelas kaca bening karena kaca adalah isolator sempurna'),
      ('HARD', 'STUDY_CASE', 'Sebuah kapal baja sangat berat bisa mengapung di laut, sementara baut baja kecil langsung tenggelam.', 'Prinsip fisika apa yang menjelaskan kejadian ini?', 'Gaya apung sebanding berat air yang dipindahkan bentuk kapal', 'Air laut memiliki garam yang hanya mengangkat benda besar', 'Baja pada kapal diberi lapisan cat antigravitasi khusus', 'Tekanan udara di atas kapal mendorong lambung kapal ke atas')
    ) as t(difficulty, style, ctx, prompt, c1, c2, c3, c4)
  loop
    insert into public.questions (category_id, difficulty, style, context, text, is_active)
    values (v_cat, v_item.difficulty, v_item.style, v_item.ctx, v_item.prompt, false)
    returning id into v_q;

    insert into public.choices (question_id, position, text, is_correct) values
      (v_q, 1, v_item.c1, true),
      (v_q, 2, v_item.c2, false),
      (v_q, 3, v_item.c3, false),
      (v_q, 4, v_item.c4, false);

    update public.questions set is_active = true where id = v_q;
  end loop;
end $$;

-- 3. Seed Guess the Country (Quick & Study Case, Easy/Medium/Hard) bila kategori masih kosong.
do $$
declare
  v_cat uuid;
  v_q uuid;
  v_item record;
begin
  select id into v_cat from public.categories where slug = 'guess-the-country';
  if v_cat is null or exists (select 1 from public.questions where category_id = v_cat) then
    return;
  end if;

  for v_item in
    select * from (values
      ('EASY', 'QUICK', null::text, 'Ibu kota Jepang adalah?', 'Tokyo', 'Kyoto', 'Osaka', 'Seoul'),
      ('EASY', 'QUICK', null::text, 'Menara Eiffel berada di negara mana?', 'Prancis', 'Italia', 'Spanyol', 'Belgia'),
      ('EASY', 'QUICK', null::text, 'Negara tetangga Indonesia di selatan adalah?', 'Australia', 'Thailand', 'Filipina', 'Vietnam'),
      ('EASY', 'QUICK', null::text, 'Ibu kota Korea Selatan adalah?', 'Seoul', 'Busan', 'Incheon', 'Tokyo'),
      ('EASY', 'QUICK', null::text, 'Piramida Giza terletak di negara mana?', 'Mesir', 'Maroko', 'Turki', 'Yordania'),
      ('MEDIUM', 'QUICK', null::text, 'Negara mana yang ada di benua Afrika?', 'Kenya', 'Peru', 'Nepal', 'Fiji'),
      ('MEDIUM', 'QUICK', null::text, 'Ibu kota Kanada adalah?', 'Ottawa', 'Toronto', 'Vancouver', 'Montreal'),
      ('MEDIUM', 'QUICK', null::text, 'Negara mana yang terkenal dengan bunga tulip dan kincir angin?', 'Belanda', 'Denmark', 'Austria', 'Swiss'),
      ('MEDIUM', 'QUICK', null::text, 'Ibu kota Thailand adalah?', 'Bangkok', 'Phuket', 'Chiang Mai', 'Hanoi'),
      ('MEDIUM', 'QUICK', null::text, 'Machu Picchu berada di negara Amerika Selatan mana?', 'Peru', 'Cile', 'Brasil', 'Kolombia'),
      ('HARD', 'QUICK', null::text, 'Ibu kota Australia adalah?', 'Canberra', 'Sydney', 'Melbourne', 'Perth'),
      ('HARD', 'QUICK', null::text, 'Negara terkecil di dunia berdasarkan luas wilayah adalah?', 'Vatikan', 'Monako', 'San Marino', 'Liechtenstein'),
      ('HARD', 'QUICK', null::text, 'Ibu kota Swiss secara de facto adalah?', 'Bern', 'Zurich', 'Jenewa', 'Basel'),
      ('HARD', 'QUICK', null::text, 'Negara mana yang wilayahnya berada di Asia sekaligus Eropa?', 'Turki', 'Yunani', 'Iran', 'Oman'),
      ('HARD', 'QUICK', null::text, 'Ibu kota Selandia Baru adalah?', 'Wellington', 'Auckland', 'Christchurch', 'Queenstown'),
      ('EASY', 'STUDY_CASE', 'Kamu mendarat di negara yang terkenal dengan kereta cepat Shinkansen, bunga sakura tiap musim semi, dan makanan sushi.', 'Negara apa ini?', 'Jepang di Asia Timur dengan ibu kota Tokyo dan kereta Shinkansen', 'Korea Selatan di Asia Timur dengan ibu kota Seoul dan budaya K-Pop', 'Tiongkok di Asia Timur dengan ibu kota Beijing dan Tembok Besar', 'Thailand di Asia Tenggara dengan ibu kota Bangkok dan kuil emas'),
      ('MEDIUM', 'STUDY_CASE', 'Temanmu mengirim kartu pos berisi foto pegunungan Alpen, cokelat susu, dan jam tangan presisi berbendera merah palang putih.', 'Ia sedang di mana?', 'Swiss di Eropa Tengah dengan pegunungan Alpen dan cokelat susu', 'Austria di Eropa Tengah dengan musik klasik Wina dan pegunungan', 'Norwegia di Eropa Utara dengan fjord curam dan pelabuhan ikan', 'Kanada di Amerika Utara dengan daun maple dan danau glasial luas'),
      ('HARD', 'STUDY_CASE', 'Sebuah negara pulau di Samudra Atlantik Utara punya energi panas bumi melimpah, gletser luas, dan ibu kota Reykjavik.', 'Negara apa ini?', 'Islandia di Atlantik Utara dengan ibu kota Reykjavik dan geyser', 'Irlandia di Atlantik Utara dengan ibu kota Dublin dan padang hijau', 'Finlandia di Eropa Utara dengan ibu kota Helsinki dan ribuan danau', 'Greenland di Arktik dengan lapisan es luas dan kota Nuuk di pantai')
    ) as t(difficulty, style, ctx, prompt, c1, c2, c3, c4)
  loop
    insert into public.questions (category_id, difficulty, style, context, text, is_active)
    values (v_cat, v_item.difficulty, v_item.style, v_item.ctx, v_item.prompt, false)
    returning id into v_q;

    insert into public.choices (question_id, position, text, is_correct) values
      (v_q, 1, v_item.c1, true),
      (v_q, 2, v_item.c2, false),
      (v_q, 3, v_item.c3, false),
      (v_q, 4, v_item.c4, false);

    update public.questions set is_active = true where id = v_q;
  end loop;
end $$;

import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("./menu.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS dishes (
    id INTEGER PRIMARY KEY,
    dish TEXT NOT NULL,
    description TEXT,
    price INTEGER NOT NULL,
    image TEXT
  );
  CREATE TABLE IF NOT EXISTS places (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    address TEXT NOT NULL
  );
`);

const insertDish = db.prepare(
  "INSERT OR IGNORE INTO dishes (id, dish, description, price, image) VALUES (?, ?, ?, ?, ?)"
);
const dishes = [
  [1, "Карпаччо «Цезарь на отдыхе»", "Тончайшая говядина с трюфельным маслом. Настолько изысканно, что ваша диета сама подпишет акт о капитуляции.", 730, "../src/assets/images.jpg"],
  [2, "Салат «Veni, Vidi, Vici»", "Наше прочтение Цезаря с креветками-гигантами. Пришел, увидел, заказал добавку.", 480, "../src/assets/images.jpg"],
  [3, "Тартар «Абсолютный триумф»", "Лосось с авокадо и секретным соусом. Блюдо для тех, кто не боится сырых решений и ярких побед.", 999, "../src/assets/images.jpg"],
  [4, "Суп «Золото Империи»", "Пряный тыквенный крем-суп с имбирем. Согревает душу и эго быстрее, чем любые комплименты.", 850, "../src/assets/images.jpg"],
  [5, "Стейк «Рибай Victor»", "Главный калибр нашего меню. Премиальная говядина для тех, кто привык забирать лучший кусок в любой ситуации.", 1200, "../src/assets/images.jpg"],
  [6, "Утиная грудка «Крылья успеха»", "С ягодным конфитюром и пюре из сельдерея. Птица высокого полета для вашего гастрономического взлета.", 500, "../src/assets/images.jpg"],
  [7, "Лингуине «Римские каникулы»", "Паста с морепродуктами в соусе из белого вина. Вкус, который заставляет забыть о рабочих чатах и дедлайнах.", 560, "../src/assets/images.jpg"],
  [8, "Дорадо «Честный трофей»", "Цельная рыба на гриле с травами. Ничего лишнего — только чистый вкус честно заработанного ужина.", 900, "../src/assets/images.jpg"],
  [9, "Каре ягненка «Право сильного»", "Нежные ребра с соусом демиглас. Блюдо, которое не требует переговоров — только наслаждения.", 750, "../src/assets/images.jpg"],
  [10, "Ризотто «Белые воротнички»", "Сливочное ризотто с белыми грибами. Выбор тех, кто знает толк в серьезных сделках и правильных обедах.", 570, "../src/assets/images.jpg"],
  [11, "Фондан «Черный пояс по сладостям»", "Горячий шоколадный десерт. Единственная битва, в которой вы с удовольствием сдадитесь на милость сахара.", 330, "../src/assets/images.jpg"],
  [12, "Чизкейк «Виктория»", "Классический нью-йорк с малиновым соусом. Финальный аккорд, после которого хочется аплодировать шефу стоя.", 420, "../src/assets/images.jpg"],
];
for (const d of dishes) insertDish.run(...d);

const insertPlace = db.prepare(
  "INSERT OR IGNORE INTO places (name, address) VALUES (?, ?)"
);
const places = [
  ["Victor Grand", "Манежная 34"],
  ["Victor Social", "ул. Большая Садовая, 12"],
  ["Victor Terrace", "Набережная, 5"],
];
for (const p of places) insertPlace.run(...p);

export default db;